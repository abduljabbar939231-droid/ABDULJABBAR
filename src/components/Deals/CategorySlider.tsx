import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { name: 'Mobiles', icon: '📱' },
  { name: 'Laptops', icon: '💻' },
  { name: 'Audio', icon: '🎧' },
  { name: 'Appliances', icon: '🏠' },
  { name: 'Fashion', icon: '👕' },
  { name: 'Beauty', icon: '💄' },
  { name: 'Home', icon: '🖼️' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Toys', icon: '🧸' },
  { name: 'Grocery', icon: '🛒' }
];

export const CategorySlider = () => {
  return (
    <div className="bg-white border-b sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-8 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <div key={cat.name} className="flex flex-col items-center gap-1 shrink-0 group cursor-pointer">
            <span className="text-xl group-hover:scale-110 transition-transform">{cat.icon}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter group-hover:text-amber-600 transition-colors">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
