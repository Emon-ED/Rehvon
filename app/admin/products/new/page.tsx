"use client";

import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-luxury-black mb-6">
        Create Product
      </h1>
      <ProductForm />
    </div>
  );
}
