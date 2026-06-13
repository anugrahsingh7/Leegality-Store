"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Navbar from "@/components/Navbar";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import Pagination from "@/components/Pagination";
import ProductLoader from "@/components/ProductLoader";

const PRODUCTS_PER_PAGE = 9;
const STORAGE_KEY = "ecommerce_filters";

const defaultFilters = {
  category: "all",
  minPrice: "",
  maxPrice: "",
  selectedBrands: [],
  sortBy: "featured",
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [uniqueBrands, setUniqueBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  const [filters, setFilters] = useState(defaultFilters);

  const loadSavedFilters = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setFilters((prev) => ({ ...prev, ...parsed }));
        }
      } catch (e) {
        console.error("Failed to load saved filters:", e);
      }
    }
  }, []);

  const saveFilters = useCallback((newFilters) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newFilters));
      } catch (e) {
        console.error("Failed to save filters:", e);
      }
    }
  }, []);

  useEffect(() => {
    loadSavedFilters();
  }, [loadSavedFilters]);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products?limit=100",
      );
      const cats = [
        ...new Set(response.data.products.map((p) => p.category)),
      ].sort();
      setCategories(cats);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let url = "https://dummyjson.com/products";
      const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;

      if (filters.category !== "all") {
        url = `https://dummyjson.com/products/category/${encodeURIComponent(filters.category)}`;
      }

      const response = await axios.get(url, {
        params: {
          limit: PRODUCTS_PER_PAGE,
          skip: skip,
        },
      });

      let fetchedProducts = response.data.products;

      if (filters.category === "all" && response.data.total) {
        const allResponse = await axios.get("https://dummyjson.com/products", {
          params: { limit: 100, skip: 0 },
        });
        const brands = [
          ...new Set(
            allResponse.data.products.map((p) => p.brand).filter(Boolean),
          ),
        ].sort();
        setUniqueBrands(brands);
        setTotalProducts(allResponse.data.total);
        setTotalPages(Math.ceil(allResponse.data.total / PRODUCTS_PER_PAGE));
      } else {
        const brands = [
          ...new Set(
            response.data.products.map((p) => p.brand).filter(Boolean),
          ),
        ].sort();
        setUniqueBrands(brands);
        setTotalProducts(response.data.total);
        setTotalPages(Math.ceil(response.data.total / PRODUCTS_PER_PAGE));
      }

      if (filters.minPrice || filters.maxPrice) {
        let allProductsToFilter = fetchedProducts;
        if (filters.category === "all") {
          const allResponse = await axios.get(
            "https://dummyjson.com/products",
            {
              params: { limit: 100, skip: 0 },
            },
          );
          allProductsToFilter = allResponse.data.products;
        } else {
          const allCatResponse = await axios.get(
            `https://dummyjson.com/products/category/${encodeURIComponent(filters.category)}`,
            {
              params: { limit: 100, skip: 0 },
            },
          );
          allProductsToFilter = allCatResponse.data.products;
        }

        fetchedProducts = allProductsToFilter.filter((p) => {
          if (filters.minPrice && p.price < parseFloat(filters.minPrice))
            return false;
          if (filters.maxPrice && p.price > parseFloat(filters.maxPrice))
            return false;
          return true;
        });
        setTotalProducts(fetchedProducts.length);
        setTotalPages(Math.ceil(fetchedProducts.length / PRODUCTS_PER_PAGE));
        const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
        fetchedProducts = fetchedProducts.slice(
          start,
          start + PRODUCTS_PER_PAGE,
        );
      }

      if (filters.selectedBrands.length > 0) {
        let allProductsToFilter = fetchedProducts;
        if (!filters.minPrice && !filters.maxPrice) {
          if (filters.category === "all") {
            const allResponse = await axios.get(
              "https://dummyjson.com/products",
              {
                params: { limit: 100, skip: 0 },
              },
            );
            allProductsToFilter = allResponse.data.products;
          } else {
            const allCatResponse = await axios.get(
              `https://dummyjson.com/products/category/${encodeURIComponent(filters.category)}`,
              {
                params: { limit: 100, skip: 0 },
              },
            );
            allProductsToFilter = allCatResponse.data.products;
          }
        }

        fetchedProducts = allProductsToFilter.filter((p) => {
          if (filters.minPrice && p.price < parseFloat(filters.minPrice))
            return false;
          if (filters.maxPrice && p.price > parseFloat(filters.maxPrice))
            return false;
          if (
            filters.selectedBrands.length > 0 &&
            !filters.selectedBrands.includes(p.brand)
          )
            return false;
          return true;
        });
        setTotalProducts(fetchedProducts.length);
        setTotalPages(Math.ceil(fetchedProducts.length / PRODUCTS_PER_PAGE));
        const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
        fetchedProducts = fetchedProducts.slice(
          start,
          start + PRODUCTS_PER_PAGE,
        );
      }

      if (filters.sortBy !== "featured") {
        let allProducts = [];
        if (filters.category === "all") {
          const allResponse = await axios.get(
            "https://dummyjson.com/products",
            {
              params: { limit: 100, skip: 0 },
            },
          );
          allProducts = allResponse.data.products;
        } else {
          const allCatResponse = await axios.get(
            `https://dummyjson.com/products/category/${encodeURIComponent(filters.category)}`,
            {
              params: { limit: 100, skip: 0 },
            },
          );
          allProducts = allCatResponse.data.products;
        }

        const filtered = allProducts.filter((p) => {
          if (filters.minPrice && p.price < parseFloat(filters.minPrice))
            return false;
          if (filters.maxPrice && p.price > parseFloat(filters.maxPrice))
            return false;
          if (
            filters.selectedBrands.length > 0 &&
            !filters.selectedBrands.includes(p.brand)
          )
            return false;
          return true;
        });

        const sorted = [...filtered].sort((a, b) => {
          if (filters.sortBy === "price-low-high") return a.price - b.price;
          if (filters.sortBy === "price-high-low") return b.price - a.price;
          if (filters.sortBy === "rating") return b.rating - a.rating;
          return 0;
        });

        setTotalProducts(sorted.length);
        setTotalPages(Math.ceil(sorted.length / PRODUCTS_PER_PAGE));
        const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
        fetchedProducts = sorted.slice(start, start + PRODUCTS_PER_PAGE);
      }

      setProducts(fetchedProducts);
    } catch (err) {
      setError("Failed to fetch products. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    saveFilters(updatedFilters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    saveFilters(defaultFilters);
    setCurrentPage(1);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex items-center justify-center min-h-[70vh] px-4">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Oops!</h2>
            <p className="text-lg text-red-600 mb-4">{error}</p>
            <button
              onClick={() => fetchProducts()}
              className="bg-[#febd69] text-gray-900 px-6 py-3 rounded-md font-semibold hover:bg-[#f0a500] transition-colors w-full"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <FilterSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          categories={categories}
          selectedCategory={filters.category}
          onCategoryChange={(cat) => handleFilterChange({ category: cat })}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(min) => handleFilterChange({ minPrice: min })}
          onMaxPriceChange={(max) => handleFilterChange({ maxPrice: max })}
          brands={uniqueBrands}
          selectedBrands={filters.selectedBrands}
          onBrandToggle={(brand) => {
            const newBrands = filters.selectedBrands.includes(brand)
              ? filters.selectedBrands.filter((b) => b !== brand)
              : [...filters.selectedBrands, brand];
            handleFilterChange({ selectedBrands: newBrands });
          }}
          hasActiveFilters={
            filters.category !== "all" ||
            filters.minPrice ||
            filters.maxPrice ||
            filters.selectedBrands.length > 0
          }
          onClearFilters={handleClearFilters}
        />

        <main className="flex-1 w-full">
          <div className="bg-white border-b border-gray-200 px-4 py-4 lg:px-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden flex items-center justify-center w-10 h-10 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 text-gray-700 font-medium"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                      />
                    </svg>
                  </button>
                  <h1 className="text-lg font-semibold text-gray-900">
                    {totalProducts}{" "}
                    {totalProducts === 1 ? "product" : "products"}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Sort:</span>
                  <select
                    value={filters.sortBy}
                    onChange={(e) =>
                      handleFilterChange({ sortBy: e.target.value })
                    }
                    className="text-sm bg-white border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#febd69] focus:border-transparent cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="rating">Avg. Rating</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <ProductLoader />
          ) : (
            <>
              <ProductGrid products={products} />

              {totalPages > 1 && (
                <div className="bg-white border-t border-gray-200 px-4 py-6 lg:px-8">
                  <div className="max-w-4xl mx-auto">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
