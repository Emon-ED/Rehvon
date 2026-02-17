"use client";

import Image from "next/image";
import Link from "next/link";
import { ICartItem, IProduct } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";

interface CartItemProps {
  item: ICartItem;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCart();
  const product = item.product as IProduct;
  const price = product.discountPrice || product.price;

  return (
    <div className="flex gap-4 py-6 border-b border-gray-100">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative w-24 h-32 flex-shrink-0 bg-luxury-cream overflow-hidden"
      >
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-luxury-silver">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/product/${product.slug}`}
          className="font-body text-sm font-medium text-luxury-black hover:text-gold-600 truncate block"
        >
          {product.name}
        </Link>
        <p className="font-body text-xs text-luxury-silver mt-1">
          Size: {item.size}
        </p>
        <p className="font-body text-sm font-semibold text-luxury-black mt-2">
          {formatPrice(price)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center border border-gray-300">
            <button
              onClick={() =>
                updateQuantity(product._id, item.size, item.quantity - 1)
              }
              disabled={item.quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-luxury-gray hover:text-luxury-black disabled:opacity-30"
            >
              -
            </button>
            <span className="w-8 h-8 flex items-center justify-center text-sm font-body">
              {item.quantity}
            </span>
            <button
              onClick={() =>
                updateQuantity(product._id, item.size, item.quantity + 1)
              }
              className="w-8 h-8 flex items-center justify-center text-luxury-gray hover:text-luxury-black"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeItem(product._id, item.size)}
            className="text-luxury-silver hover:text-red-500 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Line Total */}
      <div className="text-right">
        <p className="font-body text-sm font-semibold text-luxury-black">
          {formatPrice(price * item.quantity)}
        </p>
      </div>
    </div>
  );
}
