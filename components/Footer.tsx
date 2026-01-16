import React from "react";

import type { SiteConfig } from "../types";
import { MagneticButton } from "./MagneticButton";

export const Footer = ({ config }: { config: SiteConfig }) => {
  return (
    <footer className="relative bg-[#18181b] pt-32 pb-12 overflow-hidden text-white">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-5xl font-bold mb-10 tracking-tight">
              {config.footer.ctaTitle}
            </h2>
            <MagneticButton className="px-10 py-5 bg-white text-black font-bold rounded-full text-lg hover:bg-slate-200 transition-colors">
              {config.footer.ctaButton}
            </MagneticButton>
          </div>
          <div className="flex flex-col justify-end text-right">
            <div className="text-gray-400 mb-2">{config.footer.contactLabel}</div>
            <a
              href={`mailto:${config.partner.contact}`}
              className="text-3xl font-mono text-[var(--brand-primary)] hover:underline decoration-1 underline-offset-8"
            >
              {config.partner.contact}
            </a>
          </div>
        </div>

        <div className="relative py-12 border-t border-white/10">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-5 pointer-events-none select-none">
            <span className="text-[12vw] font-black tracking-tighter text-white uppercase">
              {config.footer.bigText}
            </span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-16 text-sm text-gray-400">
            <div>{config.footer.copyright}</div>
            <div className="flex gap-8">
              {config.footer.links.map((link) => (
                <a key={link} href="#" className="hover:text-white transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
