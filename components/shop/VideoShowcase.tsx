"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView, useMotionTemplate } from "framer-motion";
import Link from "next/link";

export default function VideoShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: "-80px" });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Video reveal: starts as a narrow strip and expands to full width
  const clipInset = useTransform(scrollYProgress, [0.05, 0.35], [isMobile ? 20 : 30, 0]);
  const clipPath = useMotionTemplate`inset(0% ${clipInset}% 0% ${clipInset}%)`;
  const videoY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  // Text slides from right on desktop, from bottom on mobile
  const textX = useTransform(scrollYProgress, [0.15, 0.45], [isMobile ? 0 : 80, 0]);
  const textY = useTransform(scrollYProgress, [0.15, 0.45], [isMobile ? 50 : 0, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.4], [0, 1]);

  // Decorative line grows
  const lineHeight = useTransform(scrollYProgress, [0.2, 0.5], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-luxury-black">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] md:min-h-[85vh]">
        {/* Video Side - cinematic curtain reveal */}
        <div className="relative h-[45vh] md:h-[50vh] lg:h-auto overflow-hidden">
          <motion.div
            style={{
              y: videoY,
              clipPath,
            }}
            className="absolute inset-0 -top-[10%] h-[120%]"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              {/* Fashion tailoring / fabric closeup */}
              <source
                src="https://assets.mixkit.co/videos/45527/45527-720.mp4"
                type="video/mp4"
              />
            </video>
          </motion.div>

          {/* Gradient fade into text side */}
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-luxury-black/80 pointer-events-none" />
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />

          {/* "Watch" label on video */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-10"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-white/40 font-body text-[10px] tracking-[0.3em] uppercase">
                Craftsmanship
              </span>
            </div>
          </motion.div>
        </div>

        {/* Text Side */}
        <motion.div
          ref={textRef}
          style={{ opacity: textOpacity, x: textX, y: textY }}
          className="flex items-center px-6 md:px-12 lg:px-16 py-12 md:py-16 lg:py-0 relative"
        >
          {/* Decorative vertical line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 top-[10%] w-px bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent hidden lg:block"
          />

          <div className="max-w-lg">
            <motion.span
              initial={{ width: 0 }}
              animate={isInView ? { width: 40 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="block h-px bg-gold-500 mb-6"
            />

            <p className="text-gold-500/70 font-body text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3 md:mb-4">
              The Art of Dressing
            </p>

            <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.1] mb-4 md:mb-6">
              Where Style
              <br />
              Meets{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                Substance
              </span>
            </h2>

            <p className="font-body text-white/35 text-xs md:text-sm leading-relaxed mb-6 md:mb-8">
              Every piece in our collection is a testament to meticulous craftsmanship.
              From the finest fabrics to the precision of every stitch, Rehvon embodies
              the essence of modern luxury.
            </p>

            <Link
              href="/category/shirts"
              className="group inline-flex items-center gap-3 text-gold-500/70 font-body text-[10px] md:text-xs tracking-[0.2em] uppercase hover:text-gold-500 transition-all duration-500"
            >
              <span>Discover More</span>
              <motion.span
                className="inline-block"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
