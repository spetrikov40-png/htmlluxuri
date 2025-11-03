import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ShoppingCart, Eye } from "lucide-react";
import { Product } from "../data/products";
import { Badge } from "./ui/badge";

interface ProductCardProps {
  product: Product;
  onDetailsClick: () => void;
  onAddToCart: (quantity: number) => void;
}

export function ProductCard({ product, onDetailsClick, onAddToCart }: ProductCardProps) {
  return (
    <div className="group bg-stone-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-300 border border-stone-300 hover:border-yellow-400/50">
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-stone-200 to-stone-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <Badge className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white shadow-lg">
            {product.category}
          </Badge>
          {product.isNew && (
            <Badge className="bg-green-600 hover:bg-green-700">Nuevo</Badge>
          )}
          {product.isOnSale && (
            <Badge className="bg-red-600 hover:bg-red-700">Oferta</Badge>
          )}
          {product.isTrending && (
            <Badge className="bg-blue-600 hover:bg-blue-700">Tendencia</Badge>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/0 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="p-6">
        <p className="text-sm text-stone-600 mb-1">{product.brand}</p>
        <h3 className="text-2xl mb-2 text-stone-900 group-hover:text-amber-800 transition-colors">
          {product.name}
        </h3>
        <p className="text-stone-700 mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          {product.originalPrice ? (
            <div className="flex flex-col">
              <span className="text-3xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                ${product.price}
              </span>
              <span className="text-sm text-stone-500 line-through">
                ${product.originalPrice}
              </span>
            </div>
          ) : (
            <span className="text-3xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
              ${product.price}
            </span>
          )}
          <p className="text-sm text-stone-600">
            Stock: {product.stock > 0 ? product.stock : "Agotado"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={onDetailsClick}
            variant="outline"
            className="flex-1 border-yellow-400 hover:bg-yellow-50"
          >
            <Eye className="w-4 h-4 mr-2" />
            Detalles
          </Button>
          <Button
            onClick={() => onAddToCart(1)}
            disabled={product.stock === 0}
            className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-md hover:shadow-lg hover:shadow-yellow-500/30"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Añadir
          </Button>
        </div>
      </div>
    </div>
  );
}
