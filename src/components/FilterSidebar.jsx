"use client";

import CategoryFilter from "./CategoryFilter";
import PriceRangeFilter from "./PriceRangeFilter";
import BrandFilter from "./BrandFilter";

export default function FilterSidebar({
  isOpen,
  onClose,
  categories,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  brands,
  selectedBrands,
  onBrandToggle,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-80 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } flex flex-col`}
      >
        

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={onCategoryChange}
          />
          <PriceRangeFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={onMinPriceChange}
            onMaxPriceChange={onMaxPriceChange}
          />
          <BrandFilter
            brands={brands}
            selectedBrands={selectedBrands}
            onBrandToggle={onBrandToggle}
          />
        </div>

        {hasActiveFilters && (
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={onClearFilters}
              className="w-full bg-red-50 text-red-600 border border-red-200 rounded-lg py-2.5 text-sm font-medium hover:bg-red-100 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
