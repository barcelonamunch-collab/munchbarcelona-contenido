import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DecorativeLips } from "@/components/DecorativeLips";
import { VerticalChain } from "@/components/DecorativeChain";
import { Link } from "react-router-dom";
import RelatoSegundoPremio from "@/pages/RelatoSegundoPremio";
import RelatoPrimerPremio from "@/pages/RelatoPrimerPremio";

const ConcursoRelatos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero - Cartel Style */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
        {/* Background with spotlight effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-2xl" />

        {/* Decorative elements */}
        <div className="absolute top-32 right-8 opacity-30 hidden lg:block">
          <VerticalChain links={5} />
        </div>
        <div className="absolute bottom-20 left-8 opacity-40 hidden lg:block">
          <DecorativeLips size="md" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-display text-lg md:text-xl tracking-[0.3em] text-primary mb-4 animate-fade-up">
              MUNCH BARCELONA
            </p>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground mb-2 animate-fade-up delay-100">
              FALLO DEL I CERTAMEN
            </h1>

            <div className="relative my-6 animate-fade-up delay-200">
              <div className="bg-primary py-3 px-6 inline-block">
                <span className="font-display text-3xl md:text-5xl tracking-wider text-foreground">
                  RELATOS EROTIKOS
                </span>
              </div>
            </div>

            <div className="bg-card/80 backdrop-blur border border-border py-4 px-8 inline-block mb-10 animate-fade-up delay-300">
              <span className="font-display text-2xl md:text-3xl tracking-wider text-foreground">
                FALLO · 29 MARZO 2026
              </span>
            </div>

            <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto animate-fade-up delay-400">
              Para este concurso de relatos de Munch Barcelona os podéis inspirar en cualquier dimensión del Kink, el BDSM, las minorías eróticas, las sexualidades no normativas o alternativas, los fetichismos, las identidades diversas, las miradas queer, las eróticas artísticas… en todas sus dimensiones, aspectos, planos y matices.
            </p>
          </div>
        </div>
      </section>

      {/* Ganadores */}
      <div className="grid gap-6 md:grid-cols-2">
  <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
    <div className="flex items-center gap-3 mb-4">
      <span className="font-display text-4xl text-primary">01</span>
      <h3 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
        Primer premio
      </h3>
    </div>
    <div className="font-body text-muted-foreground leading-relaxed space-y-2">
      <p>
  <strong className="text-foreground">Título:</strong>{" "}
  <Link
    to="/relatos/lo-que-las-cuerdas-desatan"
    className="text-primary hover:underline"
  >
    Lo que las cuerdas desatan
  </Link>
</p>

<p>
  <strong className="text-foreground">Autoría:</strong> El duende del parque
</p>
    </div>
  </div>

  <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
    <div className="flex items-center gap-3 mb-4">
      <span className="font-display text-4xl text-primary">02</span>
      <h3 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
        Segundo premio
      </h3>
    </div>
    <div className="font-body text-muted-foreground leading-relaxed space-y-2">
      <p>
        <strong className="text-foreground">Título:</strong>{" "}
        <Link
          to="/relatos/el-castillo-de-las-siete-salas"
          className="text-primary hover:underline"
        >
          El castillo de las siete salas
        </Link>
      </p>
      <p>
        <strong className="text-foreground">Autoría:</strong> Karl Johan
      </p>
    </div>
  </div>
