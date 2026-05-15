import { motion } from 'motion/react';
import { Shield, Book, Zap, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-brand-dark/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm transition-transform group-hover:rotate-45">
              <div className="w-4 h-4 bg-black rotate-45"></div>
            </div>
            <span className="serif-heading text-2xl font-bold tracking-tighter">SOLVEDIAL</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-8">
            <NavLink label="Master Library" />
            <NavLink label="Blueprints" />
            <NavLink label="Diagnostics" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center border-b border-white/10 px-2 py-1 gap-2 focus-within:border-brand-accent transition-colors">
            <Search size={14} className="text-white/30" />
            <input 
              type="text" 
              placeholder="System search..." 
              className="bg-transparent border-none outline-none text-[10px] font-mono uppercase tracking-widest w-32 focus:w-48 transition-all placeholder:text-white/20"
            />
          </div>
          <button className="px-5 py-2 border border-white/20 text-[10px] uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-colors">
            Access Terminal
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ label }: { label: string }) {
  return (
    <a href="#" className="mono-label text-white/40 hover:text-white transition-opacity">
      {label}
    </a>
  );
}
