"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/ui/Loader";

interface Customer {
  _id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  phone: string;
  orders: string[];
  createdAt: string;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const res = await fetch("/api/admin/customers");
        const data = await res.json();
        setCustomers(data.customers || []);
      } catch (error) {
        console.error("Failed to fetch customers:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCustomers();
  }, []);

  if (loading) return <Loader className="py-20" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-luxury-black">
            Customers
          </h1>
          <p className="font-body text-sm text-luxury-silver mt-1">
            {customers.length} registered customer{customers.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Customer
              </th>
              <th className="text-left px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Email
              </th>
              <th className="text-left px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Phone
              </th>
              <th className="text-left px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Orders
              </th>
              <th className="text-left px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Joined
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((customer) => (
              <tr key={customer._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-luxury-cream flex items-center justify-center text-sm font-display font-bold text-luxury-black">
                      {(customer.displayName || customer.email)[0].toUpperCase()}
                    </div>
                    <span className="font-body text-sm font-medium text-luxury-black">
                      {customer.displayName || "—"}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 font-body text-sm text-luxury-gray">
                  {customer.email}
                </td>
                <td className="px-6 py-4 font-body text-sm text-luxury-gray">
                  {customer.phone || "—"}
                </td>
                <td className="px-6 py-4 font-body text-sm text-luxury-black font-medium">
                  {customer.orders?.length || 0}
                </td>
                <td className="px-6 py-4 font-body text-xs text-luxury-silver">
                  {new Date(customer.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {customers.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-luxury-silver">No customers registered yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
