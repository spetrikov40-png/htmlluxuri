import { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { FilterSidebar, FilterState } from "./FilterSidebar";
import { Product, products } from "../data/products";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Footer } from "./Footer";

interface CatalogProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onNavigate?: (page: string) => void;
  searchQuery?: string;
}

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export function Catalog({ onProductClick, onAddToCart, onNavigate, searchQuery }: CatalogProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false); // Start with filters closed by default
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [currentFilters, setCurrentFilters] = useState<FilterState>({
    categories: [],
    subcategories: [],
    brands: [],
    fragranceFamilies: [],
    priceRange: [0, 10000],
    showOnSale: false,
    showNew: false,
    showTrending: false,
  });

  // Apply search when searchQuery changes
  useEffect(() => {
    handleFilterChange(currentFilters);
  }, [searchQuery]);

  const handleFilterChange = (filters: FilterState) => {
    setCurrentFilters(filters);
    let filtered = [...products];

    // Search query filter
    if (searchQuery && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((p) => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.subcategory.toLowerCase().includes(query) ||
        (p.fragranceFamily && p.fragranceFamily.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((p) => filters.categories.includes(p.category));
    }

    // Subcategory filter
    if (filters.subcategories.length > 0) {
      filtered = filtered.filter((p) => filters.subcategories.includes(p.subcategory));
    }

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter((p) => filters.brands.includes(p.brand));
    }

    // Fragrance family filter
    if (filters.fragranceFamilies.length > 0) {
      filtered = filtered.filter((p) => 
        p.fragranceFamily && filters.fragranceFamilies.includes(p.fragranceFamily)
      );
    }

    // Price range filter
    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Special filters
    if (filters.showOnSale) {
      filtered = filtered.filter((p) => p.isOnSale);
    }
    if (filters.showNew) {
      filtered = filtered.filter((p) => p.isNew);
    }
    if (filters.showTrending) {
      filtered = filtered.filter((p) => p.isTrending);
    }

    setFilteredProducts(filtered);
  };

  const sortProducts = (products: Product[], option: SortOption): Product[] => {
    const sorted = [...products];
    
    switch (option) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "name-asc":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "name-desc":
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return sorted;
    }
  };

  const displayProducts = sortProducts(filteredProducts, sortOption);

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <h1 className="text-4xl text-stone-900">Catálogo Completo</h1>
            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-stone-600" />
                <Select value={sortOption} onValueChange={(value: SortOption) => setSortOption(value)}>
                  <SelectTrigger className="w-[200px] border-stone-400">
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Por defecto</SelectItem>
                    <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                    <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                    <SelectItem value="name-asc">Nombre: A-Z</SelectItem>
                    <SelectItem value="name-desc">Nombre: Z-A</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filter Toggle Button */}
              <Button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                variant="outline"
                className="border-yellow-400 hover:bg-yellow-50"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                <span>{isFilterOpen ? 'Ocultar' : 'Mostrar'} Filtros</span>
              </Button>
            </div>
          </div>
          <p className="text-stone-700">
            {displayProducts.length} productos encontrados
          </p>
        </div>

        {/* Filters Panel - Horizontal at top */}
        <FilterSidebar
          onFilterChange={handleFilterChange}
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
        />

        {/* Products Grid */}
        <div className="w-full">
          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {displayProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDetailsClick={() => onProductClick(product)}
                  onAddToCart={(qty) => onAddToCart(product, qty)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-2xl text-stone-600 mb-4">
                No se encontraron productos con los filtros seleccionados
              </p>
              <p className="text-stone-500">
                Intenta ajustar tus filtros para ver más resultados
              </p>
            </div>
          )}
        </div>
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
