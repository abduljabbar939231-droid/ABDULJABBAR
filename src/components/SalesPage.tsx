import { motion } from 'motion/react';
import { 
  Shield, Sparkles, Zap, FileSearch, DollarSign, 
  TrendingUp, CheckCircle2, ArrowRight, Download,
  ShoppingCart, Award, Star, Settings, Cpu, Flame
} from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';

export const SalesPage = () => {
  const product = DIGITAL_PRODUCTS[0];
  
  return (
    <div className="pt-24 bg-bg min-h-screen text-text-primary">
      {/* Premium Hero */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
              Limited Editorial Release
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight leading-[0.9] font-display uppercase italic text-white">
              The Master <span className="text-gradient">Solver</span> Manual
            </h1>
            <p className="text-2xl text-text-secondary mb-10 font-medium italic leading-relaxed max-w-xl">
              Stop paying for simple repairs. Get the internal troubleshooting workflows used by elite service technicians.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="premium-btn px-12 py-5 text-sm tracking-widest">
                Secure Instant Access — ${product.price}
              </button>
            </div>
            <p className="mt-8 text-text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center gap-3">
              <Shield className="w-4 h-4 text-accent" /> 100% Secure Protocol. Perpetual Updates.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <div className="aspect-[3/4] glass-card p-4 rounded-[3rem] border border-accent/20 backdrop-blur-3xl shadow-2xl skew-y-3 relative group">
              <div className="w-full h-full bg-secondary rounded-[2.5rem] border border-border overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
                  alt="Manual Preview" 
                  className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-bg to-transparent">
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2 text-accent">Vol 1: Mechanical Failures</div>
                  <div className="text-2xl font-bold italic uppercase font-display leading-tight text-white">Household Troubleshooting Masterclass</div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 blur-[40px] rounded-full" />
            </div>
            <div className="absolute inset-0 bg-accent/10 blur-[120px] rounded-full scale-110 -z-10" />
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[150px] -z-10" />
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-primary/20 border-y border-border relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="space-y-12 text-lg text-text-secondary font-medium leading-relaxed italic">
            <h2 className="text-5xl font-bold text-white mb-12 uppercase tracking-tight italic font-display">Architechture of Obsolescence</h2>
            <p>
              The modern consumer is trapped in a cycle of "planned obsolescence" and "locked diagnostics." Major manufacturers have realized that profits are not in the sale, but in recurring service calls. When your system hums at a high frequency, the default protocol is to call a service center. 
            </p>
            <p>
              In 15 years as a mechanical strategist, I discovered a startling reality: <strong className="text-white">85% of household mechanical failures are logical, not physical.</strong> They are sensor blockages, thermal resets, or software loops corrected in under 20 minutes with zero specialized gear.
            </p>
            
            <div className="p-12 glass-card rounded-[3rem] my-20 border-accent/20">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase italic font-display">The "Diagnosis Friction" Bottleneck</h3>
              <p className="text-text-secondary italic mb-0">
                The primary bottleneck for home repair isn't tools; it's a lack of <strong className="text-accent">structural diagnostic architecture</strong>. When an appliance fails, the human brain enters panic. Panic prevents logical evaluation. Our Master Manual provides the "Logic Gates" to bypass panic.
              </p>
            </div>

            <p>
              SolveDial's Master Manual was engineered to dismantle the gatekeeping of technical knowledge. We provide the internal workflows used by high-tier technicians—the same flowcharts they follow on their ruggedized tablets. By mastering these protocols, you aren't just "fixing a machine"; you are regaining autonomy.
            </p>

            <h3 className="text-4xl font-bold text-white mb-10 uppercase tracking-tight italic font-display">The ROI of Intelligence</h3>
            <p>
              Consider the mathematics of a dispatch fee. A standard call is $99 to $150, excluding labor. If a technician spends 5 minutes cleaning a filter, your investment for that "repair" is nearly $200. Our manual costs a fraction of a single dispatch fee. It is a perpetual dividend on your infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-24">
            {[
              { icon: FileSearch, title: "Diagnostic Maps", desc: "Flowcharts that lead you to the root cause in under 5 minutes." },
              { icon: DollarSign, title: "Parts Sourcing", desc: "Direct links to wholesale components—bypass retail markups." },
              { icon: TrendingUp, title: "Efficiency Hacks", desc: "Maintenance rituals that extend appliance life by 5-7 years." }
            ].map((feature, i) => (
              <div key={i} className="text-left group p-10 bg-secondary border border-border rounded-3xl hover:border-accent transition-all">
                <feature.icon className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3 uppercase tracking-tight italic text-white">{feature.title}</h3>
                <p className="text-text-secondary text-sm font-medium italic">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-highlight/5 blur-[150px] -z-10 translate-y-1/2" />
      </section>

      {/* Technical Breakdown Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-square glass-card rounded-[4rem] p-4 group">
                <div className="w-full h-full bg-bg rounded-[3.5rem] flex items-center justify-center relative overflow-hidden border border-border">
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                  <div className="text-center p-12 relative z-10 transition-transform duration-700 group-hover:scale-105">
                    <Cpu className="w-24 h-24 text-accent/10 absolute top-10 left-10" />
                    <Settings className="w-40 h-40 text-accent/5 animate-spin-slow absolute bottom-10 right-10" />
                    <Flame className="w-16 h-16 text-accent mb-8 shadow-[0_0_20px_rgba(37,99,235,0.4)]" />
                    <h3 className="text-3xl font-bold text-white uppercase tracking-[0.2em] mb-6 font-display italic">Volume 1: Thermodynamic Systems</h3>
                    <p className="text-text-secondary italic text-lg font-medium">Comprehensive diagnostic vectors for HVAC and Heat-Exchange protocols.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-5xl font-bold mb-10 tracking-tight uppercase font-display italic text-accent">Deconstructing HVAC Complexity</h2>
              <div className="space-y-8 text-text-secondary font-medium leading-relaxed italic text-lg">
                <p>
                  HVAC systems are the most misunderstood components of a modern residence. Most homeowners view them as "black boxes"—impenetrable systems of refrigerant and electricity. In reality, it is a simple loop of heat exchange governed by three primary variables: Airflow, Pressure, and Temperature.
                </p>
                <p>
                  Our manual deconstructs these variables. We show you how to identify a failing capacitor by sound alone (a $15 part), how to optimize duct pressure, and how to perform precision thermal coil cleaning without risking damage to delicate fins.
                </p>
                <p>
                  Knowledge transforms you from a "customer" into a "steward" of your infrastructure. This is high-fidelity technical empowerment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-primary/20 border-y border-border overflow-hidden relative">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-white mb-8 tracking-tight uppercase font-display italic">The Path to Autonomy</h2>
            <p className="text-xl text-text-secondary font-medium italic">Join thousands of operators who have achieved structural resolution.</p>
          </div>

          <div className="glass-card rounded-[4rem] border-accent/20 p-12 md:p-20 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <h3 className="text-3xl font-bold text-white mb-8 uppercase italic font-display">Capability List</h3>
                <ul className="space-y-6">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <div className="w-6 h-6 rounded-full bg-success/10 border border-success/30 flex items-center justify-center shrink-0 group-hover:bg-success/20 transition-all">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      </div>
                      <span className="font-bold text-text-secondary uppercase tracking-tight text-xs mt-1">{benefit}</span>
                    </li>
                  ))}
                  <li className="flex gap-4 items-start group">
                    <div className="w-6 h-6 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-all">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-bold text-text-secondary uppercase tracking-tight text-xs mt-1">Direct Line to Senior Techs</span>
                  </li>
                </ul>
              </div>
              <div className="bg-bg border border-border rounded-[2.5rem] p-12 text-white text-center relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-4">Priority Launch Access</div>
                  <div className="text-7xl font-bold mb-4 tracking-tighter font-display italic text-gradient">${product.price}</div>
                  <div className="text-sm text-text-secondary line-through mb-10 font-bold opacity-50">$97.00 EST. VALUE</div>
                  <button className="premium-btn w-full py-5 text-sm tracking-widest uppercase">
                    Initialize Protocol
                  </button>
                  <div className="mt-8 flex items-center justify-center gap-3 text-[10px] font-bold text-text-secondary uppercase tracking-widest grayscale opacity-50">
                    <Shield className="w-4 h-4" /> Zero Variable Risk
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-[80px] -z-10 group-hover:bg-accent/20 transition-all duration-700" />
              </div>
            </div>
            <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-accent/5 blur-[150px] -z-10 rounded-full" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-white mb-16 tracking-tight uppercase font-display italic text-center">Protocol FAQ</h2>
          <div className="space-y-4">
            {[
              { q: "Is this suitable for someone with zero mechanical skills?", a: "Precisely. We use 'Logical Scaffolding' to teach you. If you can follow a recipe to boil water, you can use our diagnostic flowcharts. No prior engineering experience is required." },
              { q: "What tools do I actually need?", a: "We prioritize solutions that require standard household tools (screwdriver, pliers, multimeter). If a specialized tool is required, we provide direct wholesale links to acquire it for under $20." },
              { q: "Is this a physical book or digital access?", a: "This is a premium high-fidelity digital manual. You receive instant access to the PDF and the interactive diagnostic portal, compatible with all devices." },
              { q: "How often is the content updated?", a: "Every quarter, we review primary protocols based on new appliance models. You receive these updates for perpetual access, included." }
            ].map((faq, i) => (
              <details key={i} className="group glass-card rounded-2xl border-border overflow-hidden">
                <summary className="p-8 font-bold uppercase italic tracking-widest text-[10px] flex items-center justify-between cursor-pointer list-none text-white hover:text-accent transition-colors">
                  {faq.q}
                  <span className="w-8 h-8 bg-secondary border border-border rounded-lg flex items-center justify-center group-open:rotate-180 transition-transform group-open:border-accent">
                    <ArrowRight className="w-4 h-4 rotate-90 text-accent" />
                  </span>
                </summary>
                <div className="px-8 pb-8 text-text-secondary font-medium italic text-lg leading-relaxed pt-2">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
