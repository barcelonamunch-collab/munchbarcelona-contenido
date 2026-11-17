import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { User } from "lucide-react";

interface TeamMember {
  name: string;
  description: string;
  image?: string;
}

import equipoConchi from "@/assets/equipo-conchi.jpg";
import equipoPau from "@/assets/equipo-pau.jpg";
import equipoAlyx from "@/assets/equipo-alyx.jpeg";

const teamMembers: TeamMember[] = [
  {
    name: "Conchi Muñoz",
    description: "Sexóloga especializada en BDSM, kink y minorías eróticas. Coordino Munch Barcelona y estoy detrás de gran parte del proyecto. Algunos de mis objetivos son construir y manterner un espacio lo más respetuoso, acogedor y centrado en la comunidad posible.",
    image: equipoConchi,
  },
  {
    name: "Pau Ignasi",
    description: "Empecé con muchas inquietudes y gracias a la comunidad y las experiencias BDSM he podido crecer y ayudar a más gente como yo, a aprender e integrarse en este mundillo.",
    image: equipoPau,
  },
  {
    name: "Alyx",
    description: "Disfruto creando comunidad y acompañando a las personas que se acercan por primera vez al BDSM. Colaboro en la gestión del Munch Barcelona tanto presencialmente como en redes, ayudando a mantener un espacio seguro, respetuoso y acogedor para todas las personas.",
    image: equipoAlyx,
  },
];

const TeamCard = ({ member }: { member: TeamMember }) => (
  <div className="bg-card border border-border rounded-sm p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-muted border-2 border-border overflow-hidden mb-4 flex items-center justify-center">
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover grayscale"
        />
      ) : (
        <User className="w-12 h-12 text-muted-foreground" />
      )}
    </div>

    <h3 className="font-display text-xl md:text-2xl text-foreground tracking-wide mb-2">
      {member.name}
    </h3>

    <p className="font-body text-muted-foreground text-sm leading-relaxed">
      {member.description}
    </p>
  </div>
);

const Equipo = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 md:pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground tracking-wider mb-6">
              Equipo del <span className="text-primary">Munch Barcelona</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed">
              El Munch Barcelona lo construimos entre varias personas que cuidamos la acogida,
              la organización y el espacio de encuentro. Aquí puedes conocer quién está detrás del proyecto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Equipo;