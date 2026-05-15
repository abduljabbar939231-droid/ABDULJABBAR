import { Scale } from 'lucide-react';
import { COMPARISONS } from '../constants';
import { ComparisonsDetailedContent } from './ComparisonsDetailedContent';

export const Comparisons = () => (
  <div className="pt-40 pb-32 bg-bg min-h-screen">
    <div className="max-w-7xl mx-auto px-6 text-text-primary">
      {/* Massive Detailed Content Section */}
      <section className="mb-48">
        <ComparisonsDetailedContent />
      </section>

      <div className="text-center mb-32">
        <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
          <Scale className="w-3 h-3 text-accent" /> Technical Duel
        </div>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-display uppercase italic">Comparison Lab</h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto font-medium">We put common solutions head-to-head to see which one actually yields the best ROI.</p>
      </div>

      <div className="space-y-40">
        {COMPARISONS.map((comp) => (
          <div key={comp.id} className="glass-card rounded-[3rem] overflow-hidden hover:border-accent transition-all duration-500 group">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 md:p-16">
                <h2 className="text-4xl font-bold text-white mb-8 font-display uppercase italic leading-none">{comp.title}</h2>
                <p className="text-xl text-text-secondary mb-12 font-medium italic leading-relaxed">{comp.description}</p>
                
                <div className="space-y-6">
                  {comp.features.map((feature, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-border group-hover:border-accent/20">
                      <span className="font-bold uppercase tracking-widest text-[10px] text-text-secondary italic">{feature}</span>
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                        <div className="w-3 h-3 bg-secondary rounded-full border border-border" />
                      </div>
                    </div>
                  ))}
                </div>
                <button className="premium-btn w-full mt-12 text-xs tracking-widest uppercase">Download Comparison Chart</button>
              </div>
              <div className="bg-primary/30 p-8 border-l border-border relative overflow-hidden">
                <img 
                  src={comp.image} 
                  alt={comp.title} 
                  className="w-full h-full object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-700" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
