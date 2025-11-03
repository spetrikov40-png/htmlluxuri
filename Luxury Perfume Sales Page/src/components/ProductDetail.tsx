import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ShoppingCart, ArrowLeft, Minus, Plus, Package } from "lucide-react";
import { Product, products } from "../data/products";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { ProductCard } from "./ProductCard";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onProductClick: (product: Product) => void;
}

export function ProductDetail({ product, onBack, onAddToCart, onProductClick }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  // Get similar products (same category, different product)
  const similarProducts = products
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id &&
        (p.subcategory === product.subcategory || p.brand === product.brand)
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover:text-yellow-600"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al catálogo
        </Button>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-lg p-8 shadow-lg">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-stone-200 to-stone-100 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-4 left-4 flex gap-2">
              {product.isNew && (
                <Badge className="bg-green-600 hover:bg-green-700">Nuevo</Badge>
              )}
              {product.isOnSale && (
                <Badge className="bg-red-600 hover:bg-red-700">Oferta</Badge>
              )}
              {product.isTrending && (
                <Badge className="bg-yellow-600 hover:bg-yellow-700">Tendencia</Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-sm text-stone-600">{product.brand}</span>
            </div>
            <h1 className="text-4xl mb-2 text-stone-900">{product.name}</h1>
            <p className="text-xl text-stone-700 mb-6">{product.description}</p>

            {/* Price */}
            <div className="mb-6">
              {product.originalPrice ? (
                <div className="flex items-center gap-4">
                  <span className="text-4xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                    ${product.price}
                  </span>
                  <span className="text-2xl text-stone-500 line-through">
                    ${product.originalPrice}
                  </span>
                  <Badge variant="destructive">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                </div>
              ) : (
                <span className="text-4xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                  ${product.price}
                </span>
              )}
            </div>

            {/* Stock */}
            <div className="mb-6 flex items-center gap-2">
              <Package className="w-5 h-5 text-green-600" />
              <span className="text-stone-700">
                {product.stock > 0 ? (
                  <>
                    <span className="text-green-600">En stock</span> ({product.stock} disponibles)
                  </>
                ) : (
                  <span className="text-red-600">Agotado</span>
                )}
              </span>
            </div>

            {/* Characteristics */}
            {product.characteristics && (
              <div className="mb-6">
                <h3 className="text-xl mb-3 text-stone-900">Características</h3>
                <ul className="space-y-2">
                  {product.characteristics.map((char, index) => (
                    <li key={index} className="flex items-start gap-2 text-stone-700">
                      <span className="text-yellow-600 mt-1">•</span>
                      <span>{char}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Details */}
            {product.details && (
              <div className="mb-6">
                <h3 className="text-xl mb-3 text-stone-900">Descripción Detallada</h3>
                <p className="text-stone-700 leading-relaxed">{product.details}</p>
              </div>
            )}

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="mb-6">
                <h3 className="text-xl mb-3 text-stone-900">Cantidad</h3>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="border-stone-400"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-2xl w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    className="border-stone-400"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg shadow-yellow-500/30 w-full"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stock > 0 ? "Añadir al Carrito" : "Agotado"}
            </Button>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl mb-8 text-stone-900 text-center">Productos Similares</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProducts.map((similarProduct) => (
                <ProductCard
                  key={similarProduct.id}
                  product={similarProduct}
                  onDetailsClick={() => onProductClick(similarProduct)}
                  onAddToCart={(qty) => onAddToCart(similarProduct, qty)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
