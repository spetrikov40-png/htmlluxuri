import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { Product } from "../data/products";
import { useState } from "react";
import { Badge } from "./ui/badge";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (
    productId: number,
    newQuantity: number,
  ) => void;
  onRemoveItem: (productId: number) => void;
  onClose: () => void;
  onCheckout: (checkoutData: {
    subtotal: number;
    discount: number;
    total: number;
    appliedPromo: { code: string; discount: number } | null;
  }) => void;
}

export function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onCheckout,
}: CartProps) {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discount: number;
  } | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const discount = appliedPromo
    ? subtotal * appliedPromo.discount
    : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    // Mock promo codes
    const promoCodes: { [key: string]: number } = {
      LUXURY10: 0.1,
      LUXURY20: 0.2,
      WELCOME15: 0.15,
    };

    const code = promoCode.toUpperCase();
    if (promoCodes[code]) {
      setAppliedPromo({ code, discount: promoCodes[code] });
    } else {
      alert("Código promocional inválido");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-4">
        <ShoppingBag className="w-24 h-24 text-stone-400 mb-4" />
        <h2 className="text-3xl mb-4 text-stone-900">
          Tu carrito está vacío
        </h2>
        <p className="text-stone-600 mb-8 text-center">
          ¡Explora nuestro catálogo y encuentra productos
          increíbles!
        </p>
        <Button
          onClick={onClose}
          className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
        >
          Ir al Catálogo
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="hover:text-yellow-600"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continuar Comprando
            </Button>
          </div>
          <h1 className="text-3xl text-stone-900">
            Carrito de Compras
          </h1>
          <div className="w-40" /> {/* Spacer for alignment */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-lg p-6 shadow-md flex flex-col sm:flex-row gap-6"
              >
                {/* Product Image */}
                <div className="w-full sm:w-32 h-32 flex-shrink-0">
                  <div className="aspect-square bg-gradient-to-br from-stone-200 to-stone-100 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm text-stone-600">
                        {item.product.brand}
                      </p>
                      <h3 className="text-xl text-stone-900">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-stone-600 mt-1">
                        {item.product.category} •{" "}
                        {item.product.subcategory}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        onRemoveItem(item.product.id)
                      }
                      className="text-red-600 hover:text-red-700 transition-colors"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.quantity - 1,
                          )
                        }
                        disabled={item.quantity <= 1}
                        className="h-8 w-8 border-stone-400"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-12 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.quantity + 1,
                          )
                        }
                        disabled={
                          item.quantity >= item.product.stock
                        }
                        className="h-8 w-8 border-stone-400"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-2xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                        ${item.product.price * item.quantity}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-sm text-stone-600">
                          ${item.product.price} c/u
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-md sticky top-24">
              <h2 className="text-2xl mb-6 text-stone-900">
                Resumen del Pedido
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm mb-2 text-stone-700">
                  Código Promocional
                </label>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Ingresa tu código"
                    value={promoCode}
                    onChange={(e) =>
                      setPromoCode(e.target.value)
                    }
                    disabled={!!appliedPromo}
                    className="border-stone-400"
                  />
                  {!appliedPromo ? (
                    <Button
                      onClick={handleApplyPromo}
                      variant="outline"
                      className="border-yellow-400 hover:bg-yellow-50"
                    >
                      <Tag className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleRemovePromo}
                      variant="outline"
                      className="border-red-400 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                {appliedPromo && (
                  <Badge className="mt-2 bg-green-600 hover:bg-green-700">
                    ✓ {appliedPromo.code} aplicado:{" "}
                    {appliedPromo.discount * 100}% descuento
                  </Badge>
                )}
                {!appliedPromo && (
                  <div className="mt-2 p-2 bg-amber-50 border border-amber-200 rounded">
                    <p className="text-xs text-amber-800">
                      <strong>💡 Códigos disponibles:</strong><br/>
                      LUXURY10 (10% off) • LUXURY20 (20% off) • WELCOME15 (15% off)
                    </p>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-stone-300">
                <div className="flex justify-between text-stone-700">
                  <span>
                    Subtotal ({items.length} productos)
                  </span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>
                      Descuento ({appliedPromo.discount * 100}%)
                    </span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-700">
                  <span>Envío</span>
                  <span className="text-green-600">Gratis</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl text-stone-900">
                  Total
                </span>
                <span className="text-3xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Button
                size="lg"
                onClick={() =>
                  onCheckout({
                    subtotal,
                    discount,
                    total,
                    appliedPromo,
                  })
                }
                className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg shadow-yellow-500/30"
              >
                Proceder al Pago
              </Button>

              <p className="text-xs text-center text-stone-600 mt-4">
                Envío gratis en todos los pedidos
              </p>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-stone-900 mb-2">Compra Segura</h3>
            <p className="text-sm text-stone-600">Tus datos están protegidos</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h3 className="text-stone-900 mb-2">Devoluciones Fáciles</h3>
            <p className="text-sm text-stone-600">30 días para devolver</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-stone-900 mb-2">Soporte 24/7</h3>
            <p className="text-sm text-stone-600">Estamos aquí para ayudarte</p>
          </div>
        </div>
      </div>
    </div>
  );
}