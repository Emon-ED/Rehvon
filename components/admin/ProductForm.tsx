"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { IProduct, ICategory } from "@/types";
import { generateSlug } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface ProductFormProps {
  product?: IProduct;
}

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!product;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    price: product?.price || 0,
    discountPrice: product?.discountPrice || 0,
    images: product?.images || [],
    category: (typeof product?.category === "object"
      ? product.category._id
      : product?.category) || "",
    sizes: product?.sizes || [],
    colors: product?.colors || [],
    stock: product?.stock || 0,
    isFeatured: product?.isFeatured || false,
    isTrending: product?.isTrending || false,
    isActive: product?.isActive ?? true,
  });
  const [colorInput, setColorInput] = useState("");

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(data || []))
      .catch(console.error);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? parseFloat(value) || 0
          : value,
    }));

    if (name === "name" && !isEditing) {
      setForm((prev) => ({ ...prev, slug: generateSlug(value) }));
    }
  };

  const handleSizeToggle = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleAddColor = () => {
    if (colorInput.trim() && !form.colors.includes(colorInput.trim())) {
      setForm((prev) => ({
        ...prev,
        colors: [...prev.colors, colorInput.trim()],
      }));
      setColorInput("");
    }
  };

  const handleRemoveColor = (color: string) => {
    setForm((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c !== color),
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (data.secure_url) {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, data.secure_url],
          }));
        }
      } catch {
        setError("Failed to upload image");
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = isEditing
        ? `/api/products/${product._id}`
        : "/api/products";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save product");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm font-body rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Product Name"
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
      </div>

      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-1 font-body">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 font-body text-luxury-black focus:outline-none focus:border-luxury-black focus:ring-1 focus:ring-luxury-black"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="Price"
          name="price"
          type="number"
          value={form.price.toString()}
          onChange={handleChange}
          required
        />
        <Input
          label="Discount Price"
          name="discountPrice"
          type="number"
          value={form.discountPrice.toString()}
          onChange={handleChange}
        />
        <Input
          label="Stock"
          name="stock"
          type="number"
          value={form.stock.toString()}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-1 font-body">
          Category
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 font-body text-luxury-black focus:outline-none focus:border-luxury-black"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Sizes */}
      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-2 font-body">
          Sizes
        </label>
        <div className="flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => handleSizeToggle(size)}
              className={`w-12 h-10 flex items-center justify-center text-sm font-body border transition-colors ${
                form.sizes.includes(size)
                  ? "bg-luxury-black text-white border-luxury-black"
                  : "border-gray-300 text-luxury-gray hover:border-luxury-black"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-2 font-body">
          Colors
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={colorInput}
            onChange={(e) => setColorInput(e.target.value)}
            placeholder="Add color"
            className="px-4 py-2 border border-gray-300 font-body text-sm focus:outline-none focus:border-luxury-black"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddColor();
              }
            }}
          />
          <Button type="button" size="sm" onClick={handleAddColor}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {form.colors.map((color) => (
            <span
              key={color}
              className="inline-flex items-center gap-1 px-3 py-1 bg-luxury-cream text-sm font-body"
            >
              {color}
              <button
                type="button"
                onClick={() => handleRemoveColor(color)}
                className="text-luxury-silver hover:text-red-500"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Images */}
      <div>
        <label className="block text-sm font-medium text-luxury-gray mb-2 font-body">
          Images
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          className="block w-full text-sm font-body text-luxury-gray file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-medium file:bg-luxury-cream file:text-luxury-black hover:file:bg-gray-200"
        />
        <div className="flex flex-wrap gap-3 mt-3">
          {form.images.map((img, idx) => (
            <div key={idx} className="relative w-24 h-24">
              <Image
                src={img}
                alt={`Product ${idx + 1}`}
                fill
                className="object-cover border"
                sizes="96px"
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Flags */}
      <div className="flex flex-wrap gap-6">
        {[
          { name: "isFeatured", label: "Featured" },
          { name: "isTrending", label: "Trending" },
          { name: "isActive", label: "Active" },
        ].map(({ name, label }) => (
          <div key={name} className="flex items-center gap-2">
            <input
              type="checkbox"
              name={name}
              id={name}
              checked={form[name as keyof typeof form] as boolean}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label htmlFor={name} className="text-sm font-body text-luxury-gray">
              {label}
            </label>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <Button type="submit" loading={loading}>
          {isEditing ? "Update Product" : "Create Product"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
