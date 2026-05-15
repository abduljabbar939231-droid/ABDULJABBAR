import { Flame, Tag, ArrowRight, MessageSquare } from 'lucide-react';
import { DEALS } from '../constants';
import { DealsDetailedContent } from './DealsDetailedContent';

export const Deals = () => (
  <div className="pt-40 pb-32 bg-bg min-h-screen">
    <div className="max-w-7xl mx-auto px-6 text-text-primary">
      {/* Massive Detailed Content Section */}
      <section className="mb-48">
        <DealsDetailedContent />
      </section>

      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
          <Flame className="w-3 h-3 fill-accent" /> Active Yields
        </div>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-display uppercase italic leading-none">Flash Deals</h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto font-medium">Time-sensitive hardware discounts for the SolveDial ecosystem.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {DEALS.map((deal) => (
          <div key={deal.id} className="relative glass-card rounded-[3rem] p-12 overflow-hidden group hover:border-accent transition-all duration-500">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 bg-secondary/50 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-border group-hover:border-accent">
                  <Tag className="w-8 h-8 text-accent" />
                </div>
                <div className="bg-accent text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest animate-pulse">
                  {deal.expiry}
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display uppercase italic leading-none tracking-tight">{deal.title}</h2>
              <p className="text-text-secondary text-lg mb-10 font-medium leading-relaxed italic">{deal.description}</p>
              <a 
                href={deal.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="premium-btn text-center text-xs tracking-widest uppercase"
              >
                Claim Discount
              </a>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-highlight/5 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
          </div>
        ))}
      </div>

      <div className="mt-32 p-16 md:p-24 glass-card rounded-[3rem] text-center border-accent/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-20 h-20 bg-secondary border border-border rounded-2xl flex items-center justify-center mx-auto mb-8">
            <MessageSquare className="w-10 h-10 text-accent" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight font-display uppercase italic leading-none">Direct Feed</h2>
          <p className="text-xl text-text-secondary max-w-lg mx-auto font-medium mb-10">Join our insiders list to get technical hardware deals 24 business hours before global sync.</p>
          <div className="flex flex-col sm:flex-row max-w-xl mx-auto gap-4">
            <input 
              type="email" 
              placeholder="operator@domain.com" 
              className="flex-1 bg-primary/50 border border-border rounded-xl px-6 py-4 focus:outline-none focus:border-accent text-white font-medium transition-all" 
            />
            <button className="premium-btn px-12 py-4 text-xs tracking-widest">
              Join Registry
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
