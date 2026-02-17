"use client";

import { useEffect, useState } from "react";
import { IOrder } from "@/types";
import { formatPrice } from "@/lib/utils";
import Loader from "@/components/ui/Loader";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700",
  confirmed: "bg-blue-50 text-blue-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: newStatus as IOrder["status"] } : o
          )
        );
      }
    } catch (error) {
      console.error("Failed to update order:", error);
    } finally {
      setUpdating(null);
    }
  };

  useEffect(() => {
    async function fetchOrders() {
      try {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: "20",
        });
        if (statusFilter) params.set("status", statusFilter);

        const res = await fetch(`/api/orders?${params}`);
        const data = await res.json();
        setOrders(data.orders || []);
        setTotalPages(data.pagination?.pages || 1);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [page, statusFilter]);

  if (loading) return <Loader className="py-20" />;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-display font-bold text-luxury-black">
          Orders
        </h1>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2 border border-gray-300 font-body text-sm focus:outline-none focus:border-luxury-black rounded"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Order #
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Customer
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Items
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Total
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Date
              </th>
              <th className="text-right px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="px-4 md:px-6 py-4 font-body text-sm font-medium text-luxury-black">
                  {order.orderNumber}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-gray">
                  <div>
                    {order.customerInfo.firstName} {order.customerInfo.lastName}
                  </div>
                  <div className="text-xs text-luxury-silver">
                    {order.customerInfo.email}
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {order.items.length} item{order.items.length > 1 ? "s" : ""}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm font-medium text-luxury-black">
                  {formatPrice(order.totalAmount)}
                </td>
                <td className="px-4 md:px-6 py-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-body rounded capitalize ${
                      STATUS_COLORS[order.status] || ""
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 md:px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {order.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleStatusChange(order._id, "confirmed")}
                          disabled={updating === order._id}
                          className="px-3 py-1.5 bg-green-600 text-white text-xs font-body font-medium rounded hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                          {updating === order._id ? "..." : "Confirm"}
                        </button>
                        <button
                          onClick={() => handleStatusChange(order._id, "cancelled")}
                          disabled={updating === order._id}
                          className="px-3 py-1.5 bg-red-600 text-white text-xs font-body font-medium rounded hover:bg-red-700 transition-colors disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                    {order.status === "confirmed" && (
                      <button
                        onClick={() => handleStatusChange(order._id, "shipped")}
                        disabled={updating === order._id}
                        className="px-3 py-1.5 bg-purple-600 text-white text-xs font-body font-medium rounded hover:bg-purple-700 transition-colors disabled:opacity-50"
                      >
                        {updating === order._id ? "..." : "Mark Shipped"}
                      </button>
                    )}
                    {order.status === "shipped" && (
                      <button
                        onClick={() => handleStatusChange(order._id, "delivered")}
                        disabled={updating === order._id}
                        className="px-3 py-1.5 bg-green-600 text-white text-xs font-body font-medium rounded hover:bg-green-700 transition-colors disabled:opacity-50"
                      >
                        {updating === order._id ? "..." : "Mark Delivered"}
                      </button>
                    )}
                    {(order.status === "delivered" || order.status === "cancelled") && (
                      <span className="text-xs font-body text-luxury-silver italic">
                        Completed
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-luxury-silver">No orders found.</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 border border-gray-300 text-sm font-body disabled:opacity-30 rounded"
          >
            Previous
          </button>
          <span className="text-sm font-body text-luxury-silver">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 border border-gray-300 text-sm font-body disabled:opacity-30 rounded"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
