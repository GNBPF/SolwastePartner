import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";

import type { ProductConfig } from "../types";

export const ProductModal = ({
  product,
  onClose,
}: {
  product: ProductConfig | null;
  onClose: () => void;
}) => {
  if (!product) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative z-10 w-full max-w-5xl bg-white/90 backdrop-blur-2xl rounded-[32px] overflow-hidden shadow-2xl border border-white/50 flex flex-col md:flex-row max-h-[90vh]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
        >
          <X size={24} className="text-slate-900" />
        </button>

        <div className="w-full md:w-2/5 relative h-64 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r" />
          <div className="absolute bottom-6 left-6 text-white md:hidden">
            <h2 className="text-3xl font-bold">{product.name}</h2>
            <p className="text-[var(--brand-primary)] font-bold uppercase text-sm">
              {product.segment}
            </p>
          </div>
        </div>

        <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto">
          <div className="hidden md:block mb-8">
            <h2 className="text-5xl font-bold text-slate-900 mb-2">
              {product.name}
            </h2>
            <p className="text-[var(--brand-primary)] font-bold uppercase tracking-wider text-sm">
              {product.segment}
            </p>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="bg-white/50 rounded-2xl p-1 border border-white/50 shadow-inner mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              {Object.entries(product.specs).map(([key, value], index) => (
                <div
                  key={key}
                  className={`flex items-center justify-between p-4 ${
                    index !== Object.keys(product.specs).length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <span className="text-slate-500 font-medium text-sm">{key}</span>
                  <span className="text-slate-900 font-bold text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-colors flex items-center justify-center gap-2 group">
            <span>Request Installation Quote</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
