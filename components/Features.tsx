import React from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, Factory, ShieldCheck, Zap } from "lucide-react";

import type { SiteConfig } from "../types";

const IconMap: Record<string, React.FC<any>> = {
  ShieldCheck,
  Zap,
  Cpu,
  Factory,
  Activity,
};

export const Features = ({ config }: { config: SiteConfig }) => {
  return (
    <section className="py-40 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {config.features.map((f, i) => {
            const Icon = IconMap[f.icon] || ShieldCheck;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group p-10 rounded-[var(--brand-radius)] bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100"
              >
                <div className="mb-8 p-4 rounded-2xl bg-white shadow-sm inline-block text-[var(--brand-primary)]">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  {f.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-lg">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
