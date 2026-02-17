"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/shop/Hero";
import CategoryCard from "@/components/shop/CategoryCard";
import VideoShowcase from "@/components/shop/VideoShowcase";
import ParallaxBanner from "@/components/shop/ParallaxBanner";
import {
  ScrollReveal,
  HorizontalScrollText,
  StaggerGrid,
  StaggerItem,
} from "@/components/shop/ScrollRevealSection";
import Loader from "@/components/ui/Loader";
import { IProduct, ICategory } from "@/types";
import Link from "next/link";

export default function HomePage() {
  const [featured, setFeatured] = useState<IProduct[]>([]);
  const [trending, setTrending] = useState<IProduct[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [featuredRes, trendingRes, catRes] = await Promise.all([
          fetch("/api/products?featured=true&limit=4"),
          fetch("/api/products?trending=true&limit=4"),
          fetch("/api/categories"),
        ]);

        const featuredData = await featuredRes.json();
        const trendingData = await trendingRes.json();
        const catData = await catRes.json();

        setFeatured(featuredData.products || []);
        setTrending(trendingData.products || []);
        setCategories(
          (catData || []).filter((c: ICategory) => c.isActive)
        );
      } catch (error) {
        console.error("Failed to fetch home data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <Hero />

      {/* Scrolling Brand Text */}
      <HorizontalScrollText text="REHVON — LUXURY IN EVERY THREAD — REHVON — LUXURY IN EVERY THREAD —" />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal className="text-center mb-12">
          <p className="text-gold-500 font-body text-xs tracking-[0.3em] uppercase mb-3">
            Curated Selection
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-luxury-black">
            Featured Collection
          </h2>
        </ScrollReveal>
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product) => (
            <StaggerItem key={product._id}>
              <Link href={`/product/${product.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream mb-3">
                  <img
                    src={product.images[0] || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=533&fit=crop"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {product.discountPrice && (
                    <span className="absolute top-3 left-3 px-2 py-1 bg-luxury-black text-white text-[10px] font-body font-medium tracking-wider uppercase">
                      Sale
                    </span>
                  )}
                </div>
                <h3 className="font-body text-sm font-medium text-luxury-black group-hover:text-gold-600 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  {product.discountPrice ? (
                    <>
                      <span className="font-body text-sm font-medium text-luxury-black">
                        &#8377;{product.discountPrice.toLocaleString()}
                      </span>
                      <span className="font-body text-xs text-luxury-silver line-through">
                        &#8377;{product.price.toLocaleString()}
                      </span>
                    </>
                  ) : (
                    <span className="font-body text-sm font-medium text-luxury-black">
                      &#8377;{product.price.toLocaleString()}
                    </span>
                  )}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
        {featured.length > 0 && (
          <ScrollReveal className="text-center mt-12">
            <Link
              href="/category/shirts"
              className="inline-block px-10 py-3.5 border-2 border-luxury-black text-luxury-black font-body text-xs font-medium tracking-[0.15em] uppercase hover:bg-luxury-black hover:text-white transition-all duration-500"
            >
              View All Products
            </Link>
          </ScrollReveal>
        )}
      </section>

      {/* Video Showcase */}
      <VideoShowcase />

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-luxury-cream py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-12">
              <p className="text-gold-500 font-body text-xs tracking-[0.3em] uppercase mb-3">
                Browse By
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-luxury-black">
                Shop Categories
              </h2>
            </ScrollReveal>
            <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category, index) => (
                <StaggerItem key={category._id}>
                  <CategoryCard category={category} index={index} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* Parallax Banner */}
      <ParallaxBanner />

      {/* Trending */}
      {trending.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <ScrollReveal className="text-center mb-12">
            <p className="text-gold-500 font-body text-xs tracking-[0.3em] uppercase mb-3">
              What&apos;s Hot
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-luxury-black">
              Trending Now
            </h2>
          </ScrollReveal>
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trending.map((product) => (
              <StaggerItem key={product._id}>
                <Link href={`/product/${product.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream mb-3">
                    <img
                      src={product.images[0] || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=533&fit=crop"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {product.isTrending && (
                      <span className="absolute top-3 left-3 px-2 py-1 bg-gold-500 text-white text-[10px] font-body font-medium tracking-wider uppercase">
                        Trending
                      </span>
                    )}
                  </div>
                  <h3 className="font-body text-sm font-medium text-luxury-black group-hover:text-gold-600 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {product.discountPrice ? (
                      <>
                        <span className="font-body text-sm font-medium text-luxury-black">
                          &#8377;{product.discountPrice.toLocaleString()}
                        </span>
                        <span className="font-body text-xs text-luxury-silver line-through">
                          &#8377;{product.price.toLocaleString()}
                        </span>
                      </>
                    ) : (
                      <span className="font-body text-sm font-medium text-luxury-black">
                        &#8377;{product.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* Brand Story Section */}
      <section className="bg-luxury-black py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <ScrollReveal className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold-500/30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                Premium Quality
              </h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                Every fabric is hand-selected from the world&apos;s finest mills for unmatched quality.
              </p>
            </ScrollReveal>

            <ScrollReveal className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold-500/30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                Expert Tailoring
              </h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                Precision cuts and expert stitching ensure the perfect fit for every body type.
              </p>
            </ScrollReveal>

            <ScrollReveal className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold-500/30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                Free Shipping
              </h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                Complimentary shipping on all orders. Your luxury, delivered to your doorstep.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
