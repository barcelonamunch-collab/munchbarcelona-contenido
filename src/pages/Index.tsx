import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SectionTitle, SectionSubtitle } from "@/components/SectionTitle";
import { DecorativeLips } from "@/components/DecorativeLips";
import { DecorativeChain } from "@/components/DecorativeChain";
import { MunchCarousel } from "@/components/MunchCarousel";
import { Mail, Instagram, Send } from "lucide-react";
import { FetLifeIcon } from "@/components/icons/FetLifeIcon";
import munchLogo from "@/assets/munch-bcn-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center texture-cement pt-20">
        {/* Decorative Elements */}
        <div className="absolute top-32 left-8 opacity-30 hidden md:block">
          <DecorativeLips size="lg" />
        </div>
        <div className="absolute bottom-32 right-8 opacity-20 hidden md:block">
          <DecorativeChain links={7} />
        </div>
        
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-up">
              <img 
                src={munchLogo} 
                alt="Munch Barcelona" 
                className="w-64 md:w-80 lg:w-96 mx-auto mb-4"
              />
            </div>
            
            <div className="animate-fade-up delay-100">
              <p className="font-display text-xl md:text-2xl tracking-wide text-muted-foreground mb-8">
                Ponemos el foco en la conversación y en la comunidad.
              </p>
            </div>
            
            <div className="animate-fade-up delay-200">
              <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
                El Munch Barcelona es un encuentro social abierto para personas interesadas en el BDSM, 
                el kink y otras minorías eróticas. Encuentros para hablar de BDSM desde el respeto y sin presión. Ponemos el foco en la conversación y en la comunidad.
              </p>
            </div>
            
            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="wine" size="lg" asChild>
                <a href="https://t.me/munchbarcelona" target="_blank" rel="noopener noreferrer">
                  Ver próximas quedadas
                </a>
              </Button>
              <Button variant="wine-outline" size="lg" asChild>
                <Link to="/normas">Leer normas</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Gradient fade to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Qué es un munch */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <SectionTitle className="text-center mb-12">
              Qué es un munch<br /><span className="text-primary">(y qué no)</span>
            </SectionTitle>
            
            <div className="font-body text-muted-foreground space-y-6 text-base md:text-lg leading-relaxed">
              <p>
                Un munch es una quedada informal en un bar o espacio público. Se viene vestide de calle, 
                sin dress code y sin protocolos de rol.
              </p>
              
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm">
                <h3 className="font-display text-2xl text-foreground mb-4">En el Munch Barcelona puedes:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Conocer a otras personas interesadas en BDSM y kink.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Hacer preguntas y compartir dudas.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Escuchar experiencias sin tener que exponerte más de lo que quieras.
                  </li>
                </ul>
              </div>
              
              <div className="bg-card border border-border p-6 md:p-8 rounded-sm">
                <h3 className="font-display text-2xl text-foreground mb-4">Lo que no vas a encontrar aquí:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-muted-foreground mt-1">✕</span>
                    Juegos ni prácticas durante el evento.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-muted-foreground mt-1">✕</span>
                    Casting de parejas, 'caza' o presión para ligar.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-muted-foreground mt-1">✕</span>
                    Jerarquías rígidas o competición de 'quién sabe más'.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Así se vive el Munch Barcelona - Carrusel */}
      <section className="py-20 md:py-28 texture-metal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionTitle className="text-center mb-6">
              Así se vive el <span className="text-primary">Munch Barcelona</span>
            </SectionTitle>
            
            <SectionSubtitle className="text-center mb-12 max-w-2xl mx-auto">
              Charlas tranquilas, mesas compartidas y tiempo para poner palabras a lo que muchas veces cuesta nombrar. Aquí no venimos a jugar, sino a conversar, conocernos y construir comunidad poco a poco.
            </SectionSubtitle>
            
            <MunchCarousel />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 texture-metal">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-12">
              <DecorativeLips size="sm" className="opacity-50" />
              <SectionTitle className="text-center">
                Si es tu primer munch…
              </SectionTitle>
              <DecorativeLips size="sm" className="opacity-50 scale-x-[-1]" />
            </div>
            
            <div className="font-body text-muted-foreground space-y-6 text-base md:text-lg leading-relaxed">
              <p className="text-center text-lg md:text-xl">
                Puedes venir sole o acompañade.<br />
                No hay obligación de hablar, presentarte ni contar tu vida.
              </p>
              
              <div className="bg-card/50 backdrop-blur border border-border p-6 md:p-8 rounded-sm">
                <h3 className="font-display text-2xl text-foreground mb-4">Puedes:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Saludar a la organización al llegar (te ayudamos a romper el hielo).
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Sentarte, observar, escuchar y participar a tu ritmo.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    Irte cuando lo necesites, sin dar explicaciones.
                  </li>
                </ul>
              </div>
              
              <p className="text-center text-foreground font-medium text-lg">
                Nuestro objetivo es que tengas un espacio donde sentirte segura, 
                escuchade y sin presiones.
              </p>
              
              <div className="text-center pt-4">
                <Button variant="wine-outline" asChild>
                  <Link to="/normas">Leer normas del espacio</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Contacto */}
      <section className="py-20 md:py-28 texture-cement">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <SectionTitle className="mb-6">
              Contacto
            </SectionTitle>
            
            <SectionSubtitle className="mb-10">
              Si tienes dudas, necesitas más contexto o quieres proponernos algo, puedes escribirnos:
            </SectionSubtitle>
            
            <div className="bg-card border border-border p-8 md:p-10 rounded-sm">
              <div className="space-y-4 mb-8">
                <a 
                  href="mailto:barcelona.munch@gmail.com"
                  className="flex items-center justify-center gap-3 text-foreground hover:text-primary transition-colors font-body"
                >
                  <Mail size={20} />
                  barcelona.munch@gmail.com
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6">
                <a 
                  href="https://fetlife.com/users/IndigoBlue_71" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary rounded-sm text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label="FetLife"
                >
                  <FetLifeIcon size={24} />
                </a>
                <a 
                  href="https://instagram.com/munchbcn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary rounded-sm text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a 
                  href="https://t.me/munchbarcelona" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary rounded-sm text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label="Telegram"
                >
                  <Send size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
