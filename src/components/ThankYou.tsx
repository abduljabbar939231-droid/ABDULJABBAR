import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ThankYou = () => {
  return (
    <div className="pt-40 pb-32 bg-bg min-h-screen flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center space-y-12"
      >
        <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-12">
          <CheckCircle2 className="w-12 h-12 text-accent" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold font-display text-white italic tracking-tighter leading-none">
          Transmission <br/><span className="text-gradient">Accepted.</span>
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary leading-relaxed font-medium italic">
          Your diagnostic bottleneck data has been successfully ingested into the Registry Core. Our technical specialists will analyze the parameters and respond within 24 node cycles.
        </p>
        <div className="pt-8">
          <Link to="/" className="premium-btn py-5 px-12 text-base inline-flex items-center gap-3 group">
            Return to Command Center <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
