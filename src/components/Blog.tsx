import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Search, Tag, MessageSquare, Share2, Sparkles, TrendingUp, Cpu, Target, Zap, Shield } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import { Link } from 'react-router-dom';

export const Blog = () => {
  return (
    <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
      {/* Editorial Header */}
      <section className="px-6 mb-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
              Intelligence Stream
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight font-display leading-none">
              Editorial <span className="text-gradient">Insights</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl font-medium leading-relaxed mb-12">
              Deep-dive technical diagnostics, architectural scaling strategies, and the psychology of digital problem-solving.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[150px] -z-10" />
      </section>

      {/* Featured Deep Dive */}
      <section className="px-6 py-24 bg-primary/20 border-y border-border relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4" /> Priority Intelligence
            </div>
            <h2 className="text-5xl font-bold text-white mb-8 tracking-tight font-display leading-tight italic">
              The Architecture of Organic Growth: Why Systems Outperform Luck
            </h2>
            <div className="flex items-center gap-6 text-text-secondary text-xs font-bold uppercase tracking-widest mb-10">
              <div className="flex items-center gap-2 bg-secondary border border-border px-3 py-1 rounded-md"><Calendar className="w-3.5 h-3.5 text-accent" /> May 15, 2024</div>
              <div className="flex items-center gap-2 bg-secondary border border-border px-3 py-1 rounded-md"><Clock className="w-3.5 h-3.5 text-accent" /> 18 Min Read</div>
              <div className="flex items-center gap-2 bg-secondary border border-border px-3 py-1 rounded-md"><Tag className="w-3.5 h-3.5 text-accent" /> Strategy</div>
            </div>
          </div>

          <div className="text-lg text-text-secondary space-y-10 font-medium leading-relaxed italic">
            <p className="leading-relaxed">
              In the current digital ecosystem, "luck" is often mistaken for strategy. We see a creator hit millions of views and assume they have unlocked a secret code. However, at SolveDial, our data suggests a colder reality: <strong className="text-white">Virality is a byproduct of high-fidelity repetition.</strong>
            </p>
            <p className="leading-relaxed">
              When we talk about "solving" content, we are talking about removing the human variables that lead to inconsistency. Most creators fail because they treat content as an art form rather than an engineering challenge. Art requires inspiration—a volatile resource. Engineering requires a protocol—a stable asset. 
            </p>
            
            <div className="p-12 glass-card rounded-[3rem] my-20 relative overflow-hidden">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight font-display">The Decision Bottleneck</h3>
              <p className="text-text-secondary leading-relaxed text-lg mb-8 italic">
                The primary reason you aren't posting 3-5 times a day isn't that you lack ideas; it's that you are exhausted by the thousands of micro-decisions. *What lighting? Is audio clear?* 
              </p>
              <p className="text-accent leading-relaxed text-lg font-bold mb-0">
                Faceless protocols solve this by removing the self-conscious variable. By utilizing pre-verified assets, your only decision is value.
              </p>
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-[80px]" />
            </div>

            <p className="leading-relaxed">
              Every system has a point of failure. Whether it's an HVAC system or vertical video retention, the solution is the same: identify the bottleneck and apply a verified protocol. Our mission is to provide the blueprints so you don't spend years in trial and error.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-highlight/5 blur-[150px] -z-10 translate-y-1/2" />
      </section>

      {/* Blog Listing */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <h2 className="text-4xl font-bold text-white tracking-tight font-display uppercase italic">Latest Reports</h2>
            <div className="flex max-w-md w-full relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-accent transition-colors" />
              <input 
                type="text" 
                placeholder="Search intelligence database..." 
                className="w-full pl-16 pr-6 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:border-accent text-white font-medium transition-all"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <motion.article 
                key={post.id}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl overflow-hidden group border-transparent hover:border-accent transition-all duration-500"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-60" />
                </div>
                <div className="p-12">
                  <div className="flex items-center gap-6 text-[10px] font-bold text-accent uppercase tracking-widest mb-6">
                    <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-6 tracking-tight font-display uppercase italic leading-tight group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-text-secondary font-medium italic mb-10 leading-relaxed text-lg line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:text-accent transition-all group">
                    View Report <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="px-6 py-32">
        <div className="max-w-5xl mx-auto glass-card p-20 rounded-[3rem] text-center border-accent/20 relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-10" />
            <h2 className="text-5xl font-bold mb-8 text-white font-display uppercase italic tracking-tight">Access Protocol</h2>
            <p className="text-xl text-text-secondary mb-12 font-medium leading-relaxed italic max-w-2xl mx-auto">
              Join 35,000+ technical authors who receive weekly diagnostic reports and architecture blueprints. Direct to your endpoint.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="operator@domain.com" 
                className="flex-1 px-8 py-5 rounded-2xl bg-primary/50 border border-border text-white focus:outline-none focus:border-accent font-medium transition-all"
              />
              <button className="premium-btn px-10 py-5 text-sm tracking-widest">
                Initialize
              </button>
            </form>
            <div className="mt-10 flex justify-center gap-8 text-[10px] font-bold text-text-secondary uppercase tracking-widest italic grayscale">
              <div className="flex items-center gap-2"><Target className="w-4 h-4" /> Precision Data</div>
              <div className="flex items-center gap-2"><Zap className="w-4 h-4" /> Zero Noise</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> Secure Protocol</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
