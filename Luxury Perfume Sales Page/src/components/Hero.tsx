import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

interface HeroProps {
  onNavigateToCatalog: () => void;
}

export function Hero({ onNavigateToCatalog }: HeroProps) {
  return (
    <section id="home" className="relative h-[600px] md:h-[700px] overflow-hidden bg-gradient-to-br from-stone-800 via-stone-700 to-stone-900">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1619007556336-4d99b008471e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwaGVyb3xlbnwxfHx8fDE3NjE3NzM3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury Products"
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-stone-50">
          <p className="text-yellow-400 mb-4 tracking-widest">COLECCIÓN EXCLUSIVA</p>
          <h2 className="text-5xl md:text-7xl mb-6 tracking-wide">
            Lujo y Elegancia en Cada Detalle
          </h2>
          <p className="text-xl mb-8 text-stone-200">
            Perfumes y relojes de las marcas más prestigiosas del mundo. Experimenta el lujo en cada momento.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button
              onClick={onNavigateToCatalog}
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white px-8 shadow-lg shadow-yellow-500/30"
            >
              Explorar Catálogo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}