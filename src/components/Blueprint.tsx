import { motion } from 'motion/react';
import { 
  Zap, Cpu, Settings, Lock, Shield, UserCheck, 
  Target, BarChart3, Workflow, Database, Layers, Sparkles,
  Link as LinkIcon, Download, CheckCircle2, MessageSquare,
  Flame, DollarSign, TrendingUp, ChevronRight, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, LEAD_MAGNETS, BRAND_FOUNDATION, MASTER_ARTICLE_FRAMEWORK } from '../constants';

import { BlueprintDetailedContent } from './BlueprintDetailedContent';

export const Blueprint = () => (
  <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
    <div className="max-w-7xl mx-auto px-6">
      {/* SECTION 1: ARCHITECTURAL OVERVIEW */}
      <section className="mb-40 min-h-[70vh] flex flex-col justify-center relative">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl relative z-10"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px w-20 bg-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-text-secondary">System Documentation v4.0</span>
          </div>
          <h1 className="text-8xl md:text-[10rem] font-bold text-white mb-10 tracking-tight leading-[0.85] font-display">
            The <span className="text-gradient">SolveDial</span> <br/>Blueprint
          </h1>
          <p className="text-2xl md:text-3xl text-text-secondary font-medium leading-relaxed mb-16 max-w-3xl">
            A comprehensive deconstruction of our high-fidelity digital infrastructure, architecture protocols, and conversion-optimized growth systems.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-3 bg-secondary border border-border px-8 py-4 rounded-2xl">
              <Shield className="w-5 h-5 text-success" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Structural Integrity Locked</span>
            </div>
            <div className="flex items-center gap-3 bg-secondary border border-border px-8 py-4 rounded-2xl">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Core Web Vitals Verified</span>
            </div>
          </div>
        </motion.div>
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] -z-0 translate-x-1/2 -translate-y-1/2" />
      </section>

      {/* Massive Detailed Content Section */}
      <section className="mb-40">
        <BlueprintDetailedContent />
      </section>

      {/* SECTION 2: BRAND FOUNDATION */}
      <section className="mb-40 border-t border-border pt-16">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 lg:col-span-3 sticky top-24 h-fit">
            <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-accent">01. Foundation</h2>
            <p className="text-white text-2xl font-bold font-display italic">Mission & Position</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="p-12 glass-card rounded-3xl group hover:border-accent transition-all duration-500">
                <Target className="w-12 h-12 mb-8 text-accent group-hover:scale-110 transition-transform" />
                <h4 className="font-bold uppercase tracking-widest text-[10px] mb-4 text-text-secondary italic">Core Positioning</h4>
                <p className="text-xl font-bold text-white font-display leading-relaxed">{BRAND_FOUNDATION.positioning}</p>
              </div>
              <div className="p-12 glass-card rounded-3xl group hover:border-accent transition-all duration-500">
                <Sparkles className="w-12 h-12 mb-8 text-accent group-hover:scale-110 transition-transform" />
                <h4 className="font-bold uppercase tracking-widest text-[10px] mb-4 text-text-secondary italic">Main Mission</h4>
                <p className="text-xl font-bold text-white font-display leading-relaxed">{BRAND_FOUNDATION.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VISUAL SYMMETRY */}
      <section className="mb-40 border-t border-border pt-16">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 lg:col-span-3 sticky top-24 h-fit">
            <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-accent">02. Visual Symmetry</h2>
            <p className="text-white text-2xl font-bold font-display italic">UI/UX Standards</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="p-16 glass-card rounded-[3rem] overflow-hidden relative group">
              <div className="relative z-10 grid sm:grid-cols-3 gap-12 text-center">
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-secondary border border-border rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all">
                    <Layers className="w-10 h-10 text-accent" />
                  </div>
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-white">Hierarchy</h4>
                  <p className="text-text-secondary text-xs font-medium italic">Structural depth created through intentional layering and contrast.</p>
                </div>
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-secondary border border-border rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all">
                    <Workflow className="w-10 h-10 text-accent" />
                  </div>
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-white">Flow</h4>
                  <p className="text-text-secondary text-xs font-medium italic">Mathematical spacing logic based on 8px grid system.</p>
                </div>
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-secondary border border-border rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all">
                    <Cpu className="w-10 h-10 text-accent" />
                  </div>
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-white">Scale</h4>
                  <p className="text-text-secondary text-xs font-medium italic">Dynamic layout adaptations for all viewport breakpoints.</p>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-accent/5 blur-[150px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: EDITORIAL PROTOCOL */}
      <section className="mb-40 border-t border-border pt-16">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 lg:col-span-3 sticky top-24 h-fit">
            <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-accent">03. Protocol</h2>
            <p className="text-white text-2xl font-bold font-display italic">Editorial Engineering</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="glass-card rounded-[3rem] p-16">
               <div className="grid sm:grid-cols-3 gap-12 mb-16">
                 {MASTER_ARTICLE_FRAMEWORK.sections.map((section, i) => (
                   <div key={i} className="text-center group">
                     <div className="text-5xl font-bold text-secondary mb-6 font-display group-hover:text-accent/20 transition-colors">0{i+1}</div>
                     <h4 className="font-bold text-white mb-4 uppercase text-[11px] tracking-widest">{section.name}</h4>
                     <p className="text-text-secondary text-xs font-medium italic">{section.focus}</p>
                   </div>
                 ))}
               </div>
               <div className="p-10 bg-secondary border border-border rounded-2xl flex items-center justify-center text-accent uppercase font-bold tracking-widest text-[11px]">
                 Master Word Count: {MASTER_ARTICLE_FRAMEWORK.total_words} Node Tokens
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONVERSION ECOSYSTEM */}
      <section className="mb-40 border-t border-border pt-16">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 lg:col-span-3 sticky top-24 h-fit">
            <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-accent">04. Ecosystem</h2>
            <p className="text-white text-2xl font-bold font-display italic">Growth Logic</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="glass-card p-12 rounded-[3.5rem] relative flex flex-col justify-between overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-accent mb-6">Lead Capture</h4>
                  <h2 className="text-4xl font-bold text-white font-display italic mb-8 tracking-tight italic">{LEAD_MAGNETS[0].title}</h2>
                  <p className="text-text-secondary font-medium italic mb-10 leading-relaxed">{LEAD_MAGNETS[0].description}</p>
                </div>
                <div className="premium-btn text-white p-4 rounded-xl text-center text-[10px] font-bold uppercase tracking-widest relative z-10">
                  {LEAD_MAGNETS[0].cta}
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors" />
              </div>
              <div className="glass-card p-12 rounded-[3.5rem] flex flex-col justify-center">
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-text-secondary mb-8 italic">Automation Pipeline</h4>
                <ol className="space-y-6 text-sm font-medium italic text-text-secondary">
                  <li className="flex gap-4"><CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> Trigger Signal (10s exit-intent)</li>
                  <li className="flex gap-4"><CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> Multi-Step Sync Workflow</li>
                  <li className="flex gap-4"><CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> Binary Payload Delivery</li>
                  <li className="flex gap-4"><CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> 7-Day Protocol Integration</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TRUST FRAMEWORK */}
      <section className="mb-40 border-t border-border pt-16">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 lg:col-span-3 sticky top-24 h-fit">
            <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-accent">05. Trust</h2>
            <p className="text-white text-2xl font-bold font-display italic">Editorial Standards</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-10 glass-card rounded-3xl group hover:border-accent transition-all duration-500">
                <Shield className="w-10 h-10 mb-6 text-accent group-hover:scale-110 transition-transform" />
                <h4 className="font-bold uppercase text-[10px] tracking-widest mb-4 text-white">AdSense Sync</h4>
                <p className="text-xs text-text-secondary font-medium italic leading-relaxed">Strict compliance with publisher policies to ensure long-term ecosystem stability.</p>
              </div>
              <div className="p-10 glass-card rounded-3xl group hover:border-accent transition-all duration-500">
                <Lock className="w-10 h-10 mb-6 text-accent group-hover:scale-110 transition-transform" />
                <h4 className="font-bold uppercase text-[10px] tracking-widest mb-4 text-white">Privacy Node</h4>
                <p className="text-xs text-text-secondary font-medium italic leading-relaxed">Transparent data handling protocols and ethical lead generation practices.</p>
              </div>
              <div className="p-10 glass-card rounded-3xl group hover:border-accent transition-all duration-500">
                <UserCheck className="w-10 h-10 mb-6 text-accent group-hover:scale-110 transition-transform" />
                <h4 className="font-bold uppercase text-[10px] tracking-widest mb-4 text-white">Authority</h4>
                <p className="text-xs text-text-secondary font-medium italic leading-relaxed">Every asset is biographically attributed to verified technical experts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center pt-20">
        <h2 className="text-4xl font-bold text-white mb-10 tracking-tight font-display uppercase italic">Architecture Complete.</h2>
        <Link to="/library" className="premium-btn px-16 py-6 text-sm tracking-[0.2em] inline-flex items-center gap-4">
          Visit Master Library <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  </div>
);
