import { Award, Shield, Clock, Star, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Footer } from "./Footer";

interface AboutProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function About({ onBack, onNavigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        <Button
          onClick={onBack}
          variant="outline"
          className="mb-6 border-stone-400 hover:bg-stone-200"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-stone-800 to-stone-900 text-stone-50 rounded-3xl p-12 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl mb-6">Sobre LUXURY</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
            <p className="text-xl text-stone-200">
              Redefiniendo el lujo desde 2010
            </p>
          </div>
        </div>

        {/* Historia */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl text-stone-900 mb-6 text-center">Nuestra Historia</h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-300">
            <p className="text-xl text-stone-700 mb-4">
              LUXURY nació en 2010 con una visión clara: traer las marcas más exclusivas de perfumes y relojes 
              de lujo al alcance de quienes aprecian la verdadera elegancia y sofisticación.
            </p>
            <p className="text-xl text-stone-700 mb-4">
              Desde nuestros inicios, nos hemos comprometido a ofrecer solo productos auténticos y de la más alta calidad, 
              seleccionados cuidadosamente por nuestro equipo de expertos con más de 30 años de experiencia combinada 
              en la industria del lujo.
            </p>
            <p className="text-xl text-stone-700">
              Hoy, LUXURY es sinónimo de confianza, calidad y exclusividad, sirviendo a miles de clientes satisfechos 
              que han encontrado en nosotros el partner perfecto para expresar su estilo único.
            </p>
          </div>
        </section>

        {/* Valores */}
        <section className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl text-stone-900 mb-12 text-center">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-300 text-center hover:border-yellow-400/50 transition-all">
              <Award className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
              <h3 className="text-2xl text-stone-900 mb-3">Autenticidad</h3>
              <p className="text-stone-700">
                Garantizamos la autenticidad de cada producto. Solo trabajamos con distribuidores oficiales.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-300 text-center hover:border-yellow-400/50 transition-all">
              <Shield className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
              <h3 className="text-2xl text-stone-900 mb-3">Confianza</h3>
              <p className="text-stone-700">
                Construimos relaciones duraderas basadas en la transparencia y el servicio excepcional.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-300 text-center hover:border-yellow-400/50 transition-all">
              <Clock className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
              <h3 className="text-2xl text-stone-900 mb-3">Experiencia</h3>
              <p className="text-stone-700">
                Más de 30 años de experiencia combinada en la industria del lujo y la alta relojería.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-300 text-center hover:border-yellow-400/50 transition-all">
              <Star className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
              <h3 className="text-2xl text-stone-900 mb-3">Exclusividad</h3>
              <p className="text-stone-700">
                Curación selecta de productos premium de las marcas más prestigiosas del mundo.
              </p>
            </div>
          </div>
        </section>

        {/* Compromiso */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-12 border-2 border-yellow-400/30">
            <h2 className="text-4xl text-stone-900 mb-6 text-center">Nuestro Compromiso</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-8 rounded-full" />
            <div className="space-y-4 text-lg text-stone-700">
              <p className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">✓</span>
                <span>Garantía de autenticidad en todos nuestros productos</span>
              </p>
              <p className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">✓</span>
                <span>Envío seguro y rastreable a nivel nacional e internacional</span>
              </p>
              <p className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">✓</span>
                <span>Atención al cliente personalizada y experta</span>
              </p>
              <p className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">✓</span>
                <span>Política de devolución flexible y transparente</span>
              </p>
              <p className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">✓</span>
                <span>Embalaje premium que refleja el lujo de nuestros productos</span>
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl text-stone-900 mb-6">Descubre la Diferencia</h2>
          <p className="text-xl text-stone-700 mb-8">
            Únete a miles de clientes satisfechos que confían en LUXURY para sus productos de lujo
          </p>
          <Button
            onClick={onBack}
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg shadow-yellow-500/30"
          >
            Explorar Catálogo
          </Button>
        </section>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
