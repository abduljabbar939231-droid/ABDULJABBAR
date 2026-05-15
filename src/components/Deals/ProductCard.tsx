import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { Product } from '../../data/products';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="amazon-card p-4 flex flex-col h-full border border-slate-100">
      <div className="relative aspect-square mb-4 overflow-hidden rounded-md group">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            <span className="deal-badge">{product.discount}</span>
            {product.tag && (
              <span className="bg-white text-red-600 text-[9px] font-bold px-2 py-0.5 rounded-sm border border-red-100 shadow-sm">
                {product.tag}
              </span>
            )}
          </div>
        )}
      </div>
      
      <div className="space-y-2 flex-grow">
        <h3 className="text-sm font-bold text-slate-800 line-clamp-2 leading-tight h-10 group-hover:text-amber-600 transition-colors">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={12} 
                className={`${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
              />
            ))}
          </div>
          <span className="text-[10px] text-slate-500 font-medium">({product.rating})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-slate-900">{product.price}</span>
          <span className="text-xs text-slate-400 line-through">{product.oldPrice}</span>
        </div>

        {product.description && (
          <p className="text-[11px] text-slate-500 italic line-clamp-2 leading-relaxed h-8">
            {product.description}
          </p>
        )}

        {product.specs && (
          <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 italic">
              <span className="font-bold text-slate-700 uppercase tracking-tighter">Diagnostic Specs</span>
            </div>
            {product.specs.display && (
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">Display:</span>
                <span className="text-slate-600 font-medium truncate ml-2">{product.specs.display}</span>
              </div>
            )}
            {product.specs.processor && (
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">Chip:</span>
                <span className="text-slate-600 font-medium truncate ml-2">{product.specs.processor}</span>
              </div>
            )}
            {product.specs.camera && (
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">Optics:</span>
                <span className="text-slate-600 font-medium truncate ml-2">{product.specs.camera}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <a 
        href={product.affiliateUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="amazon-btn mt-4 flex items-center justify-center gap-2 group/btn"
      >
        View on Amazon
        <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
      </a>
    </div>
  );
};
