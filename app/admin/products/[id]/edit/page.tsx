"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { IProduct } from "@/types";
import ProductForm from "@/components/admin/ProductForm";
import Loader from "@/components/ui/Loader";

export default function EditProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();
        if (!data.error) setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [params.id]);

  if (loading) return <Loader className="py-20" />;
  if (!product) return <p className="font-body text-luxury-silver">Product not found.</p>;

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-luxury-black mb-6">
        Edit Product
      </h1>
      <ProductForm product={product} />
    </div>
  );
}
