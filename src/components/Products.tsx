import { motion } from 'motion/react';
import { CreditCard, CheckCircle2, ExternalLink, ArrowRight } from 'lucide-react';
import { DIGITAL_PRODUCTS, AFFILIATE_PRODUCTS } from '../constants';

import { ProductsDetailedContent } from './ProductsDetailedContent';

export const Products = () => (
  <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
    <div className="max-w-7xl mx-auto px-6">
      {/* Massive Detailed Content Section */}
      <section className="mb-40">
        <ProductsDetailedContent />
      </section>

      <div className="max-w-3xl mb-20">
        <div className="mb-6 h-1.5 w-24 bg-accent rounded-full" />
        <h2 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-display italic">
          Digital <span className="text-gradient underline underline-offset-[16px] decoration-accent/30 decoration-8">Protocols</span>.
        </h2>
        <p className="text-xl md:text-2xl text-text-secondary leading-relaxed font-medium max-w-2xl italic">
          Deconstructed asset bundles. High-fidelity frameworks for the modern technical author.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-48">
        {DIGITAL_PRODUCTS.map((product) => (
          <div key={product.id} className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col p-10 group transition-all duration-500 hover:border-accent shadow-3xl bg-secondary/20">
            <div className="flex justify-between items-start mb-10">
              <div className="bg-secondary p-5 rounded-2xl group-hover:bg-accent group-hover:text-white transition-all text-accent">
                <CreditCard className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold text-white font-display italic">{product.price}</div>
            </div>
            <h3 className="text-3xl font-bold text-white mb-6 leading-tight tracking-tight font-display italic group-hover:text-accent transition-colors">{product.name}</h3>
            <p className="text-text-secondary mb-10 text-base leading-relaxed font-medium italic">{product.description}</p>
            <div className="mt-auto space-y-5 border-t border-border/50 pt-10 mb-10">
              {product.benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 text-xs text-white/80 font-bold uppercase tracking-[0.2em] items-center italic">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  {benefit}
                </div>
              ))}
            </div>
            <a 
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-btn text-center text-xs tracking-[0.3em] py-6 rounded-2xl shadow-xl hover:shadow-accent/20"
            >
              Initialize Node
            </a>
          </div>
        ))}
      </div>

      {/* Affiliate / Hardware Recommendations */}
      <div className="mt-60 border-t border-border pt-40">
        <div className="max-w-3xl mb-24">
          <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
            Structural Hardware Stack
          </div>
          <h2 className="text-6xl font-bold text-white mb-10 tracking-tighter font-display italic underline underline-offset-8 decoration-accent/20">Optimized <br/> Diagnostic Gear</h2>
          <p className="text-2xl text-text-secondary font-medium leading-relaxed italic">
            The exact physical tools required to execute our diagnostic workflows with surgical precision. Each item is verified for operational excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {AFFILIATE_PRODUCTS.map((aff) => (
            <div key={aff.id} className="glass-card rounded-[3rem] p-10 flex flex-col md:flex-row gap-12 items-center group transition-all duration-700 hover:border-accent hover:bg-secondary/30">
              <div className="w-full md:w-[45%] h-full min-h-[350px] rounded-[2rem] overflow-hidden relative">
                <img 
                  src={aff.image} 
                  alt={aff.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-bg/10" />
              </div>
              <div className="md:w-[55%]">
                <div className="inline-flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-6">
                  <ExternalLink className="w-4 h-4" /> Verified Asset Node
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 leading-tight font-display italic">{aff.name}</h3>
                <p className="text-text-secondary mb-10 text-base leading-relaxed font-medium italic">{aff.description}</p>
                <a 
                  href={aff.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 text-white font-bold uppercase tracking-[0.3em] text-xs hover:text-accent transition-all group/link"
                >
                  Acquire Asset <ArrowRight className="w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
