import React from 'react';
import { motion } from 'motion/react';
import { products } from '../../data/products';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  category?: string;
  title?: string;
  limit?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ category, title, limit }) => {
  const filteredProducts = category 
    ? products.filter(p => p.category === category)
    : products;

  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <div className="space-y-8">
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
          <a href="#" className="text-xs font-bold text-blue-600 hover:underline">See more</a>
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {displayProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
