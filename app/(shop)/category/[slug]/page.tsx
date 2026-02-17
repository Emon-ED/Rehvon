"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import ProductGrid from "@/components/shop/ProductGrid";
import FilterSidebar, { FilterState } from "@/components/shop/FilterSidebar";
import Loader from "@/components/ui/Loader";
import { IProduct, ICategory } from "@/types";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [products, setProducts] = useState<IProduct[]>([]);
  const [category, setCategory] = useState<ICategory | null>(null);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    minPrice: "",
    maxPrice: "",
    sizes: [],
    sort: "newest",
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        category: slug,
        page: page.toString(),
        limit: "12",
        sort: filters.sort,
      });

      if (filters.minPrice) params.set("minPrice", filters.minPrice);
      if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
      if (filters.sizes.length) params.set("sizes", filters.sizes.join(","));

      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      setProducts(data.products || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, [slug, page, filters]);

  useEffect(() => {
    fetch(`/api/categories/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setCategory(data);
      })
      .catch(console.error);
  }, [slug]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* Header */}
      <div className="bg-luxury-cream py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-500 font-body text-sm tracking-[0.2em] uppercase mb-2">
            Collection
          </p>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-luxury-black capitalize">
            {category?.name || slug.replace(/-/g, " ")}
          </h1>
          {category?.description && (
            <p className="mt-3 text-luxury-silver font-body max-w-lg mx-auto">
              {category.description}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-body font-medium text-luxury-black"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } md:block w-full md:w-64 flex-shrink-0`}
          >
            <FilterSidebar
              onFilterChange={handleFilterChange}
              currentFilters={filters}
            />
          </aside>

          {/* Products */}
          <div className="flex-1">
            {loading ? (
              <Loader className="py-20" />
            ) : (
              <>
                <ProductGrid products={products} columns={3} />

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-300 text-sm font-body disabled:opacity-30 hover:border-luxury-black transition-colors"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (p) => (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`w-10 h-10 flex items-center justify-center text-sm font-body border transition-colors ${
                            p === page
                              ? "bg-luxury-black text-white border-luxury-black"
                              : "border-gray-300 hover:border-luxury-black"
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}
                    <button
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-gray-300 text-sm font-body disabled:opacity-30 hover:border-luxury-black transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
