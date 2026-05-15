import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Star, Zap, Flame, Award, ArrowRight } from 'lucide-react';

export const HeroDeals = () => {
  const shopUrl = 'https://www.amazon.in/shop/its_imran_notty1';

  return (
    <section className="relative pt-32 pb-20 px-6 bg-[#f3f4f6] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-100 to-transparent opacity-50" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 border border-amber-200 rounded-full text-amber-800 text-[10px] font-extrabold uppercase tracking-widest mb-6">
              <Zap size={12} className="fill-amber-500 text-amber-500" /> Curated Amazon Hub
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-slate-900 tracking-tighter leading-[0.9] italic mb-8">
              PREMIUM <br/>
              <span className="text-amber-600">AMAZON</span> <br/>
              FINDS.
            </h1>
            <p className="text-xl text-slate-600 max-w-lg mb-10 font-medium">
              Handpicked technical gear, smart home essentials, and trending gadgets from the official Imran Deals Store. Curated for performance and value.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href={shopUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-900 text-white px-10 py-5 rounded-xl font-bold flex items-center gap-3 hover:translate-y-1 transition-all shadow-xl shadow-slate-900/20"
              >
                Visit Store <ShoppingBag size={20} />
              </a>
              <div className="flex items-center gap-6 px-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                  ))}
                </div>
                <div className="text-xs font-bold text-slate-500">
                  <span className="text-slate-900">10k+</span> Shoppers
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="space-y-6">
              <div className="amazon-card p-6 aspect-square flex flex-col justify-center items-center text-center space-y-4 border-2 border-amber-200 bg-amber-50/30">
                <Flame className="text-red-500" size={32} />
                <h3 className="font-bold text-slate-900">Daily Hot Deals</h3>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Refreshed 24/7</p>
              </div>
              <div className="amazon-card p-6 bg-white aspect-square flex flex-col justify-center items-center text-center space-y-4 shadow-xl">
                <Award className="text-blue-500" size={32} />
                <h3 className="font-bold text-slate-900">Top Rated</h3>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">4.5+ Star Verified</p>
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="amazon-card p-6 bg-white aspect-square flex flex-col justify-center items-center text-center space-y-4 shadow-xl">
                <Zap className="text-amber-500" size={32} />
                <h3 className="font-bold text-slate-900">Fast Shipping</h3>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Prime Eligible</p>
              </div>
              <div className="amazon-card p-6 bg-slate-900 aspect-square flex flex-col justify-center items-center text-center space-y-4 text-white">
                <div className="text-3xl font-black text-amber-500 tracking-tighter">70%</div>
                <h3 className="font-bold">Max Savings</h3>
                <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest">Select Nodes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
