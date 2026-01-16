import React from "react";
import { motion } from "framer-motion";

import type { SiteConfig } from "../types";
import { CountUp } from "./CountUp";

export const FlauntSection = ({ config }: { config: SiteConfig }) => {
  return (
    <section className="relative min-h-screen py-24 md:py-28 bg-[#F0F2F5] overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/50 -skew-x-12 transform translate-x-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-block p-2 px-4 rounded bg-[var(--brand-primary)]/10 border-l-4 border-[var(--brand-primary)]">
              <span className="text-[var(--brand-primary)] font-mono font-bold uppercase tracking-widest">
                {config.flaunt.tag}
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] text-slate-900">
              {config.flaunt.headline}
            </h2>

            <div className="space-y-6">
              <p className="text-lg md:text-xl text-slate-600 border-l-2 border-slate-200 pl-6 py-1">
                {config.flaunt.content}
              </p>

              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-soft border border-slate-100">
                <p className="text-slate-800 italic font-medium text-lg md:text-xl leading-relaxed">
                  "{config.flaunt.pride_statement}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
              {config.flaunt.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-6xl font-mono font-bold text-slate-900 mb-2">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="inline-flex rounded-[var(--brand-radius)] overflow-hidden border border-white shadow-2xl bg-white/80 backdrop-blur-md">
              <img
                src="/compogen.png"
                alt="CompoGen machine"
                className="w-[80vw] max-w-[520px] h-auto object-contain"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
