"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import CartItem from "@/components/shop/CartItem";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, clearCart, totalPrice } = useCart();

  return (
    <div className="pt-20 md:pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-display font-bold text-luxury-black mb-8">
          Shopping Cart
        </h1>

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
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <p className="font-body text-luxury-silver text-lg mb-6">
              Your cart is empty
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {items.map((item, index) => (
                <CartItem key={`${(typeof item.product === 'string' ? item.product : item.product._id)}-${item.size}-${index}`} item={item} />
              ))}
              <button
                onClick={clearCart}
                className="mt-4 text-sm font-body text-luxury-silver hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-luxury-cream p-6 sticky top-24">
                <h2 className="text-lg font-display font-bold text-luxury-black mb-6">
                  Order Summary
                </h2>
                <div className="space-y-3 border-b border-gray-200 pb-4 mb-4">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-luxury-gray">Subtotal</span>
                    <span className="text-luxury-black font-medium">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-luxury-gray">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                </div>
                <div className="flex justify-between font-body mb-6">
                  <span className="font-semibold text-luxury-black">Total</span>
                  <span className="font-bold text-lg text-luxury-black">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <Link href="/checkout">
                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Link
                  href="/"
                  className="block text-center mt-4 text-sm font-body text-luxury-silver hover:text-luxury-black transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
