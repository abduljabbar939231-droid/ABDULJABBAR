import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Calendar, Clock, Tag, ArrowLeft, Facebook, Twitter, Linkedin, 
  Share2, ChevronRight, MessageSquare, Bookmark, User, Eye
} from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import { useEffect, useState } from 'react';

export const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.id === id);
  const [shareFullUrl, setShareFullUrl] = useState('');

  useEffect(() => {
    setShareFullUrl(window.location.href);
  }, []);

  if (!post) {
    return (
      <div className="pt-40 pb-32 bg-bg min-h-screen text-center">
        <h2 className="text-4xl font-bold mb-8 text-white">Report Not Found</h2>
        <Link to="/blog" className="premium-btn py-4 px-8">Back to Database</Link>
      </div>
    );
  }

  const shareTitle = encodeURIComponent(post.title);
  const shareLinks = [
    {
      name: 'Facebook',
      icon: <Facebook size={18} />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareFullUrl)}`,
      color: 'hover:bg-[#1877F2]'
    },
    {
      name: 'Twitter',
      icon: <Twitter size={18} />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareFullUrl)}&text=${shareTitle}`,
      color: 'hover:bg-[#1DA1F2]'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin size={18} />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareFullUrl)}`,
      color: 'hover:bg-[#0A66C2]'
    }
  ];

  const handleShare = (url: string) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
      <div className="max-w-4xl mx-auto px-6">
        {/* Navigation Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-text-secondary"
        >
          <Link to="/blog" className="hover:text-accent flex items-center gap-1.5 transition-colors">
            <ArrowLeft size={14} /> Intelligence Registry
          </Link>
          <ChevronRight size={10} className="opacity-30" />
          <span className="text-accent truncate max-w-[200px]">{post.title}</span>
        </motion.div>

        {/* Header Section */}
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex flex-wrap items-center gap-6 text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-8">
              <span className="flex items-center gap-2 bg-secondary/50 border border-border px-3 py-1.5 rounded-lg">
                <Calendar className="w-3.5 h-3.5" /> {post.date}
              </span>
              <span className="flex items-center gap-2 bg-secondary/50 border border-border px-3 py-1.5 rounded-lg">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
              <span className="flex items-center gap-2 bg-secondary/50 border border-border px-3 py-1.5 rounded-lg">
                <Eye className="w-3.5 h-3.5" /> 12.4k Views
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tighter font-display leading-[0.95] italic">
              {post.title}
            </h1>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-8 border-t border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30 text-accent">
                  <User size={24} />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Editorial Desk</div>
                  <div className="text-text-secondary text-[10px] uppercase font-black tracking-widest">Diagnostic Lead</div>
                </div>
              </div>

              {/* SOCIAL SHARING BUTTONS */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary mr-2 flex items-center gap-2">
                  <Share2 className="w-3 h-3" /> Transmit Code:
                </span>
                <div className="flex gap-2">
                  {shareLinks.map((link) => (
                    <motion.button
                      key={link.name}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleShare(link.url)}
                      className={`w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-white hover:border-transparent transition-all cursor-pointer ${link.color}`}
                      title={`Share on ${link.name}`}
                    >
                      {link.icon}
                    </motion.button>
                  ))}
                  <motion.button
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        navigator.clipboard.writeText(shareFullUrl);
                        // Add some toast or notification here if available
                    }}
                    className="w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent transition-all cursor-pointer"
                    title="Copy Link"
                  >
                    <Share2 size={18} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Featured Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative aspect-[16/9] mb-20 rounded-[2.5rem] overflow-hidden border border-border"
        >
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        </motion.div>

        {/* Content Section */}
        <section className="relative">
          <div className="absolute top-0 -left-12 w-1 h-full bg-accent/20 hidden md:block" />
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto prose prose-invert prose-xl prose-accent"
          >
            <div className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed mb-12 italic border-l-4 border-accent pl-8 py-4">
              {post.excerpt}
            </div>

            <div className="text-lg text-text-secondary leading-relaxed space-y-10 font-medium italic">
              {post.content.split('\n\n').map((para, i) => (
                <p key={i} className="hover:text-white transition-colors duration-500">{para}</p>
              ))}
            </div>

            {/* In-article CTA */}
            <div className="my-20 p-12 glass-card rounded-[3rem] border-accent/20 relative overflow-hidden group">
               <div className="relative z-10">
                 <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight font-display italic">Protocol Execution Required</h3>
                 <p className="text-text-secondary mb-10 leading-relaxed italic">
                    Ready to implement high-fidelity faceless strategies? Access the master library of 250k+ assets and blueprints used by 50k+ diagnostic authors.
                 </p>
                 <Link to="/library" className="premium-btn inline-flex items-center gap-3">
                    Access The Vault <ChevronRight size={18} />
                 </Link>
               </div>
               <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 blur-[80px] group-hover:bg-accent/20 transition-all duration-700" />
            </div>

            <div className="text-lg text-text-secondary leading-relaxed space-y-10 font-medium italic">
              <p>
                Conclusion: In the current digital landscape, technical sovereignty is not optional. It is the baseline for survival. Whether you are scaling a multi-million follower presence or troubleshooting a home mechanical failure, the protocol remains the same.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Tags Section */}
        <footer className="mt-24 pt-16 border-t border-border flex flex-wrap items-center justify-between gap-12">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Related Sectors:</span>
            <div className="flex flex-wrap gap-2">
              {['Strategy', 'Diagnostic', 'Architecture', 'Growth'].map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-secondary/50 border border-border text-[10px] font-bold text-white rounded-full uppercase tracking-widest hover:border-accent transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 p-3 bg-secondary rounded-xl border border-border text-text-secondary hover:text-white hover:border-accent transition-all cursor-pointer">
              <Bookmark size={20} />
            </button>
            <button className="flex items-center gap-2 p-3 px-6 bg-secondary rounded-xl border border-border text-text-secondary hover:text-white hover:border-accent transition-all cursor-pointer">
              <MessageSquare size={20} /> <span className="text-xs font-bold uppercase tracking-widest">48 Logs</span>
            </button>
          </div>
        </footer>

        {/* Back to Blog Button */}
        <div className="mt-32 text-center">
            <Link to="/blog" className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.3em] text-text-secondary hover:text-accent transition-all group">
                <ArrowLeft className="group-hover:-translate-x-2 transition-transform" /> Return To Intelligence Base
            </Link>
        </div>
      </div>
      
      {/* Background accents */}
      <div className="fixed top-0 right-0 w-1/3 h-1/2 bg-accent/5 blur-[150px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-1/3 h-1/2 bg-highlight/5 blur-[150px] -z-10 pointer-events-none" />
    </div>
  );
};
