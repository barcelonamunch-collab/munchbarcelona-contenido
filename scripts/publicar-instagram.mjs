// Publica en Instagram las publicaciones del mes preparadas en el panel de la web (eventos.json).
// Lo ejecuta GitHub Actions (.github/workflows/instagram.yml) en el repositorio de contenidos.
//
//   node scripts/publicar-instagram.mjs            publica lo pendiente
//   node scripts/publicar-instagram.mjs --renovar  renueva las llaves de Instagram (caducan a los 60 días)
//
// Llaves (secretos del repositorio): INSTAGRAM_TOKEN_<MUNCH> por munch (p. ej. INSTAGRAM_TOKEN_BARCELONA,
// INSTAGRAM_TOKEN_JOVE) o INSTAGRAM_TOKEN para todos. Lo que pasa queda en instagram-publicados.json,
// que el panel lee para enseñar el estado.

import fs from "node:fs";
import { execFileSync } from "node:child_process";

const API = "https://graph.instagram.com/v23.0";
const ARCHIVO_ESTADO = "instagram-publicados.json";
const REPO = process.env.GITHUB_REPOSITORY;
const RAMA = process.env.RAMA || "main";
const SECRETOS = JSON.parse(process.env.SECRETOS || "{}");

const nombreSecreto = (munch) => `INSTAGRAM_TOKEN_${String(munch).toUpperCase().replace(/[^A-Z0-9]+/g, "_")}`;
const llaveDe = (munch) => SECRETOS[nombreSecreto(munch)] || SECRETOS.INSTAGRAM_TOKEN;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const hoyEnBarcelona = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });

async function api(ruta, parametros, metodo = "POST") {
  const url = new URL(API + ruta);
  const opciones = { method: metodo };
  if (metodo === "GET") for (const [k, v] of Object.entries(parametros)) url.searchParams.set(k, v);
  else opciones.body = new URLSearchParams(parametros);
  const respuesta = await fetch(url, opciones);
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok || datos.error) throw new Error(datos.error?.message || `Instagram respondió ${respuesta.status}`);
  return datos;
}

/** Espera a que Instagram termine de procesar un contenedor */
async function listo(id, token) {
  for (let i = 0; i < 20; i++) {
    const { status_code } = await api(`/${id}`, { fields: "status_code", access_token: token }, "GET");
    if (status_code === "FINISHED") return;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error("Instagram no ha podido procesar la imagen");
    await esperar(3000);
  }
  throw new Error("Instagram tarda demasiado en procesar la imagen");
}

async function publicar(p, token) {
  const { user_id: yo } = await api("/me", { fields: "user_id,username", access_token: token }, "GET");
  const urls = p.imagenes.map((ruta) => `https://raw.githubusercontent.com/${REPO}/${RAMA}/${ruta}`);
  const colaboradores = (p.colaboradores || "")
    .split(/[,\s]+/)
    .map((c) => c.replace(/^@/, "").trim())
    .filter(Boolean);
  const extra = colaboradores.length ? { collaborators: JSON.stringify(colaboradores) } : {};

  let contenedor;
  if (urls.length === 1) {
    contenedor = await api(`/${yo}/media`, { image_url: urls[0], caption: p.texto, ...extra, access_token: token });
  } else {
    const hijos = [];
    for (const image_url of urls) {
      const { id } = await api(`/${yo}/media`, { image_url, is_carousel_item: "true", access_token: token });
      await listo(id, token);
      hijos.push(id);
    }
    contenedor = await api(`/${yo}/media`, {
      media_type: "CAROUSEL",
      children: hijos.join(","),
      caption: p.texto,
      ...extra,
      access_token: token,
    });
  }
  await listo(contenedor.id, token);
  const { id } = await api(`/${yo}/media_publish`, { creation_id: contenedor.id, access_token: token });

  // Lo que falle a partir de aquí ya no impide que cuente como publicada
  const avisos = [];
  if (p.comentario?.trim()) {
    await api(`/${id}/comments`, { message: p.comentario.trim(), access_token: token }).catch((e) =>
      avisos.push(`No se ha podido poner el comentario: ${e.message}`),
    );
  }
  const { permalink } = await api(`/${id}`, { fields: "permalink", access_token: token }, "GET").catch(() => ({}));
  return { enlace: permalink, avisos: avisos.join(" ") || undefined };
}

