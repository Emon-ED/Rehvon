"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { IProduct } from "@/types";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import { useWishlist } from "@/hooks/useWishlist";

interface ProductCardProps {
  product: IProduct;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, removeItem, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product._id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeItem(product._id);
    } else {
      addItem(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-luxury-silver">
              <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Discount Badge */}
          {product.discountPrice && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-body font-medium px-2 py-1">
              -{getDiscountPercent(product.price, product.discountPrice)}%
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm"
          >
            <svg
              className={`w-5 h-5 ${inWishlist ? "text-red-500 fill-red-500" : "text-luxury-gray"}`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              fill={inWishlist ? "currentColor" : "none"}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Quick Add Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white font-body text-sm tracking-wider uppercase">
              View Details
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <h3 className="font-body text-sm font-medium text-luxury-black truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            {product.discountPrice ? (
              <>
                <span className="font-body text-sm font-semibold text-luxury-black">
                  {formatPrice(product.discountPrice)}
                </span>
                <span className="font-body text-xs text-luxury-silver line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="font-body text-sm font-semibold text-luxury-black">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
