"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ICategory } from "@/types";
import CategoryForm from "@/components/admin/CategoryForm";
import Loader from "@/components/ui/Loader";

export default function EditCategoryPage() {
  const params = useParams();
  const [category, setCategory] = useState<ICategory | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      try {
        const res = await fetch(`/api/categories/${params.id}`);
        const data = await res.json();
        if (!data.error) setCategory(data);
      } catch (error) {
        console.error("Failed to fetch category:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, [params.id]);

  if (loading) return <Loader className="py-20" />;
  if (!category) return <p className="font-body text-luxury-silver">Category not found.</p>;

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-luxury-black mb-6">
        Edit Category
      </h1>
      <CategoryForm category={category} />
    </div>
  );
}
