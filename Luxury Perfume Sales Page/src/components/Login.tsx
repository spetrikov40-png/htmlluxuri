import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface LoginProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userName: string, userEmail: string) => void;
  onSwitchToRegister: () => void;
}

export function Login({ isOpen, onClose, onSuccess, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Por favor ingresa un email válido");
      return;
    }

    setIsLoading(true);

    // Simulación de login (aquí se integraría con Supabase)
    setTimeout(() => {
      setIsLoading(false);
      const userName = email.split("@")[0];
      onSuccess(userName, email);
      toast.success("¡Bienvenido de vuelta!");
      onClose();
      setEmail("");
      setPassword("");
    }, 1000);
  };

  const handleClose = () => {
    setEmail("");
    setPassword("");
    setShowPassword(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[450px] bg-stone-50">
        <DialogHeader>
          <DialogTitle className="text-3xl text-center bg-gradient-to-r from-yellow-600 to-amber-700 bg-clip-text text-transparent">
            Iniciar Sesión
          </DialogTitle>
          <DialogDescription className="text-center text-stone-600">
            Bienvenido de vuelta a Luxury
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-stone-700">
              Correo Electrónico
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 border-stone-300"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-stone-700">
              Contraseña
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 border-stone-300"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-700"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-yellow-600 hover:text-yellow-700 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white shadow-lg"
            disabled={isLoading}
          >
            {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </Button>

          {/* Demo Credentials */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs text-amber-800 text-center">
              <strong>Demo:</strong> Usa cualquier email y contraseña para probar
            </p>
          </div>

          {/* Switch to Register */}
          <div className="text-center pt-4 border-t border-stone-200">
            <p className="text-sm text-stone-600">
              ¿No tienes una cuenta?{" "}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-yellow-600 hover:text-yellow-700 hover:underline"
              >
                Regístrate aquí
              </button>
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
