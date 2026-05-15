import { motion } from 'motion/react';
import { Mail, Instagram, Twitter, Github, ChevronUp, Zap } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-32 pb-12 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
                <div className="w-4 h-4 bg-black rotate-45"></div>
              </div>
              <span className="serif-heading text-2xl font-bold tracking-tighter">SOLVEDIAL</span>
            </div>
            <p className="mono-label text-[9px] text-white/30 leading-relaxed max-w-xs">
              SolveDial is the premier master library for high-fidelity technical manuals and faceless content blueprints. Precision-engineered solutions for the modern digital era.
            </p>
          </div>

          <div>
            <h4 className="mono-label text-white/20 mb-8">Navigation</h4>
            <ul className="space-y-4">
              <FooterLink label="Master Library" />
              <FooterLink label="Blueprints" />
              <FooterLink label="Archive" />
            </ul>
          </div>

          <div>
            <h4 className="mono-label text-white/20 mb-8">Status</h4>
            <ul className="space-y-4 font-mono text-[10px] uppercase opacity-40">
              <li>Active Cycles: 8.4M</li>
              <li>Latency: 14ms</li>
              <li>Nodes: 2.1k</li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="mono-label text-brand-accent">Transmission</h4>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Operational email" 
                className="bg-transparent border-none outline-none text-[10px] font-mono uppercase tracking-widest flex-1"
              />
              <button className="text-white/40 hover:text-white transition-colors">
                <Zap size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end text-[9px] uppercase tracking-[0.3em] font-mono opacity-20">
          <div>© SOLVEDIAL ONLINE // ALL RIGHTS RESERVED</div>
          <div>52.5200° N, 13.4050° E</div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a href={href} className="w-10 h-10 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center text-white/40 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all">
      {icon}
    </a>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <a href="#" className="text-xs text-white/60 hover:text-brand-cyan transition-colors flex items-center gap-2 group">
        <span className="w-1.5 h-1.5 rounded-full border border-white/20 group-hover:bg-brand-cyan group-hover:border-brand-cyan transition-all" />
        {label}
      </a>
    </li>
  );
}