async function publicarPendientes() {
  if (!fs.existsSync("eventos.json")) {
    console.log("Todavía no hay eventos.json: nada que publicar.");
    return;
  }
  const { publicaciones = [], eventos = [] } = JSON.parse(fs.readFileSync("eventos.json", "utf8"));
  const estado = fs.existsSync(ARCHIVO_ESTADO)
    ? JSON.parse(fs.readFileSync(ARCHIVO_ESTADO, "utf8"))
    : { publicados: {}, errores: {} };
  const antes = JSON.stringify(estado);
  const ahora = Date.now();
  const hoy = hoyEnBarcelona();

  for (const p of publicaciones) {
    if (!p.publicar || estado.publicados[p.id]) continue;
    if (p.cuando && Date.parse(p.cuando) > ahora) continue;
    // No se anuncia un mes cuyos eventos ya han pasado todos
    const futuros = eventos.filter((e) => e.visible && e.munch === p.munch && e.fecha?.startsWith(p.mes) && e.fecha >= hoy);
    if (!futuros.length) continue;

    const anotarError = (mensaje) => {
      // Solo cambia el archivo si cambia el error: así no se guarda nada cada 15 minutos
      if (estado.errores[p.id]?.mensaje !== mensaje) estado.errores[p.id] = { fecha: new Date().toISOString(), mensaje };
      console.error(`✗ ${p.mes} ${p.munch}: ${mensaje}`);
    };
    const token = llaveDe(p.munch);
    if (!token) {
      anotarError(`falta la llave de Instagram (secreto ${nombreSecreto(p.munch)} o INSTAGRAM_TOKEN)`);
      continue;
    }
    if (!p.imagenes?.length) {
      anotarError("falta el cartel");
      continue;
    }
    if (p.imagenes.some((r) => !/\.jpe?g$/i.test(r))) {
      anotarError("Instagram solo acepta imágenes JPG");
      continue;
    }
    try {
      const resultado = await publicar(p, token);
      estado.publicados[p.id] = { fecha: new Date().toISOString(), ...resultado };
      delete estado.errores[p.id];
      console.log(`✓ ${p.mes} ${p.munch} publicada: ${resultado.enlace ?? ""}`);
    } catch (error) {
      anotarError(error.message);
    }
  }

  if (JSON.stringify(estado) !== antes) fs.writeFileSync(ARCHIVO_ESTADO, JSON.stringify(estado, null, 2) + "\n");
}

/** Las llaves duran 60 días; al renovarlas, se guardan de nuevo en los secretos del repositorio */
async function renovarLlaves() {
  if (!process.env.GH_TOKEN) {
    console.log("Sin LLAVE_SECRETOS: las llaves de Instagram no se renuevan solas.");
    return;
  }
  for (const [nombre, token] of Object.entries(SECRETOS)) {
    if (!/^INSTAGRAM_TOKEN/.test(nombre)) continue;
    try {
      // Esta llamada va sin versión en la ruta
      const r = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`);
      const { access_token, error } = await r.json();
      if (!r.ok || error || !access_token) throw new Error(error?.message || `Instagram respondió ${r.status}`);
      execFileSync("gh", ["secret", "set", nombre, "--repo", REPO], { input: access_token });
      console.log(`✓ ${nombre} renovada`);
    } catch (error) {
      console.error(`✗ ${nombre}: ${error.message}`);
      process.exitCode = 1;
    }
  }
}

if (process.argv.includes("--renovar")) await renovarLlaves();
else await publicarPendientes();
