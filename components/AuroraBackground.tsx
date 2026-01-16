import React from "react";
import { motion } from "framer-motion";

export const AuroraBackground = () => {
  const primaryColor = "var(--brand-primary, #00E676)";
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-[0.4]" />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ backgroundColor: primaryColor, willChange: "transform, opacity" }}
        className="absolute -top-[50%] -left-[20%] w-[100vw] h-[100vw] rounded-full blur-[120px] opacity-30"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform, opacity" }}
        className="absolute top-[20%] -right-[20%] w-[80vw] h-[80vw] rounded-full bg-blue-300 blur-[150px] opacity-20"
      />
    </div>
  );
};
