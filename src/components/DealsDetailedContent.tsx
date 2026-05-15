import React from 'react';
import { Tag, Zap, Shield, TrendingUp, Cpu, Flame, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const DealsDetailedContent: React.FC = () => {
  return (
    <div className="space-y-44 text-text-secondary leading-relaxed text-xl font-medium italic">
      <section className="space-y-16">
        <h2 className="text-5xl md:text-[7rem] font-bold font-display text-white italic tracking-tighter leading-none mb-16 px-6">
            The Economics of <br/><span className="text-gradient">Operational Arbitrage</span>
        </h2>
        <div className="prose prose-invert prose-2xl max-w-none space-y-16 px-6">
          <p>
            A "Deal" is not just a discount. In the SolveDial ecosystem, it is an opportunity for <strong>Operational Arbitrage</strong>. It's the ability to acquire high-fidelity assets at a "Fidelity-to-Cost" ratio that is mathematically skewed in your favor. 
          </p>
          <p>
            This documentation explains how we source our "Flash Deals," the criteria for a product to enter our active yield feed, and how to utilize these discounts to build your sovereign infrastructure for a fraction of the standard retail cost.
          </p>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">The DEAL Vetting Protocol</h3>
            <p>
              We don't just post every sale we find. Our automated crawlers monitor thousands of hardware nodes, but only 1% of those signals make it to our final feed. A SolveDial Deal must pass through three primary filters.
            </p>
            <div className="grid md:grid-cols-2 gap-12 mt-16">
              {[
                { title: "Price/Fidelity Alpha", desc: "The discount must represent at least a 20% 'Alpha' over the rolling 90-day price average. We avoid 'Fake Sales' that manufacturers inflate just to discount." },
                { title: "Structural Relevance", desc: "Does the item solve a primary diagnostic problem? We don't promote 'Cooling Pads' for laptops that don't have thermal issues. We promote tools with direct utility." },
                { title: "Stock Integrity", desc: "We only promote deals from reputable nodes with verified shipping and warranty protocols. No gray-market assets without long-term support." },
                { title: "Latency-to-Value Sync", desc: "Does the discount justify the time it takes to set up the new asset? We prioritize deals that provide high ROI with low setup friction." }
              ].map((node, i) => (
                <div key={i} className="p-10 glass-card rounded-[2rem] border-white/5 space-y-4">
                  <div className="text-accent font-bold uppercase tracking-widest text-xs">Deal Node 0{i + 1}</div>
                  <h4 className="text-2xl font-bold text-white font-display italic">{node.title}</h4>
                  <p className="text-lg text-text-secondary leading-relaxed">{node.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">Building a "Zero-Cost" Library</h3>
            <p>
              By strategically timing your asset acquisitions around our "Yield Cycles," you can build a professional studio or diagnostic lab at <strong>Zero-Cost Arbitrage</strong>. Many of the tools we recommend have high resale value. By buying them at a 30-40% discount during a flash deal, you can use them for 12 months and resell them for close to your original investment.
            </p>
            <p>
              This is the "Circulatory Asset Model." It allows you to constantly iterate your hardware stack without sinking capital into depreciating nodes. We provide the historical data to help you identify which products hold their value most effectively.
            </p>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">The Anti-Impulse Mandate</h3>
            <p>
              Most deals are designed to trigger <strong>Impulse Logic</strong>—fearing that you'll miss out. SolveDial Deals are accompanied by technical analysis. If we post a deal on a graphics card, we explain exactly which rendering tasks it will accelerate. If we don't think you need it, we tell you.
            </p>
            <p>
              This "Anti-Consumerist" approach ensures that even when you spend money, you are making a <strong>Structural Investment</strong>. We value your capital as a tool for your sovereignty. Use it wisely.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card p-20 rounded-[5rem] border border-border shadow-3xl text-center space-y-16 relative overflow-hidden group">
        <div className="relative z-10 space-y-12">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white tracking-tighter leading-[0.8] italic">
            Sync with the <br/><span className="text-gradient">Active Feed</span>
          </h2>
          <p className="text-2xl leading-relaxed max-w-4xl mx-auto font-medium">
            Deals move fast. Our technical feed is updated every 6 hours to ensure zero-latency access to hardware discounts.
          </p>
          <div className="pt-12">
            <p className="text-xl italic text-text-secondary mb-12">
              Join the Registry to receive priority alerts via our encrypted transmission channel.
            </p>
            <button className="premium-btn py-6 px-16 text-2xl">Initialize Feed Sync</button>
          </div>
        </div>
        <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full translate-y-1/2 group-hover:bg-accent/10 transition-colors" />
      </section>
    </div>
  );
};
