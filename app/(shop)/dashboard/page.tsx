"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { IOrder } from "@/types";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import Loader from "@/components/ui/Loader";

export default function DashboardPage() {
  const router = useRouter();
  const { user, customerData, loading: authLoading, logout, refreshCustomerData } = useAuth();
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "profile">("overview");
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [editProfile, setEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    displayName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "India",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (customerData) {
      setProfileForm({
        displayName: customerData.displayName || "",
        phone: customerData.phone || "",
        street: customerData.address?.street || "",
        city: customerData.address?.city || "",
        state: customerData.address?.state || "",
        zipCode: customerData.address?.zipCode || "",
        country: customerData.address?.country || "India",
      });
    }
  }, [customerData]);

  useEffect(() => {
    if (user && activeTab === "orders") {
      fetchOrders();
    }
  }, [user, activeTab]);

  const fetchOrders = async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const res = await fetch(`/api/customers/${user.uid}/orders`);
      const data = await res.json();
      if (res.ok) {
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/customers/${user.uid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: profileForm.displayName,
          phone: profileForm.phone,
          address: {
            street: profileForm.street,
            city: profileForm.city,
            state: profileForm.state,
            zipCode: profileForm.zipCode,
            country: profileForm.country,
          },
        }),
      });
      if (res.ok) {
        await refreshCustomerData();
        setEditProfile(false);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-green-100 text-green-700";
      case "shipped": return "bg-blue-100 text-blue-700";
      case "confirmed": return "bg-yellow-100 text-yellow-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 min-h-screen bg-luxury-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-display font-bold text-luxury-black">
              My Dashboard
            </h1>
            <p className="font-body text-sm text-luxury-silver mt-1">
              Welcome back, {customerData?.displayName || user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 md:mt-0 px-6 py-2.5 border-2 border-luxury-black text-luxury-black font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-black hover:text-white transition-all"
          >
            Sign Out
          </button>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white p-1">
          {(["overview", "orders", "profile"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 font-body text-sm font-medium tracking-wider uppercase transition-all ${
                activeTab === tab
                  ? "bg-luxury-black text-white"
                  : "text-luxury-gray hover:text-luxury-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-luxury-cream rounded-full flex items-center justify-center">
                  {customerData?.photoURL ? (
                    <img
                      src={customerData.photoURL}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-display font-bold text-luxury-black">
                      {(customerData?.displayName || user.email || "U")[0].toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-bold text-luxury-black">
                    {customerData?.displayName || "Set your name"}
                  </h3>
                  <p className="font-body text-sm text-luxury-silver">
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("profile")}
                className="w-full py-2.5 border border-gray-200 text-luxury-black font-body text-xs font-medium tracking-wider uppercase hover:border-luxury-black transition-colors"
              >
                Edit Profile
              </button>
            </div>

            <div className="bg-white p-6">
              <svg className="w-8 h-8 text-gold-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h3 className="font-display font-bold text-2xl text-luxury-black">
                {customerData?.orders?.length || 0}
              </h3>
              <p className="font-body text-sm text-luxury-silver">Total Orders</p>
              <button
                onClick={() => setActiveTab("orders")}
                className="mt-4 w-full py-2.5 border border-gray-200 text-luxury-black font-body text-xs font-medium tracking-wider uppercase hover:border-luxury-black transition-colors"
              >
                View Orders
              </button>
            </div>

            <div className="bg-white p-6">
              <svg className="w-8 h-8 text-gold-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <h3 className="font-display font-bold text-lg text-luxury-black">
                Wishlist
              </h3>
              <p className="font-body text-sm text-luxury-silver mb-4">
                Your saved items
              </p>
              <Link
                href="/wishlist"
                className="block w-full py-2.5 border border-gray-200 text-luxury-black font-body text-xs font-medium tracking-wider uppercase hover:border-luxury-black transition-colors text-center"
              >
                View Wishlist
              </Link>
            </div>

            {/* Quick Shop */}
            <div className="md:col-span-3 bg-luxury-black p-8 text-white text-center">
              <h3 className="text-2xl font-display font-bold mb-2">
                Continue Shopping
              </h3>
              <p className="font-body text-white/60 mb-6">
                Explore our latest collections and find your next favorite piece.
              </p>
              <Link
                href="/category/shirts"
                className="inline-block px-10 py-3.5 bg-gold-500 text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-gold-600 transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {loadingOrders ? (
              <Loader className="py-20" />
            ) : orders.length === 0 ? (
              <div className="bg-white p-12 text-center">
                <svg className="w-16 h-16 text-luxury-silver mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <h3 className="text-xl font-display font-bold text-luxury-black mb-2">
                  No Orders Yet
                </h3>
                <p className="font-body text-sm text-luxury-silver mb-6">
                  Start shopping to see your orders here.
                </p>
                <Link
                  href="/"
                  className="inline-block px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="bg-white p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <p className="font-body text-xs text-luxury-silver uppercase tracking-wider">
                          Order #{order.orderNumber}
                        </p>
                        <p className="font-body text-xs text-luxury-silver mt-1">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <span
                        className={`mt-2 sm:mt-0 inline-block px-3 py-1 text-xs font-body font-medium uppercase tracking-wider rounded-full ${statusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="border-t border-gray-100 pt-4 space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover"
                            />
                          )}
                          <div className="flex-1">
                            <p className="font-body text-sm font-medium text-luxury-black">
                              {item.name}
                            </p>
                            <p className="font-body text-xs text-luxury-silver">
                              Size: {item.size} | Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-body text-sm font-medium text-luxury-black">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-center">
                      <span className="font-body text-sm text-luxury-silver">
                        Total
                      </span>
                      <span className="font-display font-bold text-lg text-luxury-black">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold text-luxury-black">
                  Profile Information
                </h2>
                {!editProfile && (
                  <button
                    onClick={() => setEditProfile(true)}
                    className="px-4 py-2 border border-gray-200 text-luxury-black font-body text-xs font-medium tracking-wider uppercase hover:border-luxury-black transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>

              {editProfile ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-body font-medium text-luxury-black mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.displayName}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, displayName: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium text-luxury-black mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-body font-medium text-luxury-black mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user.email || ""}
                      disabled
                      className="w-full px-4 py-3 border border-gray-100 bg-gray-50 font-body text-sm text-luxury-silver"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-medium text-luxury-black mb-1.5">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={profileForm.street}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, street: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <input
                      type="text"
                      placeholder="City"
                      value={profileForm.city}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, city: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={profileForm.state}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, state: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="ZIP"
                      value={profileForm.zipCode}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, zipCode: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Country"
                      value={profileForm.country}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, country: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-luxury-black transition-colors"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors disabled:opacity-50"
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      onClick={() => setEditProfile(false)}
                      className="px-8 py-3 border border-gray-200 text-luxury-gray font-body text-sm font-medium tracking-wider uppercase hover:border-luxury-black transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <p className="font-body text-xs text-luxury-silver uppercase tracking-wider mb-1">
                        Name
                      </p>
                      <p className="font-body text-sm text-luxury-black">
                        {customerData?.displayName || "Not set"}
                      </p>
                    </div>
                    <div>
                      <p className="font-body text-xs text-luxury-silver uppercase tracking-wider mb-1">
                        Email
                      </p>
                      <p className="font-body text-sm text-luxury-black">
                        {user.email}
                      </p>
                    </div>
                    <div>
                      <p className="font-body text-xs text-luxury-silver uppercase tracking-wider mb-1">
                        Phone
                      </p>
                      <p className="font-body text-sm text-luxury-black">
                        {customerData?.phone || "Not set"}
                      </p>
                    </div>
                    <div>
                      <p className="font-body text-xs text-luxury-silver uppercase tracking-wider mb-1">
                        Address
                      </p>
                      <p className="font-body text-sm text-luxury-black">
                        {customerData?.address?.street
                          ? `${customerData.address.street}, ${customerData.address.city}, ${customerData.address.state} ${customerData.address.zipCode}`
                          : "Not set"}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="font-body text-xs text-luxury-silver">
                      Member since{" "}
                      {new Date(customerData?.createdAt || Date.now()).toLocaleDateString(
                        "en-IN",
                        { year: "numeric", month: "long" }
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
