import { Link } from "react-router-dom";
import { Mail, Instagram, Send } from "lucide-react";
import { FetLifeIcon } from "./icons/FetLifeIcon";
import munchLogo from "@/assets/munch-bcn-logo.png";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <img src={munchLogo} alt="Munch BCN" className="h-16 w-auto mb-4" />
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              Encuentros para hablar de BDSM desde el respeto y sin presión. 
              Ponemos el foco en la conversación y en la comunidad.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-xl tracking-wide mb-4 text-foreground">NAVEGACIÓN</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                Inicio
              </Link>
              <Link to="/normas" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                Normas
              </Link>
              <Link to="/concurso-relatos-erotikos" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                Concurso Relatos
              </Link>
              <Link to="/faq" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                FAQ
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl tracking-wide mb-4 text-foreground">CONTACTO</h4>
            <div className="flex flex-col gap-3">
              <a 
                href="mailto:barcelona.munch@gmail.com" 
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <Mail size={16} />
                barcelona.munch@gmail.com
              </a>
              <div className="flex items-center gap-4 mt-2">
                <a 
                  href="https://fetlife.com/users/IndigoBlue_71" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="FetLife"
                >
                  <FetLifeIcon className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com/munchbcn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://t.me/munchbarcelona" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Telegram"
                >
                  <Send size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Chain Element */}
        <div className="mt-12 pt-8 border-t border-border flex items-center justify-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-primary/40" />
          <div className="w-8 h-0.5 bg-primary/20" />
          <div className="w-4 h-4 rounded-full border-2 border-primary/40" />
          <div className="w-8 h-0.5 bg-primary/20" />
          <div className="w-4 h-4 rounded-full border-2 border-primary/40" />
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 font-body">
          © {new Date().getFullYear()} Munch Barcelona.
        </p>
      </div>
    </footer>
  );
}
