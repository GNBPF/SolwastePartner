import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Factory, Maximize2 } from "lucide-react";

import type { ProductConfig } from "../types";

export const TiltCard: React.FC<{
  product: ProductConfig;
  onClick: () => void;
}> = ({ product, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[550px] w-full rounded-[32px] overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
      </div>

      <div
        style={{ transform: "translateZ(30px)" }}
        className="relative z-10 h-full flex flex-col justify-end p-8 text-white"
      >
        <div className="mb-auto pt-4">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
            <Factory size={20} />
          </div>
        </div>

        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="text-4xl font-bold mb-2">{product.name}</h3>
          <p className="text-[var(--brand-primary)] text-sm font-bold tracking-widest uppercase mb-4">
            {product.segment}
          </p>

          <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {product.description}
          </p>

          <div className="flex items-center gap-3 text-white font-semibold group/btn">
            <span className="group-hover/btn:underline decoration-[var(--brand-primary)] underline-offset-4 decoration-2">
              View Technical Specs
            </span>
            <div className="p-1 rounded-full bg-white/10 backdrop-blur-md">
              <Maximize2 size={14} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
