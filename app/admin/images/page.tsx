"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Loader from "@/components/ui/Loader";

interface ProductImage {
  productId: string;
  productName: string;
  imageUrl: string;
  imageIndex: number;
}

export default function AdminImagesPage() {
  const [images, setImages] = useState<ProductImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchImages = async () => {
    try {
      const res = await fetch("/api/products?limit=100");
      const data = await res.json();
      const allImages: ProductImage[] = [];

      (data.products || []).forEach(
        (product: { _id: string; name: string; images: string[] }) => {
          product.images?.forEach((url: string, index: number) => {
            allImages.push({
              productId: product._id,
              productName: product.name,
              imageUrl: url,
              imageIndex: index,
            });
          });
        }
      );

      setImages(allImages);
    } catch (error) {
      console.error("Failed to fetch images:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleDeleteImage = async (img: ProductImage) => {
    if (
      !confirm(
        `Delete this image from "${img.productName}"? This cannot be undone.`
      )
    )
      return;

    const key = `${img.productId}-${img.imageIndex}`;
    setDeleting(key);

    try {
      const res = await fetch(
        `/api/products/${img.productId}/images/${img.imageIndex}`,
        { method: "DELETE" }
      );

      if (res.ok) {
        setImages((prev) =>
          prev.filter(
            (i) =>
              !(
                i.productId === img.productId &&
                i.imageIndex === img.imageIndex
              )
          )
        );
      }
    } catch (error) {
      console.error("Delete image failed:", error);
    } finally {
      setDeleting(null);
    }
  };

  if (loading) return <Loader className="py-20" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-luxury-black">
            Image Management
          </h1>
          <p className="font-body text-sm text-luxury-silver mt-1">
            {images.length} image{images.length !== 1 ? "s" : ""} across all
            products
          </p>
        </div>
      </div>

      {images.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-100 text-center py-12">
          <p className="font-body text-luxury-silver">
            No product images found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((img, idx) => {
            const key = `${img.productId}-${img.imageIndex}`;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-lg border border-gray-100 overflow-hidden"
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={img.imageUrl}
                    alt={img.productName}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => handleDeleteImage(img)}
                      disabled={deleting === key}
                      className="px-4 py-2 bg-red-600 text-white text-xs font-body font-medium tracking-wider uppercase hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      {deleting === key ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-body text-xs font-medium text-luxury-black truncate">
                    {img.productName}
                  </p>
                  <p className="font-body text-[10px] text-luxury-silver">
                    Image {img.imageIndex + 1}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
