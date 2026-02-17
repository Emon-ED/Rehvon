"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IProduct, ICategory } from "@/types";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`/api/products?page=${page}&limit=20`);
      const data = await res.json();
      setProducts(data.products || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (loading) return <Loader className="py-20" />;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-display font-bold text-luxury-black">
          Products
        </h1>
        <Link href="/admin/products/new">
          <Button>+ New Product</Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Image
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Name
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Category
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Price
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Stock
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Status
              </th>
              <th className="text-right px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="px-4 md:px-6 py-4">
                  <div className="relative w-12 h-16 bg-luxury-cream rounded overflow-hidden">
                    {product.images?.[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-luxury-silver text-xs">
                        N/A
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm font-medium text-luxury-black max-w-[200px] truncate">
                  {product.name}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {typeof product.category === "object"
                    ? (product.category as ICategory).name
                    : "—"}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-black">
                  {formatPrice(product.discountPrice || product.price)}
                  {product.discountPrice && (
                    <span className="block text-xs text-luxury-silver line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {product.stock}
                </td>
                <td className="px-4 md:px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {product.isFeatured && (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-body rounded">
                        Featured
                      </span>
                    )}
                    {product.isTrending && (
                      <span className="px-2 py-0.5 bg-purple-50 text-purple-600 text-xs font-body rounded">
                        Trending
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 text-xs font-body rounded ${
                        product.isActive
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product._id}/edit`}
                      className="text-sm font-body text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="text-sm font-body text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-luxury-silver">No products yet.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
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
