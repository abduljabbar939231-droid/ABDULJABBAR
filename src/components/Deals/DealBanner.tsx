import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export const DealBanner = () => {
  const shopUrl = 'https://www.amazon.in/shop/its_imran_notty1';

  return (
    <div className="bg-amber-100 p-2 text-center relative overflow-hidden">
      <motion.div 
        animate={{ x: [0, -100, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="flex items-center justify-center gap-4 whitespace-nowrap"
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
             <span className="text-[10px] font-black text-amber-800 uppercase tracking-widest">
                Flash Protocol Active: Save up to 70% on select nodes
             </span>
             <ShoppingBag size={10} className="text-amber-800" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