</div>

      {/* Bases del certamen */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center mb-12">
              <p className="font-display text-lg md:text-xl tracking-[0.3em] text-primary mb-4">
                INFORMACIÓN DEL CONCURSO
              </p>
              <h2 className="font-display text-3xl md:text-5xl tracking-wide text-foreground">
                Bases del certamen
              </h2>
            </div>

            {/* Grid of sections */}
            <div className="grid gap-6 md:gap-8">
              {/* Concursantes */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">01</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Concursantes
                  </h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed">
                  El concurso estará abierto a personas mayores de edad, excepto a los miembros de la organización general de Munch Barcelona y al jurado.
                </p>
              </div>

              {/* Relatos */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">02</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Relatos
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>Los relatos deben estar escritos en catalán o castellano.</p>
                  <p>
                    Deberán ser originales que no hayan sido presentados en otros concursos, ni haber
                    ganado en ningún otro certamen.
                  </p>
                  <p>Cada autorx presentará 1 único relato.</p>
                  <p>
                    La extensión máxima es de dos páginas a una cara, letra Arial 11 interlineado
                    sencillo.
                  </p>
                </div>
              </div>

              {/* Forma de envío */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">03</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Forma de envío
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>
                    Será necesario enviar por mail a{" "}
                    <a
                      href="mailto:barcelona.munch@gmail.com"
                      className="text-primary hover:underline"
                    >
                      barcelona.munch@gmail.com
                    </a>{" "}
                    dos archivos editables.
                  </p>
                  <p>
                    El primer archivo deberá contener el relato, firmado con un alias o seudónimo. Es
                    importante tener en cuenta que algunos alias podrían ser reconocibles dentro de la
                    escena; por tanto, quienes lo deseen pueden optar por firmar con su nombre real. El
                    título del fichero será el del propio relato.
                  </p>
                  <p>
                    El segundo archivo deberá incluir el alias, seudónimo o nombre con el que se firma
                    el relato, así como una dirección de correo electrónico para que la organización
                    pueda ponerse en contacto con la persona autora. En ningún caso deberá contener
                    datos personales identificativos como número de teléfono o DNI/NIE.
                  </p>
                  <p>
                    Munch Barcelona enviará acuse de recibo de las obras que cumplan los requisitos y
                    pasen a ser valoradas.
                  </p>
                </div>
              </div>

              {/* Plazo de entrega */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">04</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Plazo de entrega
                  </h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Desde el 15 de noviembre de 2025 al 30 de enero del 2026
                </p>
              </div>

              {/* Jurado */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">05</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Jurado
                  </h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Los miembros del jurado estarán compuestos por cuatro personas, de la organización
                  Munch Barcelona y miembros de la comunidad.
                </p>
              </div>

              {/* Criterios */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">06</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Criterios
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>El jurado establece los siguientes criterios para calificar los relatos:</p>
                  <p>
                    <strong className="text-foreground">Calidad narrativa:</strong> se valorará la
                    solidez del texto en su construcción: el uso del lenguaje, la coherencia interna,
                    el ritmo y la tensión narrativa.
                  </p>
                  <p>
                    <strong className="text-foreground">Originalidad:</strong> se apreciará la
                    capacidad de la obra para ofrecer una mirada propia, arriesgada ya sea en la voz,
                    en el enfoque o en la forma de contar.
                  </p>
                  <p>
                    <strong className="text-foreground">Trama con miga:</strong> se valorarán los
                    relatos que tengan sustancia, cuerpo y vitalidad; que involucren sensaciones,
                    acción y materia. Pueden incluir sexo, carne o fluidos de manera literal, pero
                    también emoción, movimiento y experiencias que se sienten.
                  </p>
                </div>
              </div>

              {/* Premios */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">07</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Premios
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>Se establecen tres premios.</p>
                  <p>
                    El 3º y 2º consistirá en una reproducción en pequeño formato de artistas de nuestra
                    comunidad.
                  </p>
                  <p>
                    El 1º consistirá en una obra original de una persona artista de la comunidad.
                  </p>
                  <p>
                    Los premios deberán recogerse de forma presencial durante el acto de entrega
                    organizado por Munch Barcelona. Las personas premiadas serán notificadas con
                    antelación a la fecha del evento, aunque no se les comunicará la posición obtenida
                    hasta el momento de la entrega.
                  </p>
                  <p>Munch Barcelona destruirá los relatos no premiados en el momento del fallo del jurado.</p>
                </div>
              </div>

              {/* Sujeción a las bases del concurso */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">08</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Sujeción a las bases del concurso
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>
                    La participación al concurso implica la aceptación de las bases descritas por Munch
                    Barcelona.
                  </p>
                  <p>
                    Quedarán automáticamente excluidos aquellos relatos que incurran en la promoción o
                    descripción de cualquier forma de discriminación, violencia o falta de respeto no
                    consentida o no deseada hacia la integridad física o emocional de las personas.
                  </p>
                </div>
              </div>

              {/* Legislación */}
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-4xl text-primary">09</span>
                  <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground">
                    Legislación
                  </h2>
                </div>
                <div className="font-body text-muted-foreground leading-relaxed space-y-3">
                  <p>
                    En cumplimiento de la RGPD, garantizamos la protección, el tratamiento responsable
                    de los datos facilitados por los concursantes.
                  </p>
                  <p>
                    El tratamiento de los datos se realizará exclusivamente con fines organizativos,
                    comunicativos y de difusión relacionados con las actividades de Munch Barcelona, de
                    conformidad con la protección de datos.
                  </p>
                  <p>
                    La participación implica la cesión gratuita de los derechos de propiedad
                    intelectual de los relatos presentados a Munch Barcelona, quién podrá utilizarlos,
                    reproducirlos y difundirlos, total o parcialmente, en sus diferentes plataformas o
                    redes sociales. En todos los casos se citará a la persona autora mediante su
                    seudónimo y se respetará la integridad de la obra. Opcionalmente, quien lo desee
                    podrá facilitar su nombre de usuario para ser mencionado en las publicaciones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConcursoRelatos;