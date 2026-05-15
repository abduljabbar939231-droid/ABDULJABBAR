import React from 'react';
import { Scale, Zap, Shield, TrendingUp, Cpu, Flame, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ComparisonsDetailedContent: React.FC = () => {
  return (
    <div className="space-y-44 text-text-secondary leading-relaxed text-xl font-medium italic">
      <section className="space-y-16">
        <h2 className="text-5xl md:text-[7rem] font-bold font-display text-white italic tracking-tighter leading-none mb-16 px-6">
            The Logic of <br/><span className="text-accent underline underline-offset-[16px]">Comparative Duel</span>
        </h2>
        <div className="prose prose-invert prose-2xl max-w-none space-y-16 px-6">
          <p>
            When two high-fidelity solutions compete for your attention, the decision shouldn't be based on marketing budgets. At SolveDial, we deconstruct every "Comparative Duel" into its primary mathematical variables. We don't care about "Hype"—we care about <strong>Throughput, Reliability, and ROI</strong>.
          </p>
          <p>
            Our Comparison Lab is a structural diagnostic arena. In this documentation, we explain how we perform these duels and how to read our comparison charts to make a sovereign decision for your digital infrastructure.
          </p>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">Duel Protocol: The Variable Sync</h3>
            <p>
              A fair comparison requires a <strong>Controlled Environment</strong>. We synchronize variables to ensure that the only differences we measure are intrinsic to the products themselves. This is "High-Fidelity Comparison." We pull raw technical metrics from primary intelligence nodes like <strong>GSMArena</strong> and <strong>DxOMark</strong>, then apply our proprietary Diagnostic Filter to derive real-world utility.
            </p>
            <div className="grid md:grid-cols-2 gap-12 mt-16">
              {[
                { title: "Environmental Parity", desc: "We test all hardware in a temperature-controlled 22.5°C environment with consistent humidity. For software, we use clean virtualized OS instances." },
                { title: "Load Consistency", desc: "Every comparison duelo runs through a standardized stress-test profile (e.g., 4K 10-bit export, 10,000 document index, or 12-hour continuous runtime)." },
                { title: "The 'Diminishing Returns' Curve", desc: "We map performance against price. If a solution is 2x the price but only 10% faster, we mark it as a 'Negative Value' node for majority users." },
                { title: "Technical Friction Audit", desc: "We measure how many clicks or commands are required to reach 'Operational Readiness' in both solutions. We value your time as a finite asset." }
              ].map((node, i) => (
                <div key={i} className="p-10 glass-card rounded-[2rem] border-white/5 space-y-4">
                  <div className="text-accent font-bold uppercase tracking-widest text-xs">Duel Node 0{i + 1}</div>
                  <h4 className="text-2xl font-bold text-white font-display italic">{node.title}</h4>
                  <p className="text-lg text-text-secondary leading-relaxed">{node.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">Solving the "Complexity Paradox"</h3>
            <p>
              Innovation often leads to unnecessary complexity. Manufacturers add "features" that act as marketing bullet points but contribute zero diagnostic utility. In our comparisons, we focus on <strong>Structural Utility</strong>. Does this feature solve a problem, or is it just a "Glossy Node" designed to distract from a core deficiency?
            </p>
            <p>
              We deconstruct "All-in-One" solutions against "Modular Best-of-Breed" stacks. Most people choose 'All-in-One' for convenience, but we often find that a modular approach—while requiring slightly more initial setup—provides <strong>300% more structural longevity</strong> and <strong>Lower Total Cost of Ownership</strong>. We show you the math behind these decisions.
            </p>
          </div>

          <div className="pt-20 border-t border-border">
            <h3 className="text-4xl md:text-6xl font-bold text-white font-display italic tracking-tight mb-12">The Ethical Comparison Mandate</h3>
            <p>
              To ensure AdSense-readiness and long-term trust, our comparisons follow strict <strong>Ethical Disclosure Protocols</strong>. We clearly state if a unit was provided for review (rare) or purchased at retail (standard). We don't hide flaws to save face for a manufacturer. If a product has a catastrophic "Failure Node," it is highlighted in red, regardless of its status as a "Fan Favorite."
            </p>
            <p>
              Our goal is to be the <strong>Technical Advocate</strong> for the consumer in a market that often values the vendor over the user. We believe that an informed consumer is a sovereign consumer.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card p-20 rounded-[5rem] border border-border shadow-3xl text-center space-y-16 relative overflow-hidden group">
        <div className="relative z-10 space-y-12">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white tracking-tighter leading-[0.8] italic">
            Initialize the <br/><span className="text-gradient">Logic Duel</span>
          </h2>
          <p className="text-2xl leading-relaxed max-w-4xl mx-auto font-medium">
            Browse our catalog of head-to-head technical duels. We compare hardware, software frameworks, and strategic content models.
          </p>
          <div className="pt-12">
            <p className="text-xl italic text-text-secondary mb-12">
              The data doesn't lie. The marketing does. Trust the metrics.
            </p>
            <button className="premium-btn py-6 px-16 text-2xl">View All Duels</button>
          </div>
        </div>
        <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full translate-y-1/2 group-hover:bg-accent/10 transition-colors" />
      </section>
    </div>
  );
};
