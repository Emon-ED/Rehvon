"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ICategory } from "@/types";
import { generateSlug } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface CategoryFormProps {
  category?: ICategory;
}

export default function CategoryForm({ category }: CategoryFormProps) {
  const router = useRouter();
  const isEditing = !!category;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
    image: category?.image || "",
    isActive: category?.isActive ?? true,
    order: category?.order || 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });

    if (name === "name" && !isEditing) {
      setForm((prev) => ({ ...prev, slug: generateSlug(value) }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setForm((prev) => ({ ...prev, image: data.secure_url }));
      }
    } catch {
      setError("Failed to upload image");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = isEditing
        ? `/api/categories/${category._id}`
        : "/api/categories";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save category");
      }

      router.push("/admin/categories");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm font-body rounded">
          {error}
        </div>
      )}

      <Input
        label="Category Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <Input
        label="Slug"
        name="slug"
        value={form.slug}
        onChange={handleChange}
        required
      />

      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-1 font-body">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 font-body text-luxury-black placeholder-luxury-silver focus:outline-none focus:border-luxury-black focus:ring-1 focus:ring-luxury-black"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-1 font-body">
          Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="block w-full text-sm font-body text-luxury-gray file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-medium file:bg-luxury-cream file:text-luxury-black hover:file:bg-gray-200"
        />
        {form.image && (
          <div className="mt-2">
            <Input
              label="Image URL"
              name="image"
              value={form.image}
              onChange={handleChange}
            />
          </div>
        )}
      </div>

      <Input
        label="Display Order"
        name="order"
        type="number"
        value={form.order.toString()}
        onChange={handleChange}
      />

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isActive"
          id="isActive"
          checked={form.isActive}
          onChange={handleChange}
          className="w-4 h-4"
        />
        <label htmlFor="isActive" className="text-sm font-body text-luxury-gray">
          Active
        </label>
      </div>

      <div className="flex gap-4">
        <Button type="submit" loading={loading}>
          {isEditing ? "Update Category" : "Create Category"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/categories")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
