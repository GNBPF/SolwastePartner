import React, { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const MagneticButton: React.FC<{
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}> = ({ children, className = "", onClick, variant = "primary" }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { mass: 0.1, stiffness: 150, damping: 15 });
  const ySpring = useSpring(y, { mass: 0.1, stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: xSpring, y: ySpring }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden group ${className}`}
    >
      <span
        className={`relative z-10 flex items-center justify-center gap-2 font-semibold tracking-wide ${
          variant === "primary" ? "text-white" : "text-slate-900"
        }`}
      >
        {children}
      </span>
      {variant === "primary" && (
        <div className="absolute inset-0 z-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg" />
      )}
    </motion.button>
  );
};
