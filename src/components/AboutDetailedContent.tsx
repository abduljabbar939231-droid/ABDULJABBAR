import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  History, 
  Lightbulb, 
  ShieldCheck, 
  Scale, 
  Workflow, 
  Milestone,
  Feather,
  Database,
  Lock,
  Globe,
  Cpu
} from 'lucide-react';

export const AboutDetailedContent: React.FC = () => {
  return (
    <div className="space-y-40">
      {/* Introduction to the Vision: The Information Entropy Theory */}
      <section className="prose prose-invert prose-2xl max-w-none space-y-12 text-text-secondary leading-relaxed">
        <h2 className="text-4xl md:text-6xl font-bold font-display text-white italic tracking-tight mb-16">
          The Philosophy of <span className="text-accent underline underline-offset-8">Information Entropy</span>
        </h2>
        <p>
          In classical thermodynamics, entropy is the measure of disorder or randomness in a closed system. In the digital age, we are witnessing a similar phenomenon: <strong>Information Entropy</strong>. As more content is generated, its utility paradoxically decreases. The noise-to-signal ratio becomes so distorted that finding a practical, verified solution to a mechanical or digital problem feels like searching for a specific grain of sand in a desert.
        </p>
        <p>
          SolveDial was founded by Imran to act as a "Maxwell's Demon"—a conceptual mechanism that sorts useful knowledge from useless noise. Our mission is not just to provide data, but to provide <strong>diagnostic clarity</strong>. We believe that every technical failure is simply a logic gate that hasn't been properly triggered. By deconstructing complex technical systems into their component parts, we empower individuals to reclaim sovereignty over their environments.
        </p>
        <p>
          The modern web is built on "attention hooks" and "engagement loops." This has created a massive secondary market for shallow information—content that looks like a solution but is actually just a lead-generation tool. When your furnace fails in the middle of winter or your digital store crashes during a peak traffic window, you don't need an "attention hook." You need a high-fidelity manual that understands the physics of the failure.
        </p>
        <p>
          Our desks at SolveDial are committed to the preservation of high-fidelity knowledge. We spend thousands of hours testing protocols, deconstructing hardware, and auditing content algorithms so that you don't have to. We believe that the democratization of high-level technical knowledge is the most important advocacy work of the 21st century.
        </p>
      </section>

      {/* The Founder's Journey: A Decade of Diagnostic Troubleshooting */}
      <section className="grid lg:grid-cols-2 gap-24 items-start">
        <div className="space-y-12">
          <div className="inline-flex items-center gap-2 text-accent uppercase tracking-[0.3em] font-bold text-xs"><History className="w-5 h-5"/> The Origin Protocol</div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white">From Troubleshooting to <span className="text-gradient">Architectural Governance</span>.</h2>
          <div className="text-xl text-text-secondary leading-relaxed space-y-12">
            <p>
              Imran's journey didn't begin in a high-rise office or a silicon-valley incubator. It began in the trenches of technical support, digital asset management, and physical hardware repair. Over a decade ago, he noticed a recurring pattern that defined the human relationship with technology: brilliant creators and homeowners were being halted by the simplest of technical frictions—a failed BIOS update, a misunderstood network protocol, or the overwhelming overhead of manual content production.
            </p>
            <p>
              He spent years deconstructing these "failure nodes," documenting every step of the resolution process with surgical precision. What started as a personal library of troubleshooting notes evolved into the <strong>SolveDial Master Framework</strong>. This wasn't just about "fixing things"—it was about understanding the structural logic of how systems fail.
            </p>
            <p>
              By 2020, as the world shifted toward a purely digital existence, the landscape of work changed forever. High-fidelity visual content became the primary currency of growth. Imran realized that the "bottleneck" had shifted from hardware to content production. This led to the development of our premium asset bundles—pre-engineered, faceless reels that allow creators to scale their influence without the physical friction and mental toll of identity-led production.
            </p>
            <p>
              Today, SolveDial is a digital laboratory headquartered in the cloud, serving a global community of authors, creators, and technical problem-solvers. We have moved from simple "troubleshooting" to "Architectural Governance"—helping you build systems that are resilient, scalable, and entirely under your control.
            </p>
            <h4 className="text-white text-2xl font-bold italic">"We are building a future where knowledge friction is eliminated, and ownership is absolute."</h4>
          </div>
        </div>
        <div className="glass-card p-12 rounded-[3rem] relative sticky top-40">
          <div className="space-y-10 relative z-10">
            {[
              { year: "2014", event: "Initial Technical Registry established to track hardware failure nodes in consumer electronics.", icon: <Database /> },
              { year: "2017", event: "First 1,000 diagnostic manuals peer-reviewed and released as digital assets.", icon: <Workflow /> },
              { year: "2021", event: "Faceless Brand Blueprint launched globally, revolutionizing anonymous content production.", icon: <Globe /> },
              { year: "2024", event: "SolveDial ecosystem crosses 50,000 active authors and creator-architects.", icon: <Lock /> }
            ].map((milestone, i) => (
              <div key={i} className="flex gap-8 items-start border-b border-border/20 pb-8 last:border-0 hover:translate-x-2 transition-transform duration-500">
                <div className="text-3xl font-bold font-display text-accent w-20 shrink-0">{milestone.year}</div>
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0 mt-1">
                  {milestone.icon}
                </div>
                <div className="text-lg font-bold text-white/80 leading-tight">{milestone.event}</div>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-accent/5 blur-3xl -z-0" />
        </div>
      </section>

      {/* The Deep Analysis: Why Structure Matters */}
      <section className="py-20 border-t border-border">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-4xl md:text-7xl font-bold font-display text-white text-center italic mb-20 leading-none">The War on <span className="text-accent underline">Planned Obsolescence</span>.</h2>
          <div className="prose prose-invert prose-2xl text-text-secondary leading-relaxed space-y-10">
            <p>
              For decades, the manufacturing and software industries have benefited from a culture of dependency. Products are designed to fail, and the knowledge required to fix them is hidden behind proprietary barriers and "unserviceable" stickers. At SolveDial, we view this as a fundamental infringement on property rights. If you cannot repair it, you do not truly own it.
            </p>
            <p>
              This is where our <strong>Hardware Repair Nodes</strong> come in. We deconstruct common household appliances—from high-end dishwashers to smart home servers—and map their logic boards. We provide the circuit diagrams and component lists that the manufacturers won't. By providing this information, we are technically advocating for your right to persist.
            </p>
            <p>
              The same logic applies to the digital world. "Algorithmic Gatekeeping" is the digital equivalent of planned obsolescence. Platforms change their rules to force you into paid advertising or "boosted" posts. Our <strong>Faceless Content Protocols</strong> are the counter-strategy. They focus on the fundamental visual psychology that platforms can't ignore, allowing you to grow organically despite the headwinds of corporate algorithmic shifts.
            </p>
            <p>
              We are not just a content store; we are a resistance movement against the "Disorder of Information." Every manual we write and every asset we curate is designed to move you from a state of dependency to a state of absolute sovereignty.
            </p>
          </div>
        </div>
      </section>

      {/* The Five Pillars of SolveDial Integrity (Expanded) */}
      <section className="py-40">
        <div className="text-center mb-40 space-y-8">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white italic tracking-tighter">The Integrity Registry.</h2>
          <p className="text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">Six non-negotiable protocols that govern every manual, asset, and diagnostic script we release.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            {
              title: "Problem-Centricity",
              desc: "Every asset we release must solve a documented bottleneck. If it doesn't bypass a failure node, it doesn't belong in our library. We verify utility before we verify aesthetics.",
              icon: <Lightbulb />
            },
            {
              title: "Identity Sovereignty",
              desc: "We empower creators to build wealth without sacrificing personal privacy. Our faceless blueprints are designed for the anonymous entrepreneur who values freedom over fame.",
              icon: <Scale />
            },
            {
              title: "High-Fidelity Ethics",
              desc: "Zero thin content. Zero AI filler. Every protocol is written by a human expert with live-testing verification. If we can't replicate the fix, we don't publish the manual.",
              icon: <ShieldCheck />
            },
            {
              title: "Precision Engineering",
              desc: "Syntax matters. We provide the exact terminal commands and high-res assets to ensure your implementation is flawless. Guesswork is the enemy of structural resolution.",
              icon: <Cpu />
            },
            {
              title: "Universal Stewardship",
              desc: "We believe in the democratization of technical knowledge. Our goal is to make high-level diagnostic data accessible to everyone, regardless of their technical background.",
              icon: <Globe />
            },
            {
              title: "Strategic Longevity",
              desc: "We build systems that last. Our protocols focus on fundamental logic—physics, math, and human psychology—that remains true even when platform algorithms change.",
              icon: <Workflow />
            }
          ].map((pillar, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10, borderColor: 'var(--color-accent)' }}
              className="glass-card p-12 rounded-[3rem] border-white/5 hover:bg-white/[0.03] transition-all duration-700 flex flex-col group relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                {pillar.icon}
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 font-display italic leading-none">{pillar.title}</h3>
              <p className="text-text-secondary text-lg leading-relaxed grow">{pillar.desc}</p>
              <div className="absolute top-0 right-0 p-8 text-accent/20 font-display text-4xl italic select-none">0{i+1}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Corporate Social Responsibility & The Digital Author Ecosystem */}
      <section className="prose prose-invert prose-2xl max-w-none border-y border-border py-40 px-6 bg-card/20 space-y-24">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-4xl md:text-7xl font-bold font-display text-white text-center leading-[0.9] tracking-tighter">
            Architecting the <br/> <span className="text-gradient">Sovereign Author</span>.
          </h2>
          <div className="space-y-16 text-text-secondary leading-relaxed">
            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">The Death of the "GIG" Economy</h3>
              <p>
                The gig economy was a lie. It promised freedom but delivered a new form of digital feudalism. In the gig model, you own nothing—not the platform, not the customer relationship, and certainly not the data. SolveDial is the exit ramp. We are training a new generation of **System Architects**—individuals who own their assets, their distribution, and their knowledge base.
              </p>
              <p>
                By moving toward a model based on Master Resell Rights (MRR) and Private Label Rights (PLR), we allow our authors to treat digital content like real estate. Once you buy a SolveDial protocol, it is your asset to deploy, monetize, and scale indefinitely. This is the only way to build generational digital wealth.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">Bridging the Technical Chasm</h3>
              <p>
                There is a massive chasm between "those who use tools" and "those who understand tools." Most people are stuck on the wrong side of that chasm, vulnerable to every software update and every hardware failure. We bridge that chasm. Our manuals translate the arcane language of technical documentation into actionable human protocols.
              </p>
              <p>
                When you understand the structural logic of a system, fear disappears. You no longer worry if your content will perform or if your hardware will fail; you simply apply the diagnostic protocol and move forward. This mental clarity is the ultimate "premium" feature of the SolveDial ecosystem.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-display italic">The Future of Structural Knowledge</h3>
              <p>
                As AI begins to saturate the web with infinite "average" content, the value of high-fidelity, verified human knowledge will skyrocket. SolveDial is positioning itself as the gold-standard for that knowledge. We are moving toward a fully decentralized diagnostic network—a master registry of resolutions that cannot be censored or obscured by corporate interests.
              </p>
              <p>
                We invite you to stop being a bystander in your own digital life. Join the Registry, access the Vault, and start building your own sovereign knowledge ecosystem today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Contact & Call to Protocol */}
      <section className="text-center space-y-16 py-32 px-6 max-w-5xl mx-auto relative overflow-hidden">
        <div className="space-y-6 relative z-10">
          <h2 className="text-5xl md:text-8xl font-bold font-display text-white leading-none tracking-tighter italic">Join the Registry.</h2>
          <p className="text-2xl text-text-secondary leading-relaxed font-medium max-w-3xl mx-auto">
            SolveDial is more than a platform. It is a movement toward clarity and absolute ownership. Our desks are always moving, our researchers are always testing, and our library is always growing.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center relative z-10">
          <Link to="/library" className="premium-btn py-6 px-20 text-2xl w-full sm:w-auto">Explore All Manuals</Link>
          <a href="mailto:support@solvedial.online" className="px-16 py-6 rounded-3xl border border-white/10 bg-secondary hover:bg-white/5 text-white font-bold transition-all text-xl w-full sm:w-auto">
            Talk to a Technologist
          </a>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 blur-[150px] -z-0 rounded-full" />
      </section>
    </div>
  );
};

// Supporting Lucide icons helper
const CheckCircle2 = ({ className }: { className?: string }) => <div className={className}>✓</div>;
