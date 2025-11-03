import { User, Settings, Package, Heart, LogOut, LogIn, UserPlus } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Login } from "./Login";
import { Register } from "./Register";

export function UserMenu() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Usuario");
  const [userEmail, setUserEmail] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLoginSuccess = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("Usuario");
    setUserEmail("");
  };

  const handleSwitchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  if (!isLoggedIn) {
    return (
      <>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowLogin(true)}
            className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors px-2 py-1.5 rounded hover:bg-stone-800"
          >
            <LogIn className="w-4 h-4" />
            <span className="hidden lg:inline text-sm">Ingresar</span>
          </button>
          <button
            onClick={() => setShowRegister(true)}
            className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 transition-all px-3 py-1.5 rounded shadow-md hover:shadow-lg"
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden lg:inline text-sm">Registrarse</span>
          </button>
        </div>

        <Login
          isOpen={showLogin}
          onClose={() => setShowLogin(false)}
          onSuccess={handleLoginSuccess}
          onSwitchToRegister={handleSwitchToRegister}
        />

        <Register
          isOpen={showRegister}
          onClose={() => setShowRegister(false)}
          onSuccess={handleLoginSuccess}
          onSwitchToLogin={handleSwitchToLogin}
        />
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 hover:text-yellow-400 transition-colors focus:outline-none">
          <Avatar className="w-8 h-8 border-2 border-yellow-400">
            <AvatarFallback className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="hidden md:inline">{userName}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-stone-900 text-stone-50 border-stone-700">
        <DropdownMenuLabel className="text-yellow-400">Mi Cuenta</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-stone-700" />
        <DropdownMenuItem className="hover:bg-stone-800 hover:text-yellow-400 cursor-pointer">
          <User className="mr-2 h-4 w-4" />
          <span>Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-stone-800 hover:text-yellow-400 cursor-pointer">
          <Package className="mr-2 h-4 w-4" />
          <span>Mis Pedidos</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-stone-800 hover:text-yellow-400 cursor-pointer">
          <Heart className="mr-2 h-4 w-4" />
          <span>Lista de Deseos</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-stone-800 hover:text-yellow-400 cursor-pointer">
          <Settings className="mr-2 h-4 w-4" />
          <span>Configuración</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-stone-700" />
        <DropdownMenuItem
          onClick={handleLogout}
          className="hover:bg-stone-800 hover:text-red-400 cursor-pointer"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Cerrar Sesión</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
