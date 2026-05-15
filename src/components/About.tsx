import { motion } from 'motion/react';
import { Shield, Target, Zap, Award, CheckCircle2, ChevronRight, UserCheck, MessageSquare, ArrowRight, Share2, Mail, Users, Star } from 'lucide-react';
import { AUTHOR_BIO } from '../constants';
import { Link } from 'react-router-dom';
import { AboutDetailedContent } from './AboutDetailedContent';

export const About = () => {
  return (
    <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
      {/* Premium Hero */}
      <section className="px-6 mb-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center relative z-10">
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-10">
                The Designer Behind SolveDial
              </div>
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-10 tracking-tight font-display leading-none">
                Meet <span className="text-gradient block">Imran</span>
              </h1>
              <p className="text-2xl text-text-secondary font-medium leading-relaxed mb-12 max-w-xl">
                {AUTHOR_BIO.title}. Bridging the gap between technical complexity and architectural scalability for over a decade.
              </p>
              <div className="flex flex-wrap gap-12">
                {AUTHOR_BIO.stats.map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-5xl font-bold text-white tracking-tight leading-none mb-2 font-display">{stat.split(' ')[0]}</span>
                    <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{stat.split(' ').slice(1).join(' ')}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="aspect-[4/5] glass-card rounded-[3rem] overflow-hidden p-3 relative z-10">
              <img 
                src={AUTHOR_BIO.image} 
                alt="Imran" 
                className="w-full h-full object-cover rounded-[2.5rem] grayscale"
              />
            </div>
            <div className="absolute inset-0 bg-accent/20 blur-[100px] scale-110 -z-10 translate-x-12 translate-y-12" />
          </div>
        </div>
      </section>

      {/* Main Massive Content Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <AboutDetailedContent />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 py-32">
        <div className="max-w-5xl mx-auto p-20 glass-card rounded-[3rem] text-center border-accent/20 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-5xl font-bold mb-8 text-white font-display">Have a Structural Problem?</h2>
            <p className="text-xl text-text-secondary mb-12 max-w-xl mx-auto font-medium leading-relaxed italic">
              Our desk is always open for protocol requests. Reach out if you have a complex failure needing a logic gate.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:support@solvedial.online" className="premium-btn px-12 py-5 text-sm tracking-widest">
                Speak with the Desk
              </a>
              <Link to="/contact" className="px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs text-white border border-border hover:bg-secondary transition-all">
                Registry Channels
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
