"use client";

import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import ProductGrid from "@/components/shop/ProductGrid";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold text-luxury-black">
            Wishlist
          </h1>
          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-sm font-body text-luxury-silver hover:text-red-500 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <svg
              className="w-16 h-16 mx-auto text-luxury-silver mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <p className="font-body text-luxury-silver text-lg mb-6">
              Your wishlist is empty
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <ProductGrid products={items} />
        )}
      </div>
    </div>
  );
}
