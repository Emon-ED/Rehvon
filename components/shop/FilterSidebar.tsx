"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  currentFilters: FilterState;
}

export interface FilterState {
  minPrice: string;
  maxPrice: string;
  sizes: string[];
  sort: string;
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A-Z" },
];

export default function FilterSidebar({
  onFilterChange,
  currentFilters,
}: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>(currentFilters);

  const handleSizeToggle = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    const newFilters = { ...filters, sizes: newSizes };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSortChange = (sort: string) => {
    const newFilters = { ...filters, sort };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (key: "minPrice" | "maxPrice", value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const applyPriceFilter = () => {
    onFilterChange(filters);
  };

  const clearFilters = () => {
    const cleared: FilterState = {
      minPrice: "",
      maxPrice: "",
      sizes: [],
      sort: "newest",
    };
    setFilters(cleared);
    onFilterChange(cleared);
  };

  return (
    <div className="space-y-8">
      {/* Sort */}
      <div>
        <h3 className="font-body font-semibold text-sm uppercase tracking-wider text-luxury-black mb-3">
          Sort By
        </h3>
        <div className="space-y-2">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSortChange(option.value)}
              className={`block w-full text-left text-sm font-body py-1.5 transition-colors ${
                filters.sort === option.value
                  ? "text-luxury-black font-medium"
                  : "text-luxury-silver hover:text-luxury-black"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-body font-semibold text-sm uppercase tracking-wider text-luxury-black mb-3">
          Price Range
        </h3>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => handlePriceChange("minPrice", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 text-sm font-body focus:outline-none focus:border-luxury-black"
          />
          <span className="text-luxury-silver">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 text-sm font-body focus:outline-none focus:border-luxury-black"
          />
        </div>
        <button
          onClick={applyPriceFilter}
          className="mt-2 text-sm font-body text-luxury-black underline hover:text-gold-600"
        >
          Apply
        </button>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="font-body font-semibold text-sm uppercase tracking-wider text-luxury-black mb-3">
          Sizes
        </h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeToggle(size)}
              className={`w-10 h-10 flex items-center justify-center text-xs font-body border transition-colors ${
                filters.sizes.includes(size)
                  ? "bg-luxury-black text-white border-luxury-black"
                  : "border-gray-300 text-luxury-gray hover:border-luxury-black"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Clear */}
      <Button variant="outline" size="sm" onClick={clearFilters} className="w-full">
        Clear Filters
      </Button>
    </div>
  );
}
