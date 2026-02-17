"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/context/AuthContext";
import { IProduct } from "@/types";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { user, customerData, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "India",
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Pre-fill form with customer data
  useEffect(() => {
    if (customerData) {
      const nameParts = (customerData.displayName || "").split(" ");
      setForm((prev) => ({
        ...prev,
        firstName: nameParts[0] || prev.firstName,
        lastName: nameParts.slice(1).join(" ") || prev.lastName,
        email: customerData.email || prev.email,
        phone: customerData.phone || prev.phone,
        address: customerData.address?.street || prev.address,
        city: customerData.address?.city || prev.city,
        state: customerData.address?.state || prev.state,
        zipCode: customerData.address?.zipCode || prev.zipCode,
        country: customerData.address?.country || prev.country,
      }));
    }
  }, [customerData]);

  useEffect(() => {
    if (mounted && items.length === 0 && !orderPlaced) {
      router.push("/cart");
    }
  }, [mounted, items.length, orderPlaced, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderItems = items.map((item) => {
        const product = item.product as IProduct;
        return {
          product: product._id,
          name: product.name,
          price: product.discountPrice || product.price,
          quantity: item.quantity,
          size: item.size,
          image: product.images?.[0] || "",
        };
      });

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: orderItems,
          totalAmount: totalPrice,
          customerInfo: form,
          paymentMethod: "cod",
          customerUid: user?.uid || null,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setOrderNumber(data.orderNumber);
        setOrderPlaced(true);
        clearCart();
      }
    } catch (error) {
      console.error("Order failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || authLoading) {
    return null;
  }

  // Require login to checkout
  if (!user) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center bg-luxury-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 bg-luxury-black/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-luxury-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-display font-bold text-luxury-black mb-3">
            Sign In to Continue
          </h1>
          <p className="font-body text-sm text-luxury-silver mb-8">
            You need to be signed in to complete your purchase. Create a free account
            or sign in to continue to checkout.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-8 py-3 border-2 border-luxury-black text-luxury-black font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-black hover:text-white transition-all"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0 && !orderPlaced) {
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-display font-bold text-luxury-black mb-3">
            Order Confirmed!
          </h1>
          <p className="font-body text-luxury-gray mb-2">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
          <p className="font-body text-sm text-luxury-silver mb-8">
            Order Number: <span className="font-medium text-luxury-black">{orderNumber}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
            >
              View Orders
            </Link>
            <Link
              href="/"
              className="px-8 py-3 border-2 border-luxury-black text-luxury-black font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-black hover:text-white transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-display font-bold text-luxury-black mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Shipping Info */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-lg font-display font-bold text-luxury-black">
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <Input
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="State"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="ZIP Code"
                  name="zipCode"
                  value={form.zipCode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="pt-4">
                <h2 className="text-lg font-display font-bold text-luxury-black mb-4">
                  Payment Method
                </h2>
                <div className="flex items-center gap-3 p-4 border-2 border-luxury-black bg-luxury-cream">
                  <div className="w-5 h-5 rounded-full border-2 border-luxury-black flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-luxury-black" />
                  </div>
                  <span className="font-body text-sm font-medium">
                    Cash on Delivery (COD)
                  </span>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-luxury-cream p-6 sticky top-24">
                <h2 className="text-lg font-display font-bold text-luxury-black mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4 border-b border-gray-200 pb-4 mb-4">
                  {items.map((item, idx) => {
                    const product = item.product as IProduct;
                    const price = product.discountPrice || product.price;
                    return (
                      <div key={idx} className="flex justify-between text-sm font-body">
                        <span className="text-luxury-gray truncate max-w-[160px]">
                          {product.name} x{item.quantity}
                        </span>
                        <span className="text-luxury-black font-medium">
                          {formatPrice(price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="space-y-2 border-b border-gray-200 pb-4 mb-4">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-luxury-gray">Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                </div>
                <div className="flex justify-between font-body mb-6">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-lg">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  loading={loading}
                >
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
