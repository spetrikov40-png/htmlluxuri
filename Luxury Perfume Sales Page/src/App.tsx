import { useState } from "react";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { Catalog } from "./components/Catalog";
import { ProductDetail } from "./components/ProductDetail";
import { Cart, CartItem } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { About } from "./components/About";
import { Terms } from "./components/Terms";
import { Privacy } from "./components/Privacy";
import { Product } from "./data/products";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

type View = "home" | "catalog" | "product-detail" | "cart" | "checkout" | "about" | "terms" | "privacy";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [checkoutData, setCheckoutData] = useState<{
    subtotal: number;
    discount: number;
    total: number;
    appliedPromo: { code: string; discount: number } | null;
  }>({
    subtotal: 0,
    discount: 0,
    total: 0,
    appliedPromo: null,
  });

  const handleNavigate = (view: View | string) => {
    // Map string values to View type
    const viewMap: Record<string, View> = {
      home: "home",
      catalog: "catalog",
      about: "about",
      terms: "terms",
      privacy: "privacy",
    };
    
    const targetView = viewMap[view] || "home";
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    const existingItemIndex = cartItems.findIndex(
      (item) => item.product.id === product.id
    );

    if (existingItemIndex >= 0) {
      const newCartItems = [...cartItems];
      const newQuantity = newCartItems[existingItemIndex].quantity + quantity;
      
      if (newQuantity <= product.stock) {
        newCartItems[existingItemIndex].quantity = newQuantity;
        setCartItems(newCartItems);
        toast.success(`${product.name} actualizado en el carrito`);
      } else {
        toast.error(`Solo hay ${product.stock} unidades disponibles`);
      }
    } else {
      if (quantity <= product.stock) {
        setCartItems([...cartItems, { product, quantity }]);
        toast.success(`${product.name} añadido al carrito`);
      } else {
        toast.error(`Solo hay ${product.stock} unidades disponibles`);
      }
    }
  };

  const handleUpdateCartQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      handleRemoveFromCart(productId);
      return;
    }

    const newCartItems = cartItems.map((item) => {
      if (item.product.id === productId) {
        if (newQuantity <= item.product.stock) {
          return { ...item, quantity: newQuantity };
        } else {
          toast.error(`Solo hay ${item.product.stock} unidades disponibles`);
          return item;
        }
      }
      return item;
    });

    setCartItems(newCartItems);
  };

  const handleRemoveFromCart = (productId: number) => {
    const item = cartItems.find((item) => item.product.id === productId);
    setCartItems(cartItems.filter((item) => item.product.id !== productId));
    if (item) {
      toast.success(`${item.product.name} eliminado del carrito`);
    }
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (data: {
    subtotal: number;
    discount: number;
    total: number;
    appliedPromo: { code: string; discount: number } | null;
  }) => {
    setCheckoutData(data);
    setCurrentView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckoutComplete = () => {
    setCartItems([]); // Clear cart after successful order
    setCurrentView("home");
    toast.success("¡Gracias por tu compra! Recibirás un correo de confirmación.");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-stone-100">
      <Header
        cartCount={totalCartItems}
        onCartClick={() => handleNavigate("cart")}
        onNavigate={(view) => handleNavigate(view as View)}
        onSearch={handleSearch}
      />

      {currentView === "home" && (
        <Home
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
          onNavigateToCatalog={() => handleNavigate("catalog")}
          onNavigate={handleNavigate}
        />
      )}

      {currentView === "catalog" && (
        <Catalog
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
          searchQuery={searchQuery}
        />
      )}

      {currentView === "product-detail" && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onBack={() => handleNavigate("catalog")}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
        />
      )}

      {currentView === "cart" && (
        <Cart
          items={cartItems}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClose={() => handleNavigate("catalog")}
          onCheckout={handleCheckout}
        />
      )}

      {currentView === "checkout" && (
        <Checkout
          items={cartItems}
          subtotal={checkoutData.subtotal}
          discount={checkoutData.discount}
          total={checkoutData.total}
          appliedPromo={checkoutData.appliedPromo}
          onBack={() => handleNavigate("cart")}
          onComplete={handleCheckoutComplete}
        />
      )}

      {currentView === "about" && (
        <About
          onBack={() => handleNavigate("home")}
          onNavigate={handleNavigate}
        />
      )}

      {currentView === "terms" && (
        <Terms
          onBack={() => handleNavigate("home")}
          onNavigate={handleNavigate}
        />
      )}

      {currentView === "privacy" && (
        <Privacy
          onBack={() => handleNavigate("home")}
          onNavigate={handleNavigate}
        />
      )}

      <Toaster position="bottom-right" />
    </div>
  );
}