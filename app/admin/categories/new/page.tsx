"use client";

import CategoryForm from "@/components/admin/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-luxury-black mb-6">
        Create Category
      </h1>
      <CategoryForm />
    </div>
  );
}
