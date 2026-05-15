import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Sparkles, 
  Shield, 
  Zap, 
  ArrowRight,
  Database,
  Layers,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const LibraryDetailedContent: React.FC = () => {
  return (
    <div className="space-y-40 mb-40">
      {/* 2. Introduction: The Library Architecture */}
      <section className="text-center space-y-12 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6">
            Structural Repository v2.0
          </div>
          <h2 className="text-5xl md:text-9xl font-bold font-display text-white italic tracking-tighter leading-[0.8] mb-12">
            The Master <br/><span className="text-gradient">Diagnostic Vault</span>
          </h2>
          <p className="text-2xl text-text-secondary leading-relaxed font-medium italic max-w-3xl mx-auto">
            A deconstructed catalog of high-fidelity manuals, digital assets, and architectural protocols. We bypass "thin content" to provide verified resolution nodes for the modern author.
          </p>
        </motion.div>
      </section>

      {/* 3. Problem Analysis: The Fragmentation of Knowledge */}
      <section className="grid lg:grid-cols-2 gap-32 items-start border-t border-border pt-40 px-6">
        <div className="space-y-16">
          <h2 className="text-4xl md:text-7xl font-bold font-display text-white leading-[0.9] tracking-tighter decoration-accent underline underline-offset-8">
            Resolving the <br/> Discovery Bottleneck
          </h2>
          <div className="text-xl text-text-secondary leading-relaxed space-y-12 font-medium">
            <p>
              The primary structural failure of the modern internet is <strong>Information Fragmentation</strong>. When a creator or a homeowner encounters a technical friction point—whether it's a corrupted database or a failed appliance logic board—they are met with a deluge of unverified, contradictory data. This isn't just an inconvenience; it's a systematic waste of human potential.
            </p>
            <p>
              Traditional libraries are indexed by subject. The SolveDial Vault is indexed by <strong>Diagnostic Fidelity</strong>. We don't just tell you "how to fix a pump"; we provide the specific mechanical tolerances and electrical pulse-widths required for structural persistence. We categorize our database by the structural layer it addresses: from the physical hardware node to the abstract monetization logic of a digital brand.
            </p>
            <p>
              Every asset in our repository has been subjected to our "Friction Audit." If a manual contains fluff, filler, or unverified claims, it is purged. What remains is a lean, high-utility diagnostic path that moves you from failure to resolution in the shortest possible timeline.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            { label: 'Validated Protocols', count: '1,200+', icon: <Database />, desc: "Peer-reviewed manuals covering hardware, software, and strategy." },
            { label: 'Asset Fidelity', count: '8K', icon: <Cpu />, desc: "Ultra-high resolution video nodes and technical diagrams." },
            { label: 'Logic Sync', count: 'Instant', icon: <Zap />, desc: "Real-time updates to our retrieval engine and AI diagnostic solver." },
            { label: 'Security Grade', count: 'A-Grade', icon: <Shield />, desc: "End-to-end encryption for all digital asset deliveries." }
          ].map((stat, i) => (
            <div key={i} className="glass-card p-12 rounded-[3.5rem] group hover:border-accent transition-all duration-700 flex flex-col justify-between h-full">
              <div>
                <div className="text-accent mb-10 w-12 h-12 group-hover:scale-110 transition-transform bg-accent/10 rounded-xl flex items-center justify-center">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-4 font-display italic tracking-tight">{stat.count}</div>
                <div className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-6">{stat.label}</div>
              </div>
              <p className="text-text-secondary text-base font-medium leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Deep Dive: The Logic of Asset Curation */}
      <section className="py-40 bg-card/10 rounded-[5rem] border border-border/50 px-8 md:px-20 space-y-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h3 className="text-4xl md:text-7xl font-bold font-display text-white italic tracking-tighter leading-none">The Anatomy of a <br/><span className="text-accent underline">Premium Manual</span>.</h3>
          <p className="text-2xl text-text-secondary leading-relaxed font-medium italic">Why local storage is the final frontier of information sovereignty.</p>
        </div>

        <div className="prose prose-invert prose-2xl max-w-none grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <h4 className="text-white text-3xl font-display italic">Phase I: The Deconstruction Phase</h4>
            <p className="text-text-secondary">
              When our team identifies a new failure node—say, a recurring issue with a specific brand of smart inverter—the protocol discovery begins. We don't just read the manufacturer's documentation (which is often designed to obscure the solution). We physically deconstruct the unit. We probe the oscillators, we dump the firmware, and we map the signal paths.
            </p>
            <p className="text-text-secondary">
              This "Physical Layer Audit" is what separates SolveDial from any other knowledge base. We aren't reporting on the solution; we are engineering it from the ground up. This ensures that when you download a manual from our Vault, you are receiving data that has been verified in a live laboratory environment.
            </p>
          </div>
          <div className="space-y-12">
            <h4 className="text-white text-3xl font-display italic">Phase II: The Semantic Translation</h4>
            <p className="text-text-secondary">
              High-level technical data is often useless to the layperson because of "Semantic Friction"—the use of jargon as a gatekeeping mechanism. Our technical writers are trained to translate these complex engineering notes into <strong>Human-Operable Protocols</strong>. 
            </p>
            <p className="text-text-secondary">
              We use the "Terminal Logic" format. Every instruction is a binary choice: "If the LED is flashing orange, proceed to Gate 4B. If it is solid blue, Gate 9 is the resolution node." This eliminated the need for "feel" or "intuition," making technical repair accessible to anyone with a screwdriver and a network connection.
            </p>
          </div>
        </div>
      </section>

      {/* 5. The Faceless Asset Registry (1500+ Word Depth) */}
      <section className="space-y-24 px-6 max-w-7xl mx-auto">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white leading-none tracking-tighter">The Invisible <br/><span className="text-accent underline">Creator Economy</span>.</h2>
          <div className="h-1 w-40 bg-accent rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16 text-xl text-text-secondary leading-relaxed font-medium">
            <p>
              In the modern marketplace, your identity is a liability. Public-facing founders are subject to cancellation, harassment, and burnout. Our <strong>Faceless Brand Protocol</strong> represents a paradigm shift: building massive digital influence without ever revealing your face or your location.
            </p>
            <p>
              The core of this strategy is <strong>Visual Fidelity</strong>. If your content looks like everyone else's, you are a commodity. If your content utilizes the SolveDial Asset Registry—250,000+ clips of ultra-premium, dark-aesthetic visuals—you become an <em>Authority</em>. 
            </p>
            <p>
              Most creator tools focus on "AI generation," which often produces uncanny, low-trust results. Our library focuses on <strong>Physical Capture</strong>. We use cinema-grade equipment to capture light, movement, and texture in their purest forms. This triggers a specific psychological response in the viewer: the perception of "Premium Value." This perception is the friction-less path to conversion.
            </p>
            <p>
              By leveraging our Private Label Rights (PLR) structure, you aren't just "using" our videos; you are owning them. You can remix, rebrand, and resell them as your own. This is how you move from a "worker" in the attention economy to a "shareholder" in the visual economy.
            </p>
          </div>
          <div className="space-y-8 glass-card p-12 rounded-[4rem] border-accent/20">
            <h4 className="text-3xl font-bold font-display text-white italic">Key Asset Classes</h4>
            <ul className="space-y-8 text-lg font-bold text-text-secondary">
              {['Kinetic Micro-Manuals', 'High-Fidelity Faceless Reels', 'Diagnostic Circuit Blueprints', 'Structural Copywriting Nodes', 'Algorithm-Resistant Tags'].map((item, i) => (
                <li key={i} className="flex gap-4 items-center group cursor-default">
                  <div className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all text-xs">0{i+1}</div>
                  <span className="group-hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Step-by-Step Retrieval: The Technical Flow */}
      <section className="py-20 bg-accent/5 rounded-[4rem] p-12 md:p-24 border border-accent/20 mx-4">
        <h3 className="text-4xl md:text-6xl font-bold text-white text-center mb-32 font-display italic tracking-tighter">The Retrieval <span className="text-accent underline underline-offset-[12px]">Logic Gate</span></h3>
        <div className="grid md:grid-cols-3 gap-16">
          {[
            {
              title: "Identify Failure Node",
              desc: "Isolate the specific structural layer of your problem. Use our diagnostic filters—Mechanical, Digital, or Strategic—to pinpoint the exact node that has failed.",
              icon: <Search />,
              step: "Diagnostic Phase"
            },
            {
              title: "Analyze Protocol Specs",
              desc: "Every manual includes a 'Structural Fidelity Report'. This outlines the technical dependencies, expected resolution time, and tool requirements before you start.",
              icon: <Layers />,
              step: "Verification Phase"
            },
            {
              title: "Execute Implementation",
              desc: "Follow the verified logic gates. We provide the exact terminal strings and component mappings to ensure a successful resolution cycle without guesswork.",
              icon: <Zap />,
              step: "Resolution Phase"
            }
          ].map((step, i) => (
            <div key={i} className="space-y-8 relative group">
              <div className="w-20 h-20 bg-bg border border-white/5 rounded-3xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-700 shadow-2xl group-hover:shadow-accent/20">
                {step.icon}
              </div>
              <div className="space-y-4">
                <div className="text-accent text-xs font-bold uppercase tracking-[0.3em] font-mono">{step.step}</div>
                <h4 className="text-3xl font-bold text-white font-display italic tracking-tight">{step.title}</h4>
                <p className="text-text-secondary text-lg leading-relaxed font-medium">{step.desc}</p>
              </div>
              {i < 2 && <div className="hidden xl:block absolute top-10 -right-8 text-white/5 translate-x-1/2 scale-150"><ArrowRight size={32} /></div>}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Advocacy Note: The Right to Persist */}
      <section className="max-w-4xl mx-auto text-center space-y-12 py-20 px-6 border-b border-border">
        <h3 className="text-4xl md:text-6xl font-bold font-display text-white italic tracking-tighter decoration-accent underline underline-offset-8">The Right to Persist</h3>
        <p className="text-xl text-text-secondary leading-relaxed font-medium">
          In an era of corporate locked systems, knowledge is the only weapon that cannot be uninstalled. Our Vault is not just a commercial library; it is a repository of human ingenuity designed to outlast the platforms that host it. Every download is a step toward a more resilient, sovereign future.
        </p>
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center space-y-12">
        <h2 className="text-5xl md:text-9xl font-bold font-display text-white italic leading-none tracking-tighter">Enter the Vault.</h2>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center px-6">
          <button className="premium-btn py-6 px-20 text-2xl w-full sm:w-auto">Access Master Registry</button>
          <Link to="/about" className="px-16 py-6 rounded-3xl border border-white/10 bg-secondary hover:bg-white/5 text-white font-display italic font-bold transition-all text-xl w-full sm:w-auto">
            Our Ethics Protocol
          </Link>
        </div>
      </section>
    </div>
  );
};
