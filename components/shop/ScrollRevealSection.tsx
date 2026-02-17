"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function ScrollReveal({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HorizontalScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-10%", "15%"]);

  return (
    <div ref={ref} className="overflow-hidden py-8 md:py-14 bg-luxury-black space-y-2 md:space-y-4">
      {/* First line moves left */}
      <motion.div style={{ x: x1 }} className="whitespace-nowrap">
        <span className="text-4xl md:text-[7rem] font-display font-bold text-white/[0.03] uppercase tracking-wider">
          {text}
        </span>
      </motion.div>
      {/* Second line moves right - creates depth */}
      <motion.div style={{ x: x2 }} className="whitespace-nowrap">
        <span className="text-3xl md:text-[5rem] font-display font-bold text-gold-500/[0.03] uppercase tracking-[0.3em]">
          {text}
        </span>
      </motion.div>
    </div>
  );
}

export function StaggerGrid({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: "easeOut" },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
