"use client";

import { useEffect, useState } from "react";
import DashboardStats from "@/components/admin/DashboardStats";
import Loader from "@/components/ui/Loader";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [productsRes, categoriesRes, ordersRes, customersRes] = await Promise.all([
          fetch("/api/products?limit=1"),
          fetch("/api/categories"),
          fetch("/api/orders?limit=1"),
          fetch("/api/admin/customers"),
        ]);

        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        const ordersData = await ordersRes.json();
        const customersData = await customersRes.json();

        setStats({
          totalProducts: productsData.pagination?.total || 0,
          totalCategories: Array.isArray(categoriesData)
            ? categoriesData.length
            : 0,
          totalOrders: ordersData.pagination?.total || 0,
          totalRevenue: ordersData.orders?.reduce(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (sum: number, o: any) => sum + (o.totalAmount || 0),
            0
          ) || 0,
          totalCustomers: customersData.customers?.length || 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return <Loader className="py-20" />;
  }

  const dashboardStats = [
    {
      label: "Total Products",
      value: stats.totalProducts,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: "Categories",
      value: stats.totalCategories,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      label: "Total Orders",
      value: stats.totalOrders,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      label: "Revenue",
      value: formatPrice(stats.totalRevenue),
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Customers",
      value: stats.totalCustomers,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-luxury-black mb-6">
        Dashboard
      </h1>
      <DashboardStats stats={dashboardStats} />

      <div className="mt-8 bg-white p-6 rounded-lg border border-gray-100">
        <h2 className="text-lg font-display font-bold text-luxury-black mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <a
            href="/admin/products/new"
            className="p-4 border border-gray-200 rounded-lg hover:border-luxury-black transition-colors text-center"
          >
            <span className="text-sm font-body font-medium text-luxury-black">
              + Add New Product
            </span>
          </a>
          <a
            href="/admin/categories/new"
            className="p-4 border border-gray-200 rounded-lg hover:border-luxury-black transition-colors text-center"
          >
            <span className="text-sm font-body font-medium text-luxury-black">
              + Add New Category
            </span>
          </a>
          <a
            href="/admin/orders"
            className="p-4 border border-gray-200 rounded-lg hover:border-luxury-black transition-colors text-center"
          >
            <span className="text-sm font-body font-medium text-luxury-black">
              View Orders
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
