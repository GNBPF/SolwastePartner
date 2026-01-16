import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import type { SiteConfig } from "../types";
import { MagneticButton } from "./MagneticButton";

export const Navbar = ({ config }: { config: SiteConfig }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4" : "py-8"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 rounded-[var(--brand-radius)] transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg"
            : ""
        }`}
      >
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold tracking-tighter uppercase text-slate-900">
              {config.partner.name}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {config.navigation.links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-600 hover:text-[var(--brand-primary)] transition-colors"
              >
                {item}
              </a>
            ))}
            <MagneticButton className="px-6 py-2 bg-[var(--brand-primary)] text-white rounded-full text-sm font-bold shadow-lg shadow-[var(--brand-primary)]/30">
              {config.navigation.portalButton}
            </MagneticButton>
          </div>

          <button
            className="md:hidden text-slate-900"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};
