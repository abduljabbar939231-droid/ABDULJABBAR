import { motion } from 'motion/react';
import { ArrowRight, Cpu, Globe, Infinity } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-44 pb-32 px-6 overflow-hidden">
      <div className="absolute inset-0 technical-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mono-label text-brand-accent mb-6"
            >
              System Status: Operative // v2.4.0
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl md:text-8xl lg:text-9xl serif-heading accent-glow leading-[0.9] mb-8"
            >
              High-Fidelity <br />
              Knowledge Assets.
            </motion.h1>
          </div>

          <div className="lg:text-right">
            <p className="mono-label opacity-40 mb-1">Curated by</p>
            <p className="serif-heading text-3xl accent-glow">Imran</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <p className="text-white/50 leading-relaxed text-lg max-w-sm">
              Navigate complexity with structural diagnostic protocols. 
              The premier master library for the modern digital entrepreneur.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-white text-black text-xs font-bold font-mono tracking-widest uppercase hover:bg-brand-accent transition-colors">
                Initialize Search
              </button>
              <button className="px-8 py-3 border border-white/10 hover:bg-white/5 text-xs font-bold font-mono tracking-widest uppercase transition-colors">
                Archive
              </button>
            </div>
          </motion.div>

          <div className="hidden lg:flex flex-col gap-6 text-[9px] font-mono text-white/30 uppercase tracking-[0.4em]">
             <div className="flex items-center gap-4 border-l border-brand-accent/30 pl-4">
              <span>Encryption: AES-256</span>
            </div>
            <div className="flex items-center gap-4 border-l border-brand-accent/30 pl-4">
              <span>Latency: 14ms Global</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
