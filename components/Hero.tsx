import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

import type { SiteConfig } from "../types";
import { AuroraBackground } from "./AuroraBackground";
import { MagneticButton } from "./MagneticButton";

export const Hero = ({ config }: { config: SiteConfig }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const ySpring = useSpring(y1, { stiffness: 120, damping: 20, mass: 0.3 });

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-24"
    >
      <AuroraBackground />

      <motion.div
        style={{ y: ySpring, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
      >
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-[0.9] text-slate-900 uppercase"
        >
          {config.hero.titleLine1}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--brand-primary)] to-emerald-600 opacity-90">
            {config.hero.titleLine2}
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed font-light"
        >
          {config.hero.description}
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <MagneticButton className="w-full md:w-auto px-12 py-5 bg-[var(--brand-primary)] text-white font-bold rounded-full text-lg shadow-xl shadow-[var(--brand-primary)]/20 hover:shadow-2xl hover:shadow-[var(--brand-primary)]/40 transition-shadow">
            {config.hero.primaryCta}
          </MagneticButton>
          <button className="w-full md:w-auto px-12 py-5 bg-white border border-slate-200 text-slate-900 rounded-full text-lg font-medium hover:bg-slate-50 transition-colors shadow-sm hover:shadow-md">
            {config.hero.secondaryCta}
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
