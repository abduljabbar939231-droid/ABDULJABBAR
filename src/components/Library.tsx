import { motion } from 'motion/react';
import { ShoppingBag, Star, ArrowRight, CheckCircle2, ChevronRight, Search, Filter, BookOpen, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOKS } from '../constants';
import LibraryGrid from './LibraryGrid';
import { LibraryDetailedContent } from './LibraryDetailedContent';

export const Library = () => {
  return (
    <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
      {/* 1. Header Expansion / Detailed Content */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <LibraryDetailedContent />
        </div>
      </section>

      {/* Asset Grid */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display italic tracking-tight underline underline-offset-8 decoration-accent/30">Available Frameworks</h2>
              <p className="text-xl text-text-secondary font-medium italic">High-fidelity assets for entrepreneurs and technical authors.</p>
            </div>
            <button className="flex items-center gap-2 px-8 py-4 bg-secondary border border-border rounded-2xl font-bold text-xs uppercase tracking-widest text-white hover:border-accent transition-all">
              <Filter className="w-5 h-5 text-accent" /> Filter Registry
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BOOKS.map((book) => (
              <motion.div 
                key={book.id}
                whileHover={{ y: -12 }}
                className="group glass-card rounded-3xl overflow-hidden hover:border-accent transition-all duration-500 shadow-2xl hover:shadow-accent/5"
              >
                <Link to={`/book/${book.id}`} className="block">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img 
                      src={book.image} 
                      alt={book.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-bg/20" />
                    <div className="absolute top-6 right-6">
                      <span className="bg-accent/90 backdrop-blur-md px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-xl">
                        {book.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="flex items-center gap-2 mb-6">
                      <Shield className="w-4 h-4 text-accent" />
                      <span className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.3em]">Verified Node Protocol</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-6 font-display group-hover:text-accent transition-colors leading-[1.1] italic">
                      {book.title}
                    </h3>
                    <p className="text-text-secondary text-base leading-relaxed mb-10 line-clamp-3 font-medium italic">
                      {book.description}
                    </p>
                    <div className="flex items-center justify-between pt-10 border-t border-border/50">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">Access Fee</span>
                        <span className="text-3xl font-bold text-white font-display">{book.price}</span>
                      </div>
                      <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white group-hover:bg-highlight transition-all shadow-xl">
                        <ArrowRight className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Assets Catalog */}
      <LibraryGrid />

      {/* Strategy Section Expansion */}
      <section className="px-6 py-40 bg-card border-y border-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <h2 className="text-4xl md:text-6xl font-bold font-display text-white leading-tight italic">Knowledge Deployment <br/> <span className="text-gradient">Infrastructure</span></h2>
              <div className="space-y-8 text-text-secondary text-xl font-medium italic leading-relaxed">
                <p>
                  Navigating the digital asset space requires a fundamental shift in perception. Amateurs view content as individual creative acts; Professionals view content as <strong>reproducible infrastructure</strong>. Our library is built on this professional ethos, deconstructing viral mechanics into actionable raw data. 
                </p>
                <p>
                  Take our <strong>Viral Reels Mega Bundle</strong>—it's a strategic deployment kit. With 250,000+ clips, you can conduct algorithmic A/B testing at a scale impossible for a human creator. By removing the bottleneck of "What do I film today?", you free up cognitive load for high-value monetization strategy.
                </p>
                <div className="flex gap-6 pt-8">
                  <div className="flex-1 p-8 glass-card bg-bg/50 rounded-2xl">
                    <div className="text-3xl font-bold text-white mb-2 font-display italic">90%</div>
                    <div className="text-[10px] font-bold text-accent uppercase tracking-widest">Time Reduction</div>
                  </div>
                  <div className="flex-1 p-8 glass-card bg-bg/50 rounded-2xl">
                    <div className="text-3xl font-bold text-white mb-2 font-display italic">400%</div>
                    <div className="text-[10px] font-bold text-accent uppercase tracking-widest">Reach Scaling</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="glass-card p-2 rounded-[3rem] overflow-hidden rotate-2 group-hover:rotate-0 transition-transform duration-700">
                <img src="https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=1200" alt="Strategy Graph" className="w-full rounded-[2.8rem]" />
              </div>
              <div className="absolute inset-0 bg-accent/20 blur-[120px] -z-10 rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
