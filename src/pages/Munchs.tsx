import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle } from "@/components/SectionTitle";
import { Users, Calendar, MapPin } from "lucide-react";
import munchBcnLogo from "@/assets/munch-bcn-logo.png";
import munchJoveLogo from "@/assets/munch-jove-logo.png";

const munchTypes = [
  {
    id: "barcelona",
    name: "Munch Barcelona",
    description: "Nuestro munch principal, abierto a toda la comunidad BDSM y kink de Barcelona y alrededores.",
    icon: Users,
    logo: munchBcnLogo,
  },
  {
    id: "jove",
    name: "Munch Jove",
    description: "Espacio para personas de hasta 29 años que quieren explorar y conocer la comunidad con gente de su generación.",
    icon: Calendar,
    logo: munchJoveLogo,
  },
  {
    id: "old-school",
    name: "Munch Old School",
    description: "El Munch Old School es un espacio pensado para quienes disfrutan del BDSM en su versión más clásica, donde el protocolo, la socialización y ciertas dinámicas puedan convivir con armonía.",
    icon: Users,
  },
  {
    id: "escalada",
    name: "Munch Escalada",
    description: "Munch temático para quienes combinan su pasión por la escalada con el interés por el BDSM y el kink.",
    icon: MapPin,
  },
];

export default function Munchs() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 md:pt-28">
        {/* Header */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <SectionTitle>Nuestros Munchs</SectionTitle>
          <p className="text-center text-muted-foreground font-body max-w-2xl mx-auto mt-6">
            Organizamos diferentes tipos de munchs para que puedas encontrar el espacio que mejor se adapte a ti. 
            Todos comparten los mismos valores de respeto, conversación y comunidad.
          </p>
        </section>

        {/* Munch Types Grid */}
        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {munchTypes.map((munch) => {
              const IconComponent = munch.icon;
              return (
                <div
                  key={munch.id}
                  className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    {munch.logo ? (
                      <div className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0">
                        <img 
                          src={munch.logo} 
                          alt={`${munch.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-display text-xl md:text-2xl tracking-wide text-foreground mb-2">
                        {munch.name}
                      </h3>
                      <p className="font-body text-muted-foreground text-sm leading-relaxed">
                        {munch.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-card border-t border-border py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl md:text-3xl tracking-wide text-foreground mb-4">
              ¿Quieres participar?
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto mb-6">
              Síguenos en nuestras redes para estar al día de las próximas quedadas y eventos.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
