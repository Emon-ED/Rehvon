"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ICategory } from "@/types";

interface CategoryCardProps {
  category: ICategory;
  index?: number;
}

export default function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <Link href={`/category/${category.slug}`} className="group block relative">
        <div className="relative aspect-[4/5] overflow-hidden bg-luxury-cream">
          {category.image ? (
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-luxury-charcoal to-luxury-black" />
          )}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h3 className="text-xl md:text-2xl font-display font-bold tracking-wider uppercase">
              {category.name}
            </h3>
            <span className="mt-2 text-sm font-body tracking-wider text-white/80 group-hover:text-gold-500 transition-colors">
              Explore Collection
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
