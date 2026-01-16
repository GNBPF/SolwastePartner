import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { ProductConfig, SiteConfig } from "../types";
import { ProductModal } from "./ProductModal";
import { TiltCard } from "./TiltCard";

export const Products = ({ config }: { config: SiteConfig }) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductConfig | null>(null);

  return (
    <section id="products" className="py-40 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl font-bold mb-6 text-slate-900">
            {config.products.title}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl">
            {config.products.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {config.products.items.map((product) => (
            <TiltCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
