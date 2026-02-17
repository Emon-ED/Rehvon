"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { IProduct } from "@/types";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";
import ProductGrid from "@/components/shop/ProductGrid";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<IProduct | null>(null);
  const [related, setRelated] = useState<IProduct[]>([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (!data.error) {
          setProduct(data);
          if (data.sizes?.length) setSelectedSize(data.sizes[0]);

          // Fetch related
          const catSlug =
            typeof data.category === "object" ? data.category.slug : "";
          if (catSlug) {
            const relRes = await fetch(
              `/api/products?category=${catSlug}&limit=4`
            );
            const relData = await relRes.json();
            setRelated(
              (relData.products || []).filter(
                (p: IProduct) => p._id !== data._id
              ).slice(0, 4)
            );
          }
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-luxury-black mb-2">
            Product Not Found
          </h2>
          <p className="font-body text-luxury-silver">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[3/4] bg-luxury-cream overflow-hidden mb-4">
              {product.images?.[selectedImage] ? (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-luxury-silver">
                  <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}

              {product.discountPrice && (
                <span className="absolute top-4 left-4 bg-red-600 text-white text-sm font-body font-medium px-3 py-1">
                  -{getDiscountPercent(product.price, product.discountPrice)}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-24 bg-luxury-cream overflow-hidden border-2 transition-colors ${
                      idx === selectedImage
                        ? "border-luxury-black"
                        : "border-transparent"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            {typeof product.category === "object" && (
              <p className="text-gold-500 font-body text-sm tracking-[0.2em] uppercase mb-2">
                {product.category.name}
              </p>
            )}

            <h1 className="text-2xl md:text-3xl font-display font-bold text-luxury-black mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              {product.discountPrice ? (
                <>
                  <span className="text-2xl font-body font-bold text-luxury-black">
                    {formatPrice(product.discountPrice)}
                  </span>
                  <span className="text-lg font-body text-luxury-silver line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-sm font-body text-red-600 font-medium">
                    {getDiscountPercent(product.price, product.discountPrice)}% OFF
                  </span>
                </>
              ) : (
                <span className="text-2xl font-body font-bold text-luxury-black">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="font-body text-luxury-gray leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mb-8">
                <h3 className="font-body font-semibold text-sm uppercase tracking-wider text-luxury-black mb-3">
                  Select Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-4 flex items-center justify-center text-sm font-body border-2 transition-colors ${
                        selectedSize === size
                          ? "bg-luxury-black text-white border-luxury-black"
                          : "border-gray-300 text-luxury-gray hover:border-luxury-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock */}
            <p className="font-body text-sm text-luxury-silver mb-6">
              {product.stock > 0 ? (
                <span className="text-green-600">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </p>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || !selectedSize}
                className="flex-1"
                size="lg"
              >
                {added ? "Added to Cart!" : "Add to Cart"}
              </Button>
              <button
                onClick={handleWishlist}
                className={`w-14 h-14 flex items-center justify-center border-2 transition-colors ${
                  inWishlist
                    ? "border-red-500 text-red-500"
                    : "border-gray-300 text-luxury-gray hover:border-luxury-black hover:text-luxury-black"
                }`}
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  fill={inWishlist ? "currentColor" : "none"}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="font-body font-semibold text-sm uppercase tracking-wider text-luxury-black mb-3">
                  Available Colors
                </h3>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="px-3 py-1 border border-gray-200 text-sm font-body text-luxury-gray"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-16 border-t border-gray-100">
            <div className="text-center mb-12">
              <p className="text-gold-500 font-body text-sm tracking-[0.2em] uppercase mb-2">
                You May Also Like
              </p>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-luxury-black">
                Related Products
              </h2>
            </div>
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </div>
  );
}
