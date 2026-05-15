import { Award, Filter, ArrowRight } from 'lucide-react';
import { BEST_PICKS } from '../constants';
import { BestPicksDetailedContent } from './BestPicksDetailedContent';

export const BestPicks = () => (
  <div className="pt-40 pb-32 bg-bg min-h-screen">
    <div className="max-w-7xl mx-auto px-6">
      {/* Massive Detailed Content Section */}
      <section className="mb-48">
        <BestPicksDetailedContent />
      </section>

      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
          <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
            <Award className="w-3 h-3" /> Industry Benchmark
          </div>
          <h1 className="text-6xl font-bold text-white tracking-tight font-display uppercase italic leading-none">The Best Picks</h1>
        </div>
        <div className="flex gap-4">
          <button className="p-4 glass-card rounded-xl hover:border-accent transition-colors"><Filter className="w-5 h-5 text-white" /></button>
          <button className="px-8 py-4 bg-secondary border border-border text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:border-accent transition-all">Archive Sync</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BEST_PICKS.map((pick) => (
          <div key={pick.id} className="glass-card rounded-3xl p-8 hover:border-accent transition-all duration-500 group">
            <div className="aspect-[4/5] bg-secondary rounded-2xl mb-8 overflow-hidden relative border border-border">
              <img 
                src={pick.image} 
                alt={pick.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent flex items-end p-8">
                <span className="text-white font-bold uppercase tracking-[0.4em] text-[10px]">Prime Protocol</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-display uppercase italic leading-tight group-hover:text-accent transition-colors">{pick.title}</h3>
            <p className="text-text-secondary font-medium italic mb-8 leading-relaxed line-clamp-3">{pick.description}</p>
            <a 
              href="https://www.amazon.in/shop/its_imran_notty1?&linkCode=ll2&tag=irfan0f4-21&linkId=1PDx4Vtw4YF6XfduRwwS6nKZ6sPAC9nCeR&ref_=as_li_ss_tl"
              target="_blank"
              rel="noopener noreferrer"
              className="premium-btn w-full text-center text-xs tracking-widest uppercase"
            >
              Acquire Protocol
            </a>
          </div>
        ))}
      </div>
    </div>
  </div>
);
