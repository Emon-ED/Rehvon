"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ICategory } from "@/types";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data || []);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await fetch(`/api/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (loading) return <Loader className="py-20" />;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-display font-bold text-luxury-black">
          Categories
        </h1>
        <Link href="/admin/categories/new">
          <Button>+ New Category</Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Image
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Name
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Slug
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider hidden md:table-cell">
                Order
              </th>
              <th className="text-right px-4 md:px-6 py-3 text-xs font-body font-semibold text-luxury-silver uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map((category) => (
              <tr key={category._id} className="hover:bg-gray-50">
                <td className="px-4 md:px-6 py-4">
                  <div className="relative w-12 h-12 bg-luxury-cream rounded overflow-hidden">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt={category.name}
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
                <td className="px-4 md:px-6 py-4 font-body text-sm font-medium text-luxury-black">
                  {category.name}
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {category.slug}
                </td>
                <td className="px-4 md:px-6 py-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-body rounded ${
                      category.isActive
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-4 font-body text-sm text-luxury-silver hidden md:table-cell">
                  {category.order}
                </td>
                <td className="px-4 md:px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/categories/${category._id}/edit`}
                      className="text-sm font-body text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(category._id)}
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

        {categories.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-luxury-silver">No categories yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
