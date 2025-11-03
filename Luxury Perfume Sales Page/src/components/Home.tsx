import { Hero } from "./Hero";
import { ProductCard } from "./ProductCard";
import { Footer } from "./Footer";
import { products, brands, Product } from "../data/products";
import { Sparkles, TrendingUp, Tag, Award } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomeProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onNavigateToCatalog: () => void;
  onNavigate?: (page: string) => void;
}

export function Home({ onProductClick, onAddToCart, onNavigateToCatalog, onNavigate }: HomeProps) {
  const newProducts = products.filter((p) => p.isNew).slice(0, 3);
  const onSaleProducts = products.filter((p) => p.isOnSale).slice(0, 3);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 6);

  return (
    <div className="min-h-screen bg-stone-100">
      <Hero onNavigateToCatalog={onNavigateToCatalog} />
      
      {/* Featured Brands Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Award className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
          <h2 className="text-4xl mb-4 text-stone-900">Nuestras Marcas</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
          <p className="text-xl text-stone-700 max-w-2xl mx-auto">
            Trabajamos con las marcas más prestigiosas del mundo
          </p>
        </div>

        {/* Infinite Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {/* Primera serie de marcas */}
            {brands.map((brand, index) => (
              <div
                key={`brand-1-${index}`}
                className="flex-shrink-0 mx-6"
              >
                <div className="bg-white rounded-xl w-48 h-32 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-stone-300 hover:border-yellow-400/50 flex items-center justify-center group p-4">
                  <div className="text-center">
                    <div className="mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1517941823-815bea90d291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGJyYW5kcyUyMGx1eHVyeXxlbnwxfHx8fDE3NjE4NDMxODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={brand}
                        className="w-16 h-16 object-contain mx-auto"
                      />
                    </div>
                    <p className="text-stone-800 group-hover:text-yellow-700 transition-colors">
                      {brand}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Segunda serie de marcas (duplicado para efecto infinito) */}
            {brands.map((brand, index) => (
              <div
                key={`brand-2-${index}`}
                className="flex-shrink-0 mx-6"
              >
                <div className="bg-white rounded-xl w-48 h-32 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-stone-300 hover:border-yellow-400/50 flex items-center justify-center group p-4">
                  <div className="text-center">
                    <div className="mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1517941823-815bea90d291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGJyYW5kcyUyMGx1eHVyeXxlbnwxfHx8fDE3NjE4NDMxODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={brand}
                        className="w-16 h-16 object-contain mx-auto"
                      />
                    </div>
                    <p className="text-stone-800 group-hover:text-yellow-700 transition-colors">
                      {brand}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-stone-200 to-stone-100 rounded-3xl my-8">
        <div className="text-center mb-12">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
          <h2 className="text-4xl mb-4 text-stone-900">En Tendencia</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
          <p className="text-xl text-stone-700 max-w-2xl mx-auto">
            Los productos más populares del momento
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDetailsClick={() => onProductClick(product)}
              onAddToCart={(qty) => onAddToCart(product, qty)}
            />
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={onNavigateToCatalog}
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg shadow-yellow-500/30"
          >
            Ver Todos los Productos
          </Button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
          <h2 className="text-4xl mb-4 text-stone-900">Nuevos Ingresos</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
          <p className="text-xl text-stone-700 max-w-2xl mx-auto">
            Descubre las últimas incorporaciones a nuestra colección
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDetailsClick={() => onProductClick(product)}
              onAddToCart={(qty) => onAddToCart(product, qty)}
            />
          ))}
        </div>
      </section>

      {/* On Sale */}
      {onSaleProducts.length > 0 && (
        <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-red-50 to-amber-50 rounded-3xl my-8">
          <div className="text-center mb-12">
            <Tag className="w-12 h-12 mx-auto mb-4 text-red-600" />
            <h2 className="text-4xl mb-4 text-stone-900">Ofertas Especiales</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-amber-600 mx-auto mb-6 rounded-full" />
            <p className="text-xl text-stone-700 max-w-2xl mx-auto">
              Aprovecha descuentos exclusivos en productos seleccionados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {onSaleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDetailsClick={() => onProductClick(product)}
                onAddToCart={(qty) => onAddToCart(product, qty)}
              />
            ))}
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="bg-gradient-to-br from-stone-800 to-stone-900 text-stone-50 py-20 border-t border-b border-yellow-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl mb-6">Sobre LUXURY</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
            <p className="text-xl text-stone-200 mb-6">
              Desde 2010, LUXURY ha sido sinónimo de elegancia y sofisticación en el mundo de las fragancias y la relojería de lujo.
              Nuestro compromiso es ofrecer productos exclusivos que reflejen tu personalidad única.
            </p>
            <p className="text-xl text-stone-200">
              Cada producto es cuidadosamente seleccionado por expertos con más de 30 años de experiencia,
              garantizando autenticidad y calidad en cada compra.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center bg-stone-200 rounded-2xl p-12 border-2 border-yellow-400/30 shadow-xl shadow-yellow-500/10">
          <h2 className="text-4xl mb-4 text-stone-900">Únete a Nuestro Club Exclusivo</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-6 rounded-full" />
          <p className="text-xl text-stone-700 mb-8">
            Recibe ofertas especiales, lanzamientos anticipados y consejos de expertos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Ingresa tu email"
              className="flex-1 px-6 py-3 rounded-lg border-2 border-stone-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-400 bg-white"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white rounded-lg transition-colors shadow-lg shadow-yellow-500/30">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}