import React from 'react';
import { Star, Shield, Zap, Layout, Search, ArrowRight, MessageSquare, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export const ReviewsDetailedContent: React.FC = () => {
  return (
    <div className="space-y-44 text-text-secondary leading-relaxed text-xl font-medium italic">
      <section className="space-y-16">
        <h2 className="text-5xl md:text-[7rem] font-bold font-display text-white italic tracking-tighter leading-none mb-16">
            The Science of <br/><span className="text-gradient">Critical Appraisal</span>
        </h2>
        <div className="prose prose-invert prose-2xl max-w-none space-y-16">
          <p>
            At SolveDial, a "Review" is not a simple summary of features. It is a <strong>Technical post-mortem</strong>. Most review content on the web is "Optimized for Affiliate Payouts," leading to biased praise and hidden flaws. We operate on the "Adversarial Integrity" model—our goal is to find the breaking point of every product we test.
          </p>
          <p>
            This content deconstructs our appraisal methodology, from initial unboxing to 30-day structural stress testing. By understanding our review nodes, you can develop your own critical eye for product selection.
          </p>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">The Five Nodes of Appraisals</h3>
            <p>
              Before a technical evaluation is published, it must be validated across five critical nodes. This ensures that our "Intelligence Reviews" are consistent, reproducible, and deeply technical.
            </p>
            <div className="grid md:grid-cols-2 gap-12 mt-16">
              {[
                { title: "Physical Integrity Node", desc: "We deconstruct the hardware. We look at screw quality, PCB layout, and material density. If it's built to fail, we find it." },
                { title: "Software Latency Node", desc: "We measure the 'Time to Interaction'. How long does it take for the software to be useful after a cold boot? We despise bloatware." },
                { title: "Thermal Stability Node", desc: "High-performance tools generate heat. We test how the product handles sustained peak load. Does it throttle? Does it melt? We use thermal imaging for every report." },
                { title: "Ecosystem Portability Node", desc: "Does the product play well with others? We test integration with standard OS environments and open-source alternatives." },
                { title: "Long-Tail Value Node", desc: "We project the resell value and structural relevance in 24 months. Is this a trend or a tool?" }
              ].map((node, i) => (
                <div key={i} className="p-10 glass-card rounded-[2rem] border-white/5 space-y-4">
                  <div className="text-accent font-bold uppercase tracking-widest text-xs">Validation Node 0{i + 1}</div>
                  <h4 className="text-2xl font-bold text-white font-display italic">{node.title}</h4>
                  <p className="text-lg text-text-secondary leading-relaxed">{node.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">Bypassing the "Hype-Cycle"</h3>
            <p>
              In the tech world, products are often launched with "Paid Hype"—influencers receiving free units and scripts to follow. We strictly forbid "Pre-Release" reviews unless they come from verified technical beta-tests with zero non-disclosure agreements regarding flaws. 
            </p>
            <p>
              We wait for retail units. We buy our own gear. This is the only way to experience what the customer experiences. Our "Negative Noise" section in every review is often the most read part of our archives because it contains the truths manufacturers want to bury. We value your hardware longevity over our relationship with corporate PR departments.
            </p>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">The "Helpful Content" Ethics</h3>
            <p>
              Every review on SolveDial aims to be <strong>Problem-Solving</strong>. We don't just say a camera is good; we explain how to troubleshoot its autofocus lag in low-light environments. We don't just say a laptop is fast; we show you the thermal padding mods that increase its peak performance by 15%.
            </p>
            <p>
              This is "Service-Oriented Reviewing." We view the product as a tool for your sovereignty. If the tool has flaws, we provide the "SolveDial Protocols" to mitigate those flaws. This provides <strong>Infinite Utility</strong> to the reader, far beyond a simple buying decision.
            </p>
          </div>

          <div className="pt-20 border-t border-border text-center border-y py-32 bg-card/10 rounded-[4rem]">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-10 leading-none">The AdSense-Friendly <br/><span className="text-gradient underline underline-offset-8">Trust Protocol</span></h3>
            <p className="max-w-4xl mx-auto text-2xl">
              We strictly follow Google's "Product Reviews Update" guidelines. This includes providing unique visual evidence of testing, quantitative measurements, and explaining how a product has evolved from its previous iterations. We are publishers first, and advocates for your success second.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card p-20 rounded-[5rem] border border-border shadow-3xl text-center space-y-16 relative overflow-hidden group">
        <div className="relative z-10 space-y-12">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white tracking-tighter leading-[0.8] italic">
            Analyze the <br/><span className="text-gradient">Intelligence Vault</span>
          </h2>
          <p className="text-2xl leading-relaxed max-w-4xl mx-auto font-medium">
            Join our 50,000+ technical operators who rely on our appraisals to build their digital infrastructure. 
          </p>
          <div className="pt-12">
            <p className="text-xl italic text-text-secondary mb-12">
              The Truth is in the deconstruction. Initialize your deep-dive search now.
            </p>
            <button className="premium-btn py-6 px-16 text-2xl">Sync with Archive</button>
          </div>
        </div>
        <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full translate-y-1/2 group-hover:bg-accent/10 transition-colors" />
      </section>
    </div>
  );
};
