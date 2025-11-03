import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { UserMenu } from "./UserMenu";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (view: string) => void;
  onSearch?: (query: string) => void;
}

export function Header({ cartCount, onCartClick, onNavigate, onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToContact = () => {
    const footer = document.getElementById('contact');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="bg-stone-900 text-stone-50 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center cursor-pointer"
          >
            <h1 className="text-3xl tracking-wider bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
              LUXURY
            </h1>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onNavigate("home")}
              className="hover:text-yellow-400 transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => onNavigate("catalog")}
              className="hover:text-yellow-400 transition-colors"
            >
              Catálogo
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="hover:text-yellow-400 transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={scrollToContact}
              className="hover:text-yellow-400 transition-colors"
            >
              Contacto
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hover:text-yellow-400 transition-colors" 
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={onCartClick}
              className="hover:text-yellow-400 transition-colors relative"
              aria-label="Carrito"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-500 to-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <div className="h-6 w-px bg-stone-700 hidden md:block" />
            <UserMenu />
            <button
              className="md:hidden hover:text-yellow-400 transition-colors ml-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="mt-4 pb-2">
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                type="text"
                placeholder="Buscar productos, marcas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-stone-800 border-stone-700 text-stone-50 placeholder:text-stone-400"
                autoFocus
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
              >
                Buscar
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="border-stone-700 hover:bg-stone-800"
              >
                Cancelar
              </Button>
            </form>
          </div>
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button 
              onClick={() => { onNavigate("home"); setIsMenuOpen(false); }}
              className="hover:text-yellow-400 transition-colors text-left"
            >
              Inicio
            </button>
            <button 
              onClick={() => { onNavigate("catalog"); setIsMenuOpen(false); }}
              className="hover:text-yellow-400 transition-colors text-left"
            >
              Catálogo
            </button>
            <button 
              onClick={() => { onNavigate("about"); setIsMenuOpen(false); }}
              className="hover:text-yellow-400 transition-colors text-left"
            >
              Nosotros
            </button>
            <button 
              onClick={() => { scrollToContact(); setIsMenuOpen(false); }}
              className="hover:text-yellow-400 transition-colors text-left"
            >
              Contacto
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
