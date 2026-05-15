import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ShoppingBag, CheckCircle2, ArrowLeft, Star, Shield, 
  ChevronRight, Info, AlertTriangle, Zap, Download,
  Target, Share2, Mail, ExternalLink, ArrowRight
} from 'lucide-react';
import { BOOKS, AUTHOR_BIO } from '../constants';

export const BookDetail = () => {
  const { id } = useParams();
  const book = BOOKS.find(b => b.id === id);

  if (!book) {
    return (
      <div className="pt-40 pb-32 text-center bg-bg min-h-screen">
        <h1 className="text-4xl font-bold text-white mb-4 font-display">Protocol Not Found</h1>
        <Link to="/library" className="text-accent font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Return to Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-32 bg-bg min-h-screen text-text-primary">
      {/* Header Section */}
      <section className="bg-primary/50 border-b border-border pt-24 pb-40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/library" className="inline-flex items-center gap-2 text-text-secondary font-bold uppercase tracking-widest text-[10px] mb-12 hover:text-white transition-colors">
              <ArrowLeft className="w-3 h-3" /> Back to Catalog
            </Link>
            <div className="inline-flex items-center gap-2 bg-secondary border border-border px-4 py-1 rounded-full text-xs font-bold text-accent mb-8">
              {book.category} Solution
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight font-display text-white">
              {book.title}
            </h1>
            <p className="text-2xl text-text-secondary mb-10 font-medium leading-relaxed">
              {book.subtitle}
            </p>
            <div className="flex flex-wrap gap-8 items-center pt-8 border-t border-border">
              <div>
                <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">Lead Author</div>
                <div className="text-lg font-bold text-white">{AUTHOR_BIO.name}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">Cloud Status</div>
                <div className="text-lg font-bold text-success flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Ready for Deployment
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-video glass-card rounded-2xl p-2 relative z-10 animate-float">
               <img 
                 src={book.image} 
                 alt={book.title} 
                 className="w-full h-full object-cover rounded-xl"
               />
            </div>
            <div className="absolute inset-0 bg-accent/20 blur-[120px] rounded-full scale-110 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="px-6 -mt-20 relative z-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          {/* Left Column: Extensive Content */}
          <div className="lg:col-span-8 glass-card p-12 md:p-20 rounded-3xl">
            <div className="space-y-12">
              <h2 className="text-4xl font-bold text-white mb-10 font-display">Structural Deep Dive</h2>
              <p className="text-xl text-text-secondary leading-relaxed">
                Most people assume their inability to scale is a lack of hard work. In my observations, the truth is far simpler: it is a lack of <strong>repeatable protocols</strong>. 
              </p>
              
              <div className="bg-primary/40 border border-border p-10 rounded-2xl">
                <h3 className="text-2xl font-bold text-white mb-6 font-display flex items-center gap-4">
                  <Target className="w-8 h-8 text-accent" /> The Problem Space
                </h3>
                <p className="text-text-secondary mb-8 leading-relaxed">
                  The {book.id.includes('reels') ? 'content creation' : 'technical troubleshooting'} landscape is designed to keep you in a cycle of reactive decision-making. We provide the <strong>proactive logic</strong> needed to bypass the common failure points.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  {book.benefits.map((benefit, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm font-bold text-white uppercase tracking-tight">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-text-secondary text-lg leading-relaxed space-y-8">
                <h3 className="text-3xl font-bold text-white mb-4 font-display">Verification Protocol</h3>
                <p>{book.fullContent}</p>
                
                <div className="p-8 border-l-2 border-accent bg-accent/5 italic text-text-secondary rounded-r-2xl">
                    <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">Problem Solved:</h4>
                    {book.problemSolved}
                </div>

                <p>
                  At SolveDial, we prioritize "Low Friction Scaling." This means that every step in our guides is engineered to require the least amount of willpower from the user. 
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Quick Actions */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-32">
              <div className="glass-card p-10 rounded-3xl overflow-hidden relative group border-accent/20">
                <div className="relative z-10">
                  <div className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-6">Digital Access Key</div>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-6xl font-bold text-white font-display">{book.price}</span>
                    <span className="text-xl text-text-secondary line-through">{book.mrp}</span>
                  </div>
                  <p className="text-text-secondary text-sm mb-10 leading-relaxed">
                    Includes lifetime updates, high-fidelity source files, and direct author support.
                  </p>
                  
                  <a 
                    href={book.amazonUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="premium-btn w-full flex items-center justify-center gap-3"
                  >
                    Deploy Protocol <ExternalLink className="w-5 h-5" />
                  </a>
                  
                  <div className="mt-10 space-y-4 pt-8 border-t border-border">
                    <div className="flex items-center gap-4 text-xs font-bold text-text-secondary uppercase tracking-widest">
                      <Shield className="w-4 h-4 text-success" /> Encrypted Transaction
                    </div>
                    <div className="flex items-center gap-4 text-xs font-bold text-text-secondary uppercase tracking-widest">
                      <Download className="w-4 h-4 text-accent" /> Cloud Storage Access
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 blur-[60px]" />
              </div>

              {/* Author Preview Card */}
              <div className="glass-card p-10 rounded-3xl">
                <div className="flex items-center gap-6 mb-8">
                  <img src={AUTHOR_BIO.image} className="w-16 h-16 rounded-xl object-cover" alt={AUTHOR_BIO.name} />
                  <div>
                    <div className="text-lg font-bold text-white leading-tight font-display">{AUTHOR_BIO.name}</div>
                    <div className="text-[10px] font-bold text-accent uppercase tracking-widest leading-tight mt-1">Lead Architect</div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary font-medium leading-relaxed mb-8">
                  "Every asset in this library is something I personally use to scale my business. Precision first."
                </p>
                <Link to="/about" className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 hover:text-accent transition-colors">
                  Author Protocol <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
