import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import type { SiteConfig } from "./types";
import { Features } from "./components/Features";
import { FlauntSection } from "./components/FlauntSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Products } from "./components/Products";

const App = () => {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("/config.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load config");
        return res.json();
      })
      .then((data: SiteConfig) => {
        setConfig(data);
        
        const root = document.documentElement;
        root.style.setProperty("--brand-primary", data.theme.primaryColor);
        root.style.setProperty("--brand-radius", data.theme.borderRadius);
        
        document.title = data.meta.title;
      })
      .catch((err) => console.error("Configuration Error:", err));
  }, []);

  if (!config) return null;

  return (
    <div className="min-h-screen bg-[#F0F2F5] selection:bg-[var(--brand-primary)] selection:text-white font-sans overflow-hidden">
      <Navbar config={config} />
      <Hero config={config} />
      <Features config={config} />
      <FlauntSection config={config} />
      <Products config={config} />
      <Footer config={config} />
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
