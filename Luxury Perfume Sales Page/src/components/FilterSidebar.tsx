import { useState } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { brands, fragranceFamilies } from "../data/products";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  isOpen: boolean;
  onClose: () => void;
}

export interface FilterState {
  categories: string[];
  subcategories: string[];
  brands: string[];
  fragranceFamilies: string[];
  priceRange: [number, number];
  showOnSale: boolean;
  showNew: boolean;
  showTrending: boolean;
}

export function FilterSidebar({ onFilterChange, isOpen, onClose }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    subcategories: [],
    brands: [],
    fragranceFamilies: [],
    priceRange: [0, 10000],
    showOnSale: false,
    showNew: false,
    showTrending: false,
  });

  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter((c) => c !== category);
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
  };

  const handleSubcategoryChange = (subcategory: string, checked: boolean) => {
    const newSubcategories = checked
      ? [...filters.subcategories, subcategory]
      : filters.subcategories.filter((s) => s !== subcategory);
    const newFilters = { ...filters, subcategories: newSubcategories };
    setFilters(newFilters);
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brand]
      : filters.brands.filter((b) => b !== brand);
    const newFilters = { ...filters, brands: newBrands };
    setFilters(newFilters);
  };

  const handleFragranceFamilyChange = (family: string, checked: boolean) => {
    const newFragranceFamilies = checked
      ? [...filters.fragranceFamilies, family]
      : filters.fragranceFamilies.filter((f) => f !== family);
    const newFilters = { ...filters, fragranceFamilies: newFragranceFamilies };
    setFilters(newFilters);
  };

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...filters, priceRange: [value[0], value[1]] as [number, number] };
    setFilters(newFilters);
  };

  const handleSpecialFilterChange = (
    filter: "showOnSale" | "showNew" | "showTrending",
    checked: boolean
  ) => {
    const newFilters = { ...filters, [filter]: checked };
    setFilters(newFilters);
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      categories: [],
      subcategories: [],
      brands: [],
      fragranceFamilies: [],
      priceRange: [0, 10000],
      showOnSale: false,
      showNew: false,
      showTrending: false,
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const applyFilters = () => {
    onFilterChange(filters);
    onClose(); // Close filters when applying
  };

  if (!isOpen) return null;

  return (
    <div className="w-full bg-white border border-stone-300 rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-yellow-600" />
          <h3 className="text-xl text-stone-900">Filtros Avanzados</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Filters Grid - Horizontal Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Categories */}
        <div>
          <h4 className="mb-3 text-stone-800">Categoría</h4>
          <div className="space-y-2">
            {["Perfume", "Reloj"].map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={(checked) =>
                    handleCategoryChange(category, checked as boolean)
                  }
                  className="border-stone-400"
                />
                <Label
                  htmlFor={`cat-${category}`}
                  className="text-sm cursor-pointer text-stone-700"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Subcategories */}
        <div>
          <h4 className="mb-3 text-stone-800">Género</h4>
          <div className="space-y-2">
            {["Hombre", "Mujer", "Unisex"].map((subcategory) => (
              <div key={subcategory} className="flex items-center space-x-2">
                <Checkbox
                  id={`sub-${subcategory}`}
                  checked={filters.subcategories.includes(subcategory)}
                  onCheckedChange={(checked) =>
                    handleSubcategoryChange(subcategory, checked as boolean)
                  }
                  className="border-stone-400"
                />
                <Label
                  htmlFor={`sub-${subcategory}`}
                  className="text-sm cursor-pointer text-stone-700"
                >
                  {subcategory}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Brands */}
        <div>
          <h4 className="mb-3 text-stone-800">Marca</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={filters.brands.includes(brand)}
                  onCheckedChange={(checked) =>
                    handleBrandChange(brand, checked as boolean)
                  }
                  className="border-stone-400"
                />
                <Label
                  htmlFor={`brand-${brand}`}
                  className="text-sm cursor-pointer text-stone-700"
                >
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Fragrance Families */}
        <div>
          <h4 className="mb-3 text-stone-800">Familia de Fragancia</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
            {fragranceFamilies.map((family) => (
              <div key={family} className="flex items-center space-x-2">
                <Checkbox
                  id={`family-${family}`}
                  checked={filters.fragranceFamilies.includes(family)}
                  onCheckedChange={(checked) =>
                    handleFragranceFamilyChange(family, checked as boolean)
                  }
                  className="border-stone-400"
                />
                <Label
                  htmlFor={`family-${family}`}
                  className="text-sm cursor-pointer text-stone-700"
                >
                  {family}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row - Price Range and Special Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 pb-6 border-b border-stone-300">
        {/* Price Range */}
        <div>
          <h4 className="mb-3 text-stone-800">Rango de Precio</h4>
          <div className="px-2">
            <Slider
              min={0}
              max={10000}
              step={100}
              value={filters.priceRange}
              onValueChange={handlePriceChange}
              className="mb-4"
            />
            <div className="flex justify-between text-sm text-stone-600">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Special Filters */}
        <div>
          <h4 className="mb-3 text-stone-800">Especiales</h4>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="on-sale"
                checked={filters.showOnSale}
                onCheckedChange={(checked) =>
                  handleSpecialFilterChange("showOnSale", checked as boolean)
                }
                className="border-stone-400"
              />
              <Label htmlFor="on-sale" className="text-sm cursor-pointer text-stone-700">
                En Oferta
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="new"
                checked={filters.showNew}
                onCheckedChange={(checked) =>
                  handleSpecialFilterChange("showNew", checked as boolean)
                }
                className="border-stone-400"
              />
              <Label htmlFor="new" className="text-sm cursor-pointer text-stone-700">
                Nuevos Ingresos
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="trending"
                checked={filters.showTrending}
                onCheckedChange={(checked) =>
                  handleSpecialFilterChange("showTrending", checked as boolean)
                }
                className="border-stone-400"
              />
              <Label htmlFor="trending" className="text-sm cursor-pointer text-stone-700">
                Tendencia
              </Label>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4">
        <Button
          onClick={clearFilters}
          variant="outline"
          className="border-stone-400 hover:bg-stone-200"
        >
          Limpiar Filtros
        </Button>
        <Button
          onClick={applyFilters}
          className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
        >
          Aplicar Filtros
        </Button>
      </div>
    </div>
  );
}
