import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavigation = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const scrollToContact = () => {
    const footer = document.getElementById('contact');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-stone-900 text-stone-50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl mb-4 tracking-wider bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">LUXURY</h3>
            <p className="text-stone-300">
              Perfumes y relojes exclusivos que definen tu estilo de vida.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h4 className="text-xl mb-4 text-yellow-400">Enlaces</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('home')} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('catalog')} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Catálogo
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('about')} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Nosotros
                </button>
              </li>
              <li>
                <button 
                  onClick={scrollToContact} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h4 className="text-xl mb-4 text-yellow-400">Ayuda</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-stone-300 hover:text-yellow-400 transition-colors">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-300 hover:text-yellow-400 transition-colors">
                  Devoluciones
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('terms')} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Términos y Condiciones
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('privacy')} 
                  className="text-stone-300 hover:text-yellow-400 transition-colors"
                >
                  Política de Privacidad
                </button>
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div>
            <h4 className="text-xl mb-4 text-yellow-400">Síguenos</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="hover:text-yellow-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="mailto:info@luxury.com" className="hover:text-yellow-400 transition-colors" aria-label="Email">
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <div className="mb-4">
              <p className="text-stone-300 text-sm">
                <Mail className="w-4 h-4 inline mr-2" />
                info@luxury.com
              </p>
            </div>
            <div className="mt-6">
              <p className="text-yellow-400 mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="px-4 py-2 rounded bg-stone-800 text-stone-50 placeholder-stone-500 flex-1 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 border border-stone-700"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white rounded transition-colors shadow-md">
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-8 pt-8 text-center text-stone-400">
          <p>&copy; 2025 LUXURY. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}