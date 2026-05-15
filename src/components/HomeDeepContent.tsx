import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Cpu, 
  Search, 
  CheckCircle2, 
  BarChart3, 
  BookOpen,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { CATEGORIES, BOOKS } from '../constants';
import { Link } from 'react-router-dom';

export const HomeDeepContent: React.FC = () => {
  return (
    <div className="bg-bg text-text-primary overflow-hidden">
      {/* 2. Introduction: The Complexity Paradox */}
      <section className="py-32 px-6 border-t border-border bg-card/30">
        <div className="max-w-4xl mx-auto text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white italic tracking-tight leading-tight">
              The Digital Friction Problem: <span className="text-accent">Why Knowledge Alone Isn't Enough</span>
            </h2>
            <div className="prose prose-invert prose-xl text-text-secondary leading-relaxed space-y-8">
              <p>
                In the present era, we are suffering from what architectural theorists call "The Information Overload Sinkhole." You have access to more tutorials, more manuals, and more "how-to" guides than any generation in human history. Yet, when a critical failure occurs—a server crash, a hardware bottleneck, or a stagnant content algorithm—most creators find themselves paralyzed.
              </p>
              <p>
                This paralysis isn't caused by a lack of data; it's caused by a lack of <strong>structural logic</strong>. The modern internet is filled with "thin content"—generic advice designed for search engine bots rather than human problem-solvers. When you need a resolution protocol, you don't need a 300-word blog post. You need a high-fidelity diagnostic framework that acknowledges the nuances of your specific environment.
              </p>
              <p>
                SolveDial was engineered to solve this exact bottleneck. We provide the master blueprints that bypass technical panic, allowing you to reclaim sovereignty over your digital and mechanical environment. We don't just tell you what to do; we explain the underlying physics of why the problem exists, ensuring that your solution is permanent rather than a temporary patch.
              </p>
              <p>
                The digital creator economy is built on shifting sands. Platforms change their minds daily. Algorithms that once rewarded authenticity now reward retention metrics at all costs. In this environment, the only way to remain solvent—both mentally and financially—is to own your infrastructure. This means moving away from "leased attention" and toward "Sovereign Knowledge Ecosystems."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Problem Analysis: The 5 Critical Fail Points */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div className="space-y-12">
              <h2 className="text-4xl md:text-6xl font-bold font-display text-white leading-none">
                Analyzing the <span className="text-gradient">Failure Nodes</span> of Every Digital Brand.
              </h2>
              <p className="text-xl text-text-secondary leading-relaxed">
                Most digital ventures fail not because of a lack of effort, but because of systemic leaks in their operational architecture. We've identified the five primary pain points that drain growth and create unnecessary friction for authors and creators.
              </p>
              
              <div className="space-y-16">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-sm">01</span>
                    Technical Latency & Optimization Debt
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    Unseen bottlenecks in hardware, software, and network protocols are the silent killers of user experience. We often see creators with $10k setups that are handicapped by a $50 router or a misconfigured OS registry. This 'Optimization Debt' compounds over time, affecting SEO scores, upload speeds, and eventually, creator morale. You cannot build a skyscraper on a technical foundation that wobbles whenever the wind blows.
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-sm">02</span>
                    The Identity-Led Content Trap
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    Traditional content creation is a linear trade: your face, your time, and your energy for a few seconds of attention. This is a non-scalable model. When you stop filming, the income stops. The 'Faceless' revolution solves this by treating content as a structural asset—something that can be manufactured, scaled, and managed without requiring your physical presence in every single frame.
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-sm">03</span>
                    Information Fragmentation
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    Valuable technical data is currently scattered across thousands of low-quality forums, outdated blog posts, and gated communities. Finding the "Golden Protocol" for a specific repair or business strategy shouldn't take three days of research. Fragmentation leads to 'Correction Fatigue'—where the effort to find the fix exceeds the value of the fix itself.
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-sm">04</span>
                    Algorithmic Dependency
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    Many creators build their entire livelihood on the "favor" of a single platform's algorithm. This is a state of total insecurity. Our protocols focus on platform-agnostic growth strategies—principles of visual psychology and human engagement that work whether you are on a legacy social network or a decentralized protocol.
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-sm">05</span>
                    Operational Inefficiency
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    The modern creator is often juggling ten different tools to do the work of one well-engineered diagnostic framework. This inefficiency creates 'Cognitive Drag,' leaving you with no energy for high-level creative direction. We focus on 'Tool Consolidation'—finding the master keys that unlock multiple doors at once.
                  </p>
                </div>
              </div>
            </div>

            <div className="sticky top-40">
              <div className="relative group">
                <div className="glass-card p-2 rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border border-white/5">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=1200" 
                    alt="Diagnostic Analytics" 
                    className="w-full rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-1000"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
                </div>
                <div className="absolute -inset-10 bg-accent/20 blur-[120px] -z-0 rounded-full animate-pulse" />
                
                <div className="absolute -bottom-12 -right-12 glass-card p-8 rounded-3xl z-20 max-w-xs border border-accent/20 shadow-xl">
                  <div className="text-accent font-bold mb-2 flex items-center gap-2">
                    <Zap size={16} /> Diagnostic Yield
                  </div>
                  <p className="text-sm text-text-secondary font-medium">94% of audited brands suffer from at least three of these failure nodes simultaneously.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Deep-Dive: The Mechanics of Digital Sovereignty */}
      <section className="py-40 px-6 bg-primary/20">
        <div className="max-w-4xl mx-auto space-y-20">
          <div className="text-center space-y-8">
            <h2 className="text-4xl md:text-7xl font-bold font-display text-white">The Structural Shift.</h2>
            <p className="text-2xl text-text-secondary leading-relaxed">Moving from "Content Consumer" to "System Architect."</p>
          </div>

          <div className="prose prose-invert prose-2xl max-w-none text-text-secondary leading-relaxed space-y-12">
            <p>
              To survive the next decade of digital evolution, you must stop thinking about individual pieces of content and start thinking about <strong>Information Cycles</strong>. Every asset in your library should serve a dual purpose: it must provide immediate value to your audience, and it must act as a building block for your long-term infrastructure.
            </p>
            <p>
              This is the core of the SolveDial philosophy. We don't just sell "reels" or "manuals." We sell <strong>Time Collapsing Protocols</strong>. When you purchase 250,000+ viral-ready video nodes, you aren't just buying video clips. You are buying back the 10,000 hours it would take to source, film, and edit that amount of content. You are effectively "skipping ahead" in the game of digital colonization.
            </p>
            <h3 className="text-white font-display text-4xl mt-20 mb-8 italic">The Physics of High-Fidelity Assets</h3>
            <p>
              Why do some videos go viral while others rot at zero views? It's often due to "Visual Fidelity." Human psychology is hardwired to respond to specific ratios of symmetry, color contrast, and movement. Our assets are pre-filtered through these psychological diagnostic tools. We select clips that trigger the "Satisfying" response in the viewer's brain, which naturally leads to higher retention and algorithmic favor.
            </p>
            <p>
              By leveraging these pre-validated assets, you are no longer gambling with your time. You are applying a mathematical certainty to your brand growth. You focus on the metadata, the hooks, and the conversion logic, while our assets handle the heavy lifting of visual engagement.
            </p>
          </div>
        </div>
      </section>

      {/* 5. The Step-by-Step Resolution Protocol (Expanded) */}
      <section id="protocol" className="py-40 px-6 lg:px-0">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32 space-y-6">
            <h2 className="text-4xl md:text-7xl font-bold font-display text-white text-gradient inline-block">The Resolve-Scale Protocol</h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto italic">A four-stage logic framework for bypassing any technical or creative bottleneck.</p>
          </div>

          <div className="grid gap-40">
            {[
              {
                step: "Phase 01",
                title: "Granular Variable Isolation",
                lead: "The diagnostic starts before the repair begins.",
                content: "Most troubleshooting fails because the user is attacking the symptom, not the source. You cannot fix 'stagnant page growth' by simply changing your hashtags if the problem is actually a content-fidelity mismatch. At SolveDial, we teach you how to peel back the layers of a system. Whether it's a server error or a creative block, we isolate the specific variable that is causing the friction. We use the '5-Why' protocol to ensure we're at the root, not just the branch.",
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800",
                points: ["Component-level debugging", "Node verification", "Symptom vs. Source audit"]
              },
              {
                step: "Phase 02",
                title: "Dependency Deep-Mapping",
                lead: "No system exists in a vacuum.",
                content: "Once the variable is isolated, you must map its dependencies. If your digital brand is failing, is it a distribution problem, a product-market fit problem, or a technical latency problem? Our blueprints provide the structural flowcharts to find the 'Why' by looking at the surrounding architecture. We look at how your hardware interacts with your software, and how your content interacts with the platform's social dynamics. Mapping the dependencies prevents one fix from breaking another part of the ecosystem.",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
                points: ["Environment analysis", "Relational mapping", "Constraint identification"]
              },
              {
                step: "Phase 03",
                title: "Asset-Driven Execution",
                lead: "Deploying high-fidelity solutions.",
                content: "Knowledge without execution is just philosophy. Once the map is drawn, we provide the actual assets to bridge the gap. If your bottleneck is a lack of content, we provide the 250k+ reel bundle. If it's a technical error, we provide the verified registry patches or diagnostic scripts. Execution at this stage is standardized—no guesswork, no 'trial and error.' You follow the protocol, deploy the asset, and witness the resolution. This is where theory moves into reality.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
                points: ["High-res asset deployment", "Script execution", "Verification testing"]
              },
              {
                step: "Phase 04",
                title: "Post-Resolution Sustainability",
                lead: "Ensuring the fix is permanent.",
                content: "A one-time fix is a failure of architecture. We implement 'Prevention Protocols'—automated maintenance schedules, scaling blueprints, and fallback systems that ensure the specific failure node never reopens. For a content brand, this means setting up an 'Asset Pipeline' that runs on autopilot. For a technical system, it means hardening the configuration against future updates. We don't just solve the problem; we eliminate the possibility of the problem.",
                image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
                points: ["Automation logic", "Hardening protocols", "Systemic feedback loops"]
              }
            ].map((node, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 items-center`}
              >
                <div className="flex-1 space-y-10">
                  <div className="space-y-4">
                    <div className="text-accent font-mono font-bold tracking-[0.5em] uppercase text-sm">{node.step}</div>
                    <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none italic">{node.title}</h3>
                  </div>
                  <p className="text-2xl font-medium text-white/90 leading-tight italic border-l-2 border-accent pl-6">{node.lead}</p>
                  <p className="text-xl text-text-secondary leading-relaxed">{node.content}</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {node.points.map(p => (
                      <li key={p} className="flex items-center gap-3 text-sm font-bold text-white/50 uppercase tracking-widest">
                        <CheckCircle2 className="text-accent w-4 h-4" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 w-full relative">
                  <div className="relative z-10 p-2 glass-card rounded-[3rem] overflow-hidden aspect-[4/3]">
                    <img 
                      src={node.image} 
                      alt={node.title} 
                      className="w-full h-full object-cover rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-1000" 
                      loading="lazy"
                    />
                  </div>
                  <div className={`absolute -inset-10 bg-accent/10 blur-[100px] -z-0 rounded-full ${i % 2 === 0 ? 'left-auto' : 'right-auto'}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Domain Expertise: The SolveDial Categories */}
      <section className="py-40 px-6 border-y border-border bg-card/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
            <div className="max-w-3xl space-y-6">
              <h2 className="text-4xl md:text-7xl font-bold font-display text-white leading-none">The Diagnostic Matrix.</h2>
              <p className="text-2xl text-text-secondary leading-relaxed">
                We've organized our master library into four primary "Conflict Domains," ensuring you find the exact protocol without scrolling through irrelevant data.
              </p>
            </div>
            <Link to="/library" className="premium-btn py-5 px-12 text-lg">Enter The Vault</Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((cat, i) => (
              <motion.div 
                key={cat.id}
                whileHover={{ y: -15, borderColor: 'var(--color-accent)' }}
                className="glass-card p-12 rounded-[2.5rem] border-white/5 hover:bg-white/[0.03] transition-all duration-700 flex flex-col group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="mb-10 w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    {i === 0 && <Globe size={32} />}
                    {i === 1 && <BarChart3 size={32} />}
                    {i === 2 && <Cpu size={32} />}
                    {i === 3 && <ShieldCheck size={32} />}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-6 font-display tracking-tight">{cat.title}</h3>
                  <p className="text-text-secondary text-lg leading-relaxed mb-10 grow">{cat.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {cat.topics.map(topic => (
                      <span key={topic} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 bg-primary/40 text-accent/80 border border-accent/10 rounded-lg group-hover:bg-accent group-hover:text-white transition-colors">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Authority & Trust: Real-World Diagnostic Results */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-3 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-6xl font-bold font-display text-white leading-none italic">Tested Under <br/> High Pressure.</h2>
                <p className="text-text-secondary text-xl leading-relaxed">
                  Our protocols aren't theoretical. They are forged in high-intensity creator environments where downtime equals major revenue loss. We've battle-tested every manual to ensure it works when the stakes are highest.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="text-5xl font-bold text-accent font-display">50k+</div>
                  <p className="text-xs uppercase font-bold tracking-[0.2em] text-text-secondary">Global Authors</p>
                </div>
                <div className="space-y-2">
                  <div className="text-5xl font-bold text-accent font-display">1M+</div>
                  <p className="text-xs uppercase font-bold tracking-[0.2em] text-text-secondary">Assets Shipped</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
              {[
                { 
                  name: "Julian Thorne", 
                  role: "Digital Infrastructure Lead", 
                  text: "The faceless asset bundles provided by SolveDial weren't just clips; they were a total brand overhaul. Our reach doubled in weeks without any extra filming cost. The fidelity is simply higher than anything else on the market.",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                },
                { 
                  name: "Elena Volkov", 
                  role: "Senior Protocol Architect", 
                  text: "I've never seen technical manuals decoded this clearly. They've bypassed the fluff and given the exact registry keys and terminal commands needed to fix a hardware conflict that stymied our field teams for months.",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                }
              ].map((testi, i) => (
                <div key={i} className="glass-card p-12 rounded-[3rem] text-text-primary flex flex-col hover:border-accent/40 transition-all duration-500 bg-white/[0.02]">
                  <MessageSquare className="text-accent mb-10 w-12 h-12" />
                  <p className="text-2xl font-medium leading-relaxed italic mb-12 grow text-white/90">"{testi.text}"</p>
                  <div className="flex items-center gap-6">
                    <img src={testi.image} alt={testi.name} className="w-16 h-16 rounded-2xl grayscale border border-white/10" />
                    <div>
                      <div className="font-bold text-xl text-white">{testi.name}</div>
                      <div className="text-xs font-bold text-accent uppercase tracking-widest">{testi.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-0 w-2/3 h-2/3 bg-accent/10 blur-[150px] -z-0 rounded-full -translate-x-1/2 -translate-y-1/2" />
      </section>

      {/* 8. FAQ: The Structural Integrity Audit */}
      <section className="py-40 px-6 bg-card/20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-32 space-y-8">
            <h2 className="text-4xl md:text-7xl font-bold font-display text-white">Registry FAQ.</h2>
            <p className="text-xl text-text-secondary italic">Addressing the primary frictional points of the digital sovereign movement.</p>
          </div>
          
          <div className="space-y-8">
            {[
              {
                q: "What makes SolveDial protocols different from free YouTube tutorials?",
                a: "YouTube is built for the attention economy—every video is incentivized to be as long as possible for ad revenue. This results in 'Information Padding.' SolveDial is built for the utility economy. Our manuals are structural documents designed to be skimmed at high speed. We provide the exact terminal commands, code snippets, and diagnostic steps without the 10-minute intro. You pay for the time you save."
              },
              {
                q: "How do I ensure the 250k+ reel bundle isn't saturated by other creators?",
                a: "Saturation is a myth in the attention economy if you apply the 'Asset Transformation' logic. Our bundles act as high-fidelity raw materials. By changing the hook, the color grade, or the audio layout, the same visual node can perform differently in different niches. We provide the structural 'base' that allows you to focus on the high-level branding that actually separates you from the noise."
              },
              {
                q: "Can I actually fix my own electronics using your repair nodes?",
                a: "Yes. Our Repair Nodes are written by certified appliance technicians who have deconstructed the machines themselves. We provide the 'Diagnostic Sequence'—a series of tests that slowly eliminate variables until only the failed component remains. We also provide sources for OEM parts, bypassing the need for expensive, predatory repair services."
              },
              {
                q: "Do your digital assets come with full commercial rights?",
                a: "The majority of our content library includes Master Resell Rights (MRR) or Private Label Rights (PLR). This means your purchase is a business investment. You can use them for your own channels, or you can bundle them and sell them to your own clients, keeping 100% of the profit. We believe in empowering our authors to build their own ecosystems."
              }
            ].map((faq, i) => (
              <details key={i} className="group glass-card rounded-3xl overflow-hidden hover:border-accent transition-all duration-300">
                <summary className="p-10 font-bold text-white flex items-center justify-between cursor-pointer list-none select-none">
                  <span className="text-2xl pr-12 font-display leading-tight">{faq.q}</span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-open:bg-accent group-open:border-accent transition-all">
                    <ChevronRight size={20} className="text-accent group-open:text-white group-open:rotate-90 transition-transform" />
                  </div>
                </summary>
                <div className="px-10 pb-12 text-text-secondary text-xl leading-relaxed pt-6 border-t border-white/5 animate-fade-in">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Protocol: Total System Integration */}
      <section className="py-40 px-6 relative">
        <div className="max-w-6xl mx-auto glass-card p-16 md:p-40 rounded-[5rem] text-center bg-bg/40 backdrop-blur-3xl border-white/10 relative overflow-hidden shadow-3xl">
          <div className="relative z-10 space-y-16">
            <div className="inline-flex items-center gap-4 bg-accent/20 border border-accent/30 px-6 py-2 rounded-full text-[10px] font-bold text-accent uppercase tracking-[0.4em]">Final Diagnostic</div>
            <h2 className="text-6xl md:text-9xl font-bold font-display text-white tracking-tighter leading-[0.85]">
              Claim Your <br/> <span className="text-gradient italic">Territory.</span>
            </h2>
            <p className="text-2xl md:text-3xl text-text-secondary max-w-4xl mx-auto leading-relaxed font-medium">
              The era of guess-work is over. Access the master registry of high-fidelity diagnostic protocols and accelerate your path to digital and mechanical sovereignty.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-8">
              <Link to="/library" className="premium-btn py-7 px-20 text-2xl w-full sm:w-auto">Access Library</Link>
              <Link to="/products" className="px-16 py-7 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold transition-all flex items-center gap-4 text-xl">
                View Products <ArrowRight size={24} />
              </Link>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/20 via-transparent to-highlight/20 blur-[150px] -z-0 opacity-50" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/30 blur-[100px] rounded-full -z-0" />
        </div>
      </section>
    </div>
  );
};
