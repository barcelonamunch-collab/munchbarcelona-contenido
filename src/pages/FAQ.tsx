import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle, SectionSubtitle } from "@/components/SectionTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "¿Tengo que tener experiencia en BDSM para venir?",
    answer: "No. El Munch Barcelona está pensado tanto para personas con experiencia como para quien está empezando o solo tiene curiosidad. No hace falta \"saber\" nada para asistir."
  },
  {
    question: "¿Tengo que ir con un rol marcado (Dom, sub, switch, etc.)?",
    answer: "No. Puedes venir sin tener claro tu rol o sin querer definirte. Aquí nos relacionamos como personas, no como fichas de juego."
  },
  {
    question: "¿Hay dress code o ropa especial?",
    answer: "No. Es una quedada en un bar; se viene con ropa de calle. Si alguien quiere llevar algún detalle discreto, bien, pero el evento no va de exhibicionismo."
  },
  {
    question: "¿Es obligatorio socializar o presentarse en grupo?",
    answer: "No. Puedes sentarte, observar, escuchar y hablar solo cuando te apetezca. La organización puede ayudarte a integrarte si quieres, pero no hay dinámicas de exposición forzada."
  },
  {
    question: "¿Se juega durante el Munch?",
    answer: "No. El Munch no es una play party. Hablamos, compartimos y nos conocemos, pero el juego y las prácticas se quedan fuera del evento."
  },
  {
    question: "¿Tengo que consumir en el bar?",
    answer: "Intentamos ir a espacios que nos tratan bien, y consumir algo ayuda a que quieran seguir acogiendo al grupo. No hace falta que sea algo caro, pero sí pedimos cierta corresponsabilidad con el espacio."
  },
  {
    question: "¿Puedo ir con ansiedad, vergüenza o mil dudas?",
    answer: "Sí. Mucha gente viene nerviosa la primera vez. Nadie está obligade a \"dar la talla\" ni a demostrar nada. Puedes venir, sentir el ambiente y decidir tú cuánto quieres participar."
  },
  {
    question: "¿Puedo escribir antes para preguntar algo más concreto?",
    answer: "Sí. Puedes contactarnos por correo o redes y responderemos en la medida de lo posible, siempre respetando la privacidad de todes."
  }
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 texture-cement">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-7xl tracking-wider text-foreground mb-6">
              <span className="text-primary">FAQ</span> — PRIMERA VEZ
            </h1>
            <SectionSubtitle>
              Respuestas a las preguntas más frecuentes para quienes 
              se acercan por primera vez al Munch Barcelona.
            </SectionSubtitle>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-sm px-6 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="font-body text-left text-foreground text-base md:text-lg font-medium py-6 hover:no-underline hover:text-primary">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-muted-foreground text-base leading-relaxed pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            {/* Additional help */}
            <div className="mt-12 p-6 md:p-8 bg-card border border-primary/30 rounded-sm text-center">
              <p className="font-body text-muted-foreground mb-4">
                ¿Tienes más preguntas? No dudes en contactarnos.
              </p>
              <a 
                href="mailto:barcelona.munch@gmail.com"
                className="font-body text-primary hover:underline"
              >
                barcelona.munch@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
