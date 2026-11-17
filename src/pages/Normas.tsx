import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle, SectionSubtitle } from "@/components/SectionTitle";
import { DecorativeChain } from "@/components/DecorativeChain";

const Normas = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 texture-cement">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-7xl tracking-wider text-foreground mb-6">
              NORMAS Y <span className="text-primary">MARCO</span>
            </h1>
            <SectionSubtitle>
              Más que normas rígidas, esto es un acuerdo de convivencia. 
              Queremos un espacio seguro, accesible y acogedor para todes.
            </SectionSubtitle>
          </div>
        </div>
      </section>

      {/* Normas Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-12 md:space-y-16">
            
            {/* Privacidad */}
            <div className="bg-card border border-border p-6 md:p-10 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="font-display text-3xl md:text-4xl tracking-wide text-foreground">
                  Privacidad
                </h2>
              </div>
              <ul className="font-body text-muted-foreground space-y-4 text-base md:text-lg leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  No se hacen fotos ni vídeos dentro del Munch, ni a personas ni al local.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  No compartas fuera lo que alguien cuenta si no te ha dado permiso.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  No todo el mundo quiere que se sepa que viene a un munch: respeta eso.
                </li>
              </ul>
            </div>

            {/* Consentimiento */}
            <div className="bg-card border border-border p-6 md:p-10 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="font-display text-3xl md:text-4xl tracking-wide text-foreground">
                  Consentimiento
                </h2>
              </div>
              <ul className="font-body text-muted-foreground space-y-4 text-base md:text-lg leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  El consentimiento tiene que ser explícito, entusiasta y reversible.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  No des por hecho que alguien está disponible para hablar de temas íntimos, 
                  recibir contacto físico o intercambiar redes. Pregunta antes.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  Si alguien te dice que no quiere seguir hablando de algo, se respeta y punto.
                </li>
              </ul>
            </div>

            {/* Decorative divider */}
            <div className="flex justify-center py-4">
              <DecorativeChain links={9} />
            </div>

            {/* Juego */}
            <div className="bg-card border border-border p-6 md:p-10 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="font-display text-3xl md:text-4xl tracking-wide text-foreground">
                  Juego
                </h2>
              </div>
              <ul className="font-body text-muted-foreground space-y-4 text-base md:text-lg leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  El Munch Barcelona no es una play party.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  No se juega durante el evento ni se llevan dinámicas de rol a la práctica allí.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">—</span>
                  Se puede hablar de intereses y prácticas, pero sin performear roles 
                  ni incomodar a otras personas.
                </li>
              </ul>
            </div>

            {/* Comunidad */}
            <div className="bg-card border border-border p-6 md:p-10 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="font-display text-3xl md:text-4xl tracking-wide text-foreground">
                  Comunidad y actitudes no toleradas
                </h2>
              </div>
              <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                Queremos un espacio donde quepan muchas maneras de ser y desear, 
                pero hay cosas que no negociamos:
              </p>
              <ul className="font-body text-muted-foreground space-y-4 text-base md:text-lg leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground mt-1">✕</span>
                  No se toleran actitudes machistas, racistas, LGTBIQ+fóbicas, 
                  gordofóbicas, capacitistas o xenófobas.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground mt-1">✕</span>
                  No se tolera el acoso, la insistencia ni los comportamientos intimidatorios.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground mt-1">✕</span>
                  Si alguien te hace saber que le incomoda algo, se para.
                </li>
              </ul>
              <p className="font-body text-foreground text-base md:text-lg leading-relaxed mt-6 p-4 bg-primary/10 border-l-4 border-primary">
                El equipo organizador puede pedir a alguien que se marche si su actitud 
                choca con estos mínimos de respeto.
              </p>
            </div>

            {/* Colaboraciones */}
            <div className="bg-card border border-border p-6 md:p-10 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="font-display text-3xl md:text-4xl tracking-wide text-foreground">
                  Colaboraciones
                </h2>
              </div>
              <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-4">
                Colaboramos con otros espacios en charlas y actividades formativas 
                cuando consideramos que suman a la comunidad.
              </p>
              <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed">
                El Munch Barcelona, como tal, no organiza ni promociona fiestas privadas: 
                asistir o no a esos eventos es decisión personal de cada quien.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Normas;
