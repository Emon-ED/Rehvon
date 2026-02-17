"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function ParallaxBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "15%" : "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  // Text reveal - words appear one by one on mobile, scale on desktop
  const word1Opacity = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);
  const word1Y = useTransform(scrollYProgress, [0.15, 0.3], [isMobile ? 30 : 20, 0]);
  const word2Opacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const word2Y = useTransform(scrollYProgress, [0.2, 0.35], [isMobile ? 30 : 20, 0]);
  const word3Opacity = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  const word3Y = useTransform(scrollYProgress, [0.25, 0.4], [isMobile ? 30 : 20, 0]);

  const ctaOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.3, 0.5], [20, 0]);

  return (
    <section ref={ref} className="relative h-[60vh] md:h-[75vh] overflow-hidden">
      {/* Parallax Video Background with scale */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[10%] h-[120%]"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          {/* Fashion lifestyle / men walking in suits */}
          <source
            src="https://assets.mixkit.co/videos/33493/33493-720.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Side accent lines - visible on desktop */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute left-12 top-1/2 -translate-y-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute right-12 top-1/2 -translate-y-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
      </div>

      {/* Content - word-by-word reveal */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center">
          <motion.p
            style={{ opacity: word1Opacity }}
            className="text-gold-500/60 font-body text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4 md:mb-5"
          >
            New Arrivals
          </motion.p>

          <div className="text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-3 md:mb-5">
            <motion.span
              style={{ opacity: word1Opacity, y: word1Y }}
              className="inline-block text-white mr-2 md:mr-3"
            >
              Crafted
            </motion.span>
            <motion.span
              style={{ opacity: word2Opacity, y: word2Y }}
              className="inline-block text-white mr-2 md:mr-3"
            >
              for the
            </motion.span>
            <motion.span
              style={{ opacity: word3Opacity, y: word3Y }}
              className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600"
            >
              Bold
            </motion.span>
          </div>

          <motion.p
            style={{ opacity: word3Opacity }}
            className="font-body text-white/35 text-xs md:text-sm mb-6 md:mb-8 max-w-md mx-auto"
          >
            Every piece tells a story of craftsmanship, quality, and timeless style.
          </motion.p>

          <motion.div style={{ opacity: ctaOpacity, y: ctaY }}>
            <Link
              href="/category/blazers"
              className="inline-block px-10 md:px-12 py-3 md:py-4 bg-gold-500 text-white font-body text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold-600 transition-colors"
            >
              Explore Blazers
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
