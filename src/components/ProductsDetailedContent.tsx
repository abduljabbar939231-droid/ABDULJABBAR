import React from 'react';
import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  Package, 
  Truck, 
  ShieldCheck, 
  Zap, 
  Layers,
  ArrowRight
} from 'lucide-react';

export const ProductsDetailedContent: React.FC = () => {
  return (
    <div className="space-y-44 mb-40">
      {/* 2. Introduction: The Product Architecture */}
      <section className="text-center max-w-5xl mx-auto space-y-12 px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="space-y-12"
        >
          <div className="inline-block px-8 py-2 rounded-full bg-accent/20 border border-accent/20 text-accent text-xs font-bold uppercase tracking-[0.4em] mb-4">Official Diagnostic Registry</div>
          <h2 className="text-5xl md:text-9xl font-bold font-display text-white italic leading-[0.85] tracking-tighter">
            Tactical <br/> <span className="text-gradient">Asset Inventory</span>
          </h2>
          <p className="text-2xl text-text-secondary leading-relaxed font-medium italic max-w-3xl mx-auto">
            Every item in our inventory is selected according to the "Law of Diagnostic Utility." We do not stock fluff. We stock results. From high-fidelity video ecosystems to precision-engineered hardware picks verified for the sovereign author.
          </p>
        </motion.div>
      </section>

      {/* 3. Problem Analysis: The Quality Gap in Commodity Markets */}
      <section className="grid lg:grid-cols-2 gap-32 items-center bg-card/10 p-12 md:p-24 rounded-[5rem] border border-border/50 px-6">
        <div className="relative group overflow-hidden rounded-[3.5rem] shadow-2xl">
          <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" alt="Hardware Quality" className="w-full grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-accent/5 mix-blend-overlay" />
          <div className="absolute bottom-10 left-10 glass-card p-6 rounded-2xl border-white/10">
            <p className="text-xs font-bold text-accent uppercase tracking-widest">Diagnostic Lab Test: Verified</p>
          </div>
        </div>
        <div className="space-y-16">
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white italic leading-none tracking-tighter decoration-accent underline underline-offset-[16px]">Bypassing the <br/><span className="text-gradient">Commodity Trap</span></h2>
          <div className="text-xl text-text-secondary leading-relaxed space-y-12 font-medium italic">
            <p>
              The digital and physical tool market is currently experiencing a "Fidelity Crisis." Platforms are flooded with items that look professional on the surface but fail the moment they are subjected to real-world structural stress. For the technical author, a failure in their hardware or a "thin" digital asset isn't just an inconvenience—it is a node collapse that halts production.
            </p>
            <p>
              Our inventory solves the <strong>"Reliability Gap."</strong> We put every product through a 100-hour operational stress test. If a power bank can't maintain its voltage under peak cooling load, or if a digital video bundle contains repetitive frames and low-resolution artifacting, it is stripped from our catalog immediately. We don't sell products; we sell <strong>Operational Uptime</strong>.
            </p>
            <p>
              By vetting these items at the physical layer (hardware) and the semantic layer (digital assets), we remove the "Diagnostic Fatigue" that usually accompanies setting up a high-output digital brand. You stop being a beta-tester for low-quality vendors and start being an architect of your own ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* 4. The Physics of Visual Retention: Why Fidelity Matters (Expanded) */}
      <section className="py-20 border-t border-border">
        <div className="max-w-4xl mx-auto space-y-20">
          <h3 className="text-4xl md:text-7xl font-bold font-display text-white text-center italic tracking-tighter leading-none mb-20">The Science of <br/><span className="text-accent underline underline-offset-8">Visual Retention</span>.</h3>
          <div className="prose prose-invert prose-2xl text-text-secondary leading-relaxed space-y-12 font-medium">
            <p>
              In the attention economy, "Retention" is the only metric that matters. But most creators misunderstand the physics of why a viewer stays on a clip. It's not just about the subject matter; it's about <strong>Dynamic Range and Color Fidelity</strong>. Human biology is hardcoded to respond to high-fidelity visual stimuli. Low-resolution, grainy, or poorly exposed video triggers a "Low Value" signal in the brain, leading to an instant scroll-away.
            </p>
            <p>
              Our 250,000+ Faceless Reels are captured using <strong>10-bit Color Depth and 4K LOG Profiles</strong>. This provides a level of visual texture that is impossible to replicate with consumer gear or AI generators. When a viewer scrolls into a SolveDial asset, the sheer clarity and aesthetic depth trigger a "Stop Node." They process the content as a premium experience before they even read your headline. This is the structural advantage of high-fidelity assets.
            </p>
            <p>
              Furthermore, we address the "Asset Overlap" problem. When you buy a reel bundle from a generic vendor, you often find half of the clips are just low-resolution rips from social media with baked-in watermarks or artifacts. SolveDial assets are <strong>Original Masters</strong>. We own the production chain, ensuring that every frame you post carries the authority of a professional studio production.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Product Selection Tiers: The Structural Hierarchy */}
      <section className="space-y-32">
        <div className="max-w-4xl px-4">
          <h3 className="text-4xl md:text-6xl font-bold font-display text-white mb-10 italic tracking-tight">The Three Tiers of <br/>Operational Intensity</h3>
          <p className="text-text-secondary text-2xl font-medium italic leading-relaxed">We categorize our inventory by operational intensity to ensure you get the exact fidelity you need for your current scale.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 px-6">
          {[
            {
              tier: "Essential",
              title: "The Entry Protocol",
              desc: "FOUNDATIONAL assets for starting authors. Includes basic reel bundles and domestic diagnostic manuals. Designed for high accessibility and rapid learning curves. This tier focuses on breaking the initial friction of content production and hardware setup.",
              icon: <Package />
            },
            {
              tier: "Professional",
              title: "The Scale Protocol",
              desc: "HIGH-FIDELITY frameworks for growing businesses. Includes Master Resell Rights (MRR) bundles and advanced network diagnostic protocols. Engineered for multi-channel dominance and high-volume automated distribution.",
              icon: <Zap />
            },
            {
              tier: "Elite",
              title: "The Sovereign Protocol",
              desc: "ARCHITECTURAL systems for the established creator. Includes 100Cr+ premium databases and custom troubleshooting automation hubs. Zero-friction scaling at the global level with dedicated technical advocacy support.",
              icon: <Layers />
            }
          ].map((tier, i) => (
            <motion.div 
               key={i} 
               whileHover={{ y: -15 }}
               className="glass-card p-12 rounded-[3.5rem] border-white/5 hover:border-accent transition-all duration-700 flex flex-col group relative overflow-hidden"
            >
              <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center text-accent mb-12 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-2xl group-hover:shadow-accent/20">
                {tier.icon}
              </div>
              <div className="text-xs uppercase font-bold tracking-[0.4em] text-accent mb-6 font-mono">Protocol 0{i + 1} // {tier.tier} Tier</div>
              <h4 className="text-3xl font-bold text-white font-display italic mb-8 tracking-tight">{tier.title}</h4>
              <p className="text-text-secondary text-lg leading-relaxed font-medium grow italic">{tier.desc}</p>
              <div className="pt-12 border-t border-white/10 mt-12">
                <span className="text-xs font-bold text-white flex items-center gap-3 group-hover:text-accent transition-all uppercase tracking-widest">
                  Initialize Inventory Node <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform"/>
                </span>
              </div>
              <div className="absolute top-0 right-0 p-10 text-accent/5 font-display text-8xl italic select-none -z-0">0{i+1}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Database Integrity: Solving the Lead Generation Failure (Expanded Content) */}
      <section className="prose prose-invert prose-2xl max-w-none space-y-24 border-y border-border py-44 bg-card/5 px-8 relative overflow-hidden text-center">
        <div className="max-w-5xl mx-auto space-y-20 relative z-10">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white text-center leading-[0.85] tracking-tighter">
            Ethics of <br/><span className="text-gradient">Data Sovereignty</span>
          </h2>
          <div className="text-text-secondary leading-relaxed space-y-16 italic font-medium max-w-4xl mx-auto">
            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">The Death of the "Scraped" List</h3>
              <p>
                In the marketing world, most databases are filled with "stale data"—outdated contacts and invalid emails that lead to high bounce rates and legal risks. Buying a low-quality list is a structural mistake that can blacklist your domain and ruin your reputation. At SolveDial, our 100Cr+ Master Database is verified through a <strong>Multi-Phase Validation Script</strong>.
              </p>
              <p>
                We don't just "scrape" data. We audit it for node activity. Is the email pingable? Has the phone number been active in the last 90 days? Our proprietary algorithm assigns a "Fidelity Score" to every entry. This ensures that your business scaling isn't just fast, but structural and legally resilient.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">Master Resell Rights (MRR) deconstructed</h3>
              <p>
                The MRR model is often misunderstood as a "get rich quick" scheme. In the SolveDial Blueprint, MRR is a <strong>Knowledge Distribution Framework</strong>. When you acquire our master manuals with resell rights, you are essentially purchasing a <strong>Licensable Intellectual Property Node</strong>.
              </p>
              <p>
                We provide the source files, the sales copy, and the technical diagnostic tree for the product. This allows you to set up your own revenue-generating node with zero production cost. It is the ultimate shortcut to digital sovereignty—owning the assets that other people need to solve their problems.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">The "Direct-Contact" Hardware Governance</h3>
              <p>
                Most online recommendations are built on affiliate arbitrage—maximizing commissions by recommending the trendiest item. At SolveDial, we practice <strong>"Direct-Contact Governance."</strong> If our technical lead, Imran, hasn't personally used a hardware tool in a live restoration or production environment for at least 30 days, it is forbidden from our "Verified Asset Node" list.
              </p>
              <p>
                Whether it's a specific cooling fan for a high-performance server or a specialized set of micro-screwdrivers for phone repair, each recommendation is born from personal troubleshooting. We don't recommend "popular" tools; we recommend <strong>Survivable Tools</strong>.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -translate-x-1/2" />
        <div className="absolute bottom-1/2 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full translate-x-1/2" />
      </section>

      {/* 7. Final Call to Inventory */}
      <section className="text-center space-y-16 py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-8xl font-bold font-display text-white leading-none tracking-tighter italic">Acquire Your Assets.</h2>
        <p className="text-2xl text-text-secondary leading-relaxed font-medium max-w-3xl mx-auto italic">
          Bypass the production barrier and start building your structural wealth today. Our inventory is limited by the speed of our testing cycles—secure your nodes now.
        </p>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <button className="premium-btn py-6 px-24 text-2xl w-full sm:w-auto">Shop All Protocols</button>
          <a href="mailto:support@solvedial.online" className="px-16 py-6 rounded-[2rem] border border-white/10 bg-secondary hover:bg-white/5 text-white font-bold transition-all text-xl w-full sm:w-auto italic">
            Wholesale Registry
          </a>
        </div>
      </section>
    </div>
  );
};
