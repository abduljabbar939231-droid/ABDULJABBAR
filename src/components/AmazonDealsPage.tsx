import React from 'react';
import { motion } from 'motion/react';
import { HeroDeals } from './Deals/HeroDeals';
import { ProductGrid } from './Deals/ProductGrid';
import { GsmArenaData } from './GsmArenaData';
import { CategorySlider } from './Deals/CategorySlider';
import { DealBanner } from './Deals/DealBanner';
import { ArrowRight, Tag, Zap, Shield, Sparkles, ShoppingBag } from 'lucide-react';

export const AmazonDealsPage = () => {
  const shopUrl = 'https://www.amazon.in/shop/its_imran_notty1';

  return (
    <div className="bg-[#eaeded] min-h-screen pb-32">
      <DealBanner />
      <CategorySlider />
      <HeroDeals />

      <main className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 space-y-8">
        {/* Quick Access Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Appliances for your home</h3>
            <div className="grid grid-cols-2 gap-4 flex-grow mb-6">
               <div className="group cursor-pointer">
                  <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-2">
                    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Refrigerators</p>
               </div>
               <div className="group cursor-pointer">
                  <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-2">
                    <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Air Coolers</p>
               </div>
               <div className="group cursor-pointer">
                  <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-2">
                    <img src="https://images.unsplash.com/photo-1556911220-e15224bbaf39?q=80&w=400&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Mixers</p>
               </div>
               <div className="group cursor-pointer">
                  <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-2">
                    <img src="https://images.unsplash.com/photo-1585338107521-729906d04261?q=80&w=400&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Stoves</p>
               </div>
            </div>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1 group">
              See more deals <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full bg-gradient-to-br from-white to-amber-50"
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Refrigerator Specials</h3>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">23% OFF</span>
            </div>
            <div className="aspect-video bg-white rounded-xl overflow-hidden mb-6 shadow-md border border-amber-100">
               <img src="https://images.unsplash.com/photo-1571175432291-0178386377e8?q=80&w=800&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="text-slate-600 font-medium mb-6">Digital Inverter technology with 207 liters capacity. Perfect for modern spaces.</p>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="amazon-btn w-full py-4 text-base mt-auto">
              Check Price
            </a>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 p-4">
              <Sparkles className="text-amber-400 animate-pulse" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 italic">iPhone <span className="text-blue-500">Air</span></h3>
            <p className="text-slate-400 text-sm font-bold mb-12 italic uppercase tracking-widest">Exciting Offers*</p>
            
            <div className="relative h-48 mb-12">
               <img 
                 src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=600&fit=crop" 
                 className="absolute bottom-0 right-0 w-3/4 h-full object-contain drop-shadow-2xl translate-x-4 group-hover:-translate-x-2 transition-transform duration-700" 
                 referrerPolicy="no-referrer" 
               />
               <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
               <div className="relative z-20 pt-8">
                  <p className="text-xl font-bold text-slate-800 leading-tight">The thinnest <br/>iPhone ever.</p>
               </div>
            </div>

            <p className="text-[8px] text-slate-300 mb-6">*T&C apply | Sponsored Node</p>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline">
              See detailed specs
            </a>
          </motion.div>
        </div>

        {/* Featured Row 1 */}
        <ProductGrid title="Deals handpicked for you" limit={6} />

        {/* GSMArena Data Integration */}
        <GsmArenaData />

        {/* Categories Banner */}
        <div className="bg-slate-900 rounded-2xl p-12 overflow-hidden relative border border-white/10">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-blue-500 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tighter mb-6 italic leading-none">
                SYNC WITH THE <br/>
                <span className="text-amber-500">BEST OFFERS.</span>
              </h2>
              <p className="text-slate-400 font-medium mb-10 max-w-md">
                Our automated diagnostic protocols scan for the highest rated products with deep discounts across Amazon's complete inventory nodes.
              </p>
              <div className="flex gap-8">
                <div className="text-center">
                   <div className="text-2xl font-bold text-white mb-1">500+</div>
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Handpicked</div>
                </div>
                <div className="text-center border-l border-white/10 pl-8">
                   <div className="text-2xl font-bold text-white mb-1">DAILY</div>
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol Sync</div>
                </div>
                <div className="text-center border-l border-white/10 pl-8">
                   <div className="text-2xl font-bold text-white mb-1">PRIME</div>
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Enabled Node</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center group cursor-pointer hover:bg-white/10 transition-all">
                <Tag className="text-amber-500 mx-auto mb-4" />
                <p className="text-xs font-bold text-white">Coupons Available</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center group cursor-pointer hover:bg-white/10 transition-all">
                <Zap className="text-blue-500 mx-auto mb-4" />
                <p className="text-xs font-bold text-white">Lightning Deals</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center group cursor-pointer hover:bg-white/10 transition-all">
                <Shield className="text-green-500 mx-auto mb-4" />
                <p className="text-xs font-bold text-white">Verified Specs</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center group cursor-pointer hover:bg-white/10 transition-all">
                <ShoppingBag className="text-purple-500 mx-auto mb-4" />
                <p className="text-xs font-bold text-white">Registry Curated</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category: Appliances Section (as per image) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Appliances for the Summer</h2>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline">Explore all deals</a>
          </div>
          <ProductGrid category="Appliances" />
        </div>

        {/* Category: Mixers */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Technical Culinary Mixers</h2>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline">View Node</a>
          </div>
          <ProductGrid category="Mixers" />
        </div>

        {/* Category: Stoves */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">High-Efficiency Stoves</h2>
            <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline">Registry Sync</a>
          </div>
          <ProductGrid category="Stoves" />
        </div>

        {/* Affiliate Disclosure */}
        <section className="bg-white rounded-xl p-10 border border-slate-200">
          <div className="flex gap-4 items-start">
             <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                <Shield className="text-slate-400" />
             </div>
             <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-800">Affiliate Protocol Disclosure</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
                  As an official Amazon Associate, the SolveDial Registry earns from qualifying purchases. This protocol infrastructure involves commissions from links placed on this storefront which support our diagnostic operations, at no additional cost to your node. All recommendations are based on internal technical standards and diagnostic performance data.
                </p>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
};
