"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => setScrolled(v > 0.03));

  // Image cinematic zoom on scroll
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.5], [0.75, 0]);

  // Title
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, isMobile ? -60 : -30]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  // Subtitle + CTA fade
  const contentOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.2], [0, -40]);

  // Overlay intensity
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.7], [0.2, 1]);

  // Horizontal line expands on scroll
  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ["0%", "80%"]);

  // "Explore" text fades in mid-scroll
  const exploreOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const exploreY = useTransform(scrollYProgress, [0.2, 0.4], [30, 0]);

  return (
    <section ref={containerRef} className="relative h-[180vh] md:h-[200vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-luxury-black">
        {/* Full-screen menswear hero image */}
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=1920&q=80&auto=format"
            alt="Men's luxury fashion"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
        </motion.div>

        {/* Gradient overlay */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black"
        />

        {/* Vignette edges */}
        <div className="absolute inset-0 pointer-events-none" style={{
          boxShadow: "inset 0 0 150px 60px rgba(0,0,0,0.5)",
        }} />

        {/* Corner brackets */}
        <div className="absolute inset-0 pointer-events-none z-10 p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            <div className="absolute top-6 left-6 md:top-10 md:left-10 w-8 md:w-12 h-8 md:h-12 border-l border-t border-gold-500/25" />
            <div className="absolute top-6 right-6 md:top-10 md:right-10 w-8 md:w-12 h-8 md:h-12 border-r border-t border-gold-500/25" />
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 w-8 md:w-12 h-8 md:h-12 border-l border-b border-gold-500/25" />
            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-8 md:w-12 h-8 md:h-12 border-r border-b border-gold-500/25" />
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          {/* Tagline */}
          <motion.div style={{ opacity: contentOpacity, y: contentY }}>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="text-gold-500/80 font-body text-[10px] md:text-xs tracking-[0.35em] uppercase mb-6 md:mb-8"
            >
              Luxury in Every Thread
            </motion.p>
          </motion.div>

          {/* Brand Name */}
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            className="flex items-center justify-center"
          >
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white tracking-[0.2em] uppercase"
            >
              <span className="text-gold-500">R</span>ehvon
            </motion.h1>
          </motion.div>

          {/* Expanding line */}
          <motion.div
            style={{ width: lineWidth }}
            className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mt-4 md:mt-6 mb-5 md:mb-6"
          />

          {/* Subtitle */}
          <motion.div style={{ opacity: contentOpacity, y: contentY }}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-white/30 font-body text-xs md:text-sm max-w-xs md:max-w-md font-light leading-relaxed mb-8 md:mb-10"
            >
              Curated collections of premium fashion for those
              who demand nothing but the finest.
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            style={{ opacity: contentOpacity, y: contentY }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <Link
                href="/category/shirts"
                className="group relative block px-10 md:px-14 py-3.5 md:py-4 bg-white text-luxury-black font-body font-medium tracking-[0.2em] uppercase text-[10px] md:text-[11px] overflow-hidden text-center"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                  Shop Collection
                </span>
                <span className="absolute inset-0 bg-gold-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7 }}
            >
              <Link
                href="/category/blazers"
                className="block px-10 md:px-14 py-3.5 md:py-4 border border-white/15 text-white/50 font-body font-medium tracking-[0.2em] uppercase text-[10px] md:text-[11px] hover:border-gold-500/50 hover:text-gold-500 transition-all duration-700 text-center"
              >
                View Blazers
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* "Explore" text */}
        <motion.div
          style={{ opacity: exploreOpacity, y: exploreY }}
          className="absolute bottom-24 md:bottom-20 left-0 right-0 z-20 text-center"
        >
          <p className="text-white/15 font-display text-xs md:text-sm tracking-[0.5em] uppercase">
            Scroll to Explore
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled ? 0 : 0.6 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-5 h-8 md:w-6 md:h-9 rounded-full border border-white/20 flex justify-center pt-1.5 md:pt-2">
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [0.8, 0.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="w-0.5 h-0.5 md:w-1 md:h-1 rounded-full bg-gold-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
