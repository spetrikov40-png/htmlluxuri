import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  CheckCircle2,
  MapPin,
  User,
  Mail,
  Phone,
} from "lucide-react";
import { CartItem } from "./Cart";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface CheckoutProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  appliedPromo?: { code: string; discount: number } | null;
  onBack: () => void;
  onComplete: () => void;
}

export function Checkout({
  items,
  subtotal,
  discount,
  total,
  appliedPromo,
  onBack,
  onComplete,
}: CheckoutProps) {
  const [step, setStep] = useState<"info" | "payment" | "complete">("info");
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    // Shipping Address
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "México",
    // Payment
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("complete");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Order Complete View
  if (step === "complete") {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl mb-4 text-stone-900">
            ¡Pedido Completado!
          </h1>
          <p className="text-stone-600 mb-2">
            Gracias por tu compra en Luxury
          </p>
          <p className="text-stone-600 mb-8">
            Recibirás un correo de confirmación con los detalles de tu pedido
          </p>

          <div className="bg-stone-50 border border-stone-300 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-stone-700">Número de orden:</span>
              <span className="text-stone-900">
                #LUX-{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-stone-700">Total pagado:</span>
              <span className="text-2xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                ${total.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-stone-700">Envío estimado:</span>
              <span className="text-stone-900">3-5 días hábiles</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={onComplete}
              size="lg"
              className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
            >
              Volver al Inicio
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:text-yellow-600"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Carrito
          </Button>
          <h1 className="text-3xl text-stone-900">Finalizar Compra</h1>
          <div className="w-40" /> {/* Spacer */}
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 gap-4">
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === "info"
                  ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-white"
                  : "bg-green-600 text-white"
              }`}
            >
              {step === "info" ? "1" : <CheckCircle2 className="w-5 h-5" />}
            </div>
            <span className="ml-2 text-stone-900">Información</span>
          </div>
          <div className="w-16 h-1 bg-stone-300" />
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === "payment"
                  ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-white"
                  : "bg-stone-300 text-stone-600"
              }`}
            >
              2
            </div>
            <span className="ml-2 text-stone-900">Pago</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === "info" && (
              <form onSubmit={handleContinueToPayment}>
                {/* Personal Information */}
                <Card className="p-6 mb-6">
                  <div className="flex items-center gap-2 mb-6">
                    <User className="w-5 h-5 text-yellow-600" />
                    <h2 className="text-2xl text-stone-900">
                      Información Personal
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nombre *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleInputChange("firstName", e.target.value)
                        }
                        required
                        className="border-stone-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Apellido *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleInputChange("lastName", e.target.value)
                        }
                        required
                        className="border-stone-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Correo Electrónico *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        required
                        className="border-stone-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Teléfono *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        required
                        className="border-stone-400"
                      />
                    </div>
                  </div>
                </Card>

                {/* Shipping Address */}
                <Card className="p-6 mb-6">
                  <div className="flex items-center gap-2 mb-6">
                    <MapPin className="w-5 h-5 text-yellow-600" />
                    <h2 className="text-2xl text-stone-900">
                      Dirección de Envío
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Dirección *</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) =>
                          handleInputChange("address", e.target.value)
                        }
                        required
                        className="border-stone-400"
                        placeholder="Calle y número"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">Ciudad *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) =>
                            handleInputChange("city", e.target.value)
                          }
                          required
                          className="border-stone-400"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">Estado *</Label>
                        <Input
                          id="state"
                          value={formData.state}
                          onChange={(e) =>
                            handleInputChange("state", e.target.value)
                          }
                          required
                          className="border-stone-400"
                        />
                      </div>
                      <div>
                        <Label htmlFor="zipCode">Código Postal *</Label>
                        <Input
                          id="zipCode"
                          value={formData.zipCode}
                          onChange={(e) =>
                            handleInputChange("zipCode", e.target.value)
                          }
                          required
                          className="border-stone-400"
                        />
                      </div>
                      <div>
                        <Label htmlFor="country">País *</Label>
                        <Select
                          value={formData.country}
                          onValueChange={(value) =>
                            handleInputChange("country", value)
                          }
                        >
                          <SelectTrigger className="border-stone-400">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="México">México</SelectItem>
                            <SelectItem value="Estados Unidos">
                              Estados Unidos
                            </SelectItem>
                            <SelectItem value="España">España</SelectItem>
                            <SelectItem value="Argentina">Argentina</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
                >
                  Continuar al Pago
                </Button>
              </form>
            )}

            {step === "payment" && (
              <form onSubmit={handleCompleteOrder}>
                <Card className="p-6 mb-6">
                  <div className="flex items-center gap-2 mb-6">
                    <CreditCard className="w-5 h-5 text-yellow-600" />
                    <h2 className="text-2xl text-stone-900">
                      Información de Pago
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Número de Tarjeta *</Label>
                      <Input
                        id="cardNumber"
                        value={formData.cardNumber}
                        onChange={(e) =>
                          handleInputChange("cardNumber", e.target.value)
                        }
                        required
                        className="border-stone-400"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardName">
                        Nombre en la Tarjeta *
                      </Label>
                      <Input
                        id="cardName"
                        value={formData.cardName}
                        onChange={(e) =>
                          handleInputChange("cardName", e.target.value)
                        }
                        required
                        className="border-stone-400"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Fecha de Exp. *</Label>
                        <Input
                          id="expiryDate"
                          value={formData.expiryDate}
                          onChange={(e) =>
                            handleInputChange("expiryDate", e.target.value)
                          }
                          required
                          className="border-stone-400"
                          placeholder="MM/AA"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV *</Label>
                        <Input
                          id="cvv"
                          value={formData.cvv}
                          onChange={(e) =>
                            handleInputChange("cvv", e.target.value)
                          }
                          required
                          className="border-stone-400"
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
                    <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-800">
                      Tu información de pago está protegida con cifrado SSL de
                      256 bits. Nunca compartimos tus datos con terceros.
                    </p>
                  </div>
                </Card>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep("info")}
                    className="flex-1 border-stone-400"
                  >
                    Volver
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
                  >
                    Confirmar Pago
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-2xl mb-6 text-stone-900">
                Resumen del Pedido
              </h2>

              {/* Products */}
              <div className="space-y-4 mb-6 pb-6 border-b border-stone-300">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-stone-200 to-stone-100 rounded overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-stone-900 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-stone-600">
                        Cantidad: {item.quantity}
                      </p>
                      <p className="text-sm text-stone-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-stone-300">
                <div className="flex justify-between text-stone-700">
                  <span>Subtotal ({items.length} productos)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between items-center text-green-600">
                    <div className="flex items-center gap-2">
                      <span>Descuento</span>
                      <Badge className="bg-green-600 text-xs">
                        {appliedPromo.code}
                      </Badge>
                    </div>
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
                <span className="text-xl text-stone-900">Total</span>
                <span className="text-3xl bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>

              <div className="p-3 bg-stone-50 border border-stone-300 rounded text-center">
                <p className="text-xs text-stone-600">
                  🚚 Envío gratis en todos los pedidos
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
