import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, BookOpen, ArrowRight, ChevronRight, ShoppingBag, 
  Search, Shield, Users, Mail, Share2, Facebook, Twitter, Instagram,
  Youtube, Linkedin
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BOOKS, AUTHOR_BIO, BLOG_POSTS, HOME_CONTENT, TESTIMONIALS, SHOP_URL, CATEGORIES 
} from './constants.ts';

// Components
import { Library } from './components/Library';
import { BookDetail } from './components/BookDetail';
import { Blog } from './components/Blog';
import { BlogDetail } from './components/BlogDetail';
import { About } from './components/About';
import { SalesPage } from './components/SalesPage';
import { Products } from './components/Products';
import { Blueprint } from './components/Blueprint';
import { Contact } from './components/Contact';
import { Reviews } from './components/Reviews';
import { Comparisons } from './components/Comparisons';
import { BestPicks } from './components/BestPicks';
import { Deals } from './components/Deals';
import { Category } from './components/Category';
import { DiagnosticSolver } from './components/DiagnosticSolver';
import { HomeDeepContent } from './components/HomeDeepContent';
import { AmazonDealsPage } from './components/AmazonDealsPage';
import { ThankYou } from './components/ThankYou';
import { NotFound } from './components/NotFound';
import MultiToolPlatform from './components/MultiToolPlatform';
import { PRIVACY_POLICY, DISCLAIMER, TERMS, DISCLOSURE } from './legal_constants';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Core UI Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Library', path: '/library' },
    { name: 'Products', path: '/products' },
    { name: 'Best Picks', path: '/best-picks' },
    { name: 'Deals', path: '/deals' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Comparisons', path: '/comparisons' },
    { name: 'Solver', path: '/solver' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Tools', path: '/tools' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-bg/80 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center transition-all group-hover:rotate-12 group-hover:bg-highlight">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white font-display">SolveDial</span>
            <span className="text-[10px] font-medium text-accent uppercase tracking-[0.2em] leading-none">Diagnostic Protocol</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-4">
          <div className="flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to={link.path}
                  className={`text-[10px] xl:text-[13px] font-bold transition-all relative group py-2 px-1.5 xl:px-3 rounded-lg ${
                    location.pathname === link.path 
                      ? 'text-accent bg-accent/10 shadow-[0_0_15px_rgba(37,99,235,0.1)]' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                  <motion.span 
                    className={`absolute -bottom-1 left-1.5 xl:left-3 h-0.5 bg-accent transition-all duration-300 rounded-full ${
                      location.pathname === link.path ? 'w-[calc(100%-12px)] xl:w-[calc(100%-24px)] opacity-100' : 'w-0 opacity-0 group-hover:w-[calc(100%-12px)] xl:group-hover:w-[calc(100%-24px)] group-hover:opacity-100'
                    }`} 
                  />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="flex items-center gap-2 xl:gap-4 ml-1 xl:ml-2">
            <button className="p-1 px-2 text-text-secondary hover:text-white transition-colors cursor-pointer" aria-label="Search">
              <Search size={16} />
            </button>
            <div className="h-6 w-[1px] bg-border/50" />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link to="/library" className="premium-btn py-2 xl:py-2.5 px-3 xl:px-6 text-[9px] xl:text-xs uppercase tracking-widest font-black whitespace-nowrap">
                Vault Access
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Mobile Trigger */}
        <button className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 bg-bg z-[100] flex flex-col p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <BookOpen className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white font-display">SolveDial</span>
              </Link>
              <button onClick={() => setIsOpen(false)} className="text-white p-2">
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-4 overflow-y-auto pb-20">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-3xl font-black italic tracking-tighter transition-all py-2 ${location.pathname === link.path ? 'text-accent pl-4 border-l-4 border-accent' : 'text-text-secondary hover:text-white hover:pl-2'}`}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/library"
                onClick={() => setIsOpen(false)}
                className="premium-btn w-full mt-8 py-6 text-xl"
              >
                Access The Vault
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-primary/50 border-t border-border pt-32 pb-20 px-6 text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid md:grid-cols-5 gap-16 mb-24">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center transition-all group-hover:rotate-12">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight font-display">SolveDial</span>
              <span className="text-xs font-medium text-accent uppercase tracking-widest mt-1">Sovereign Knowledge Ecosystem</span>
            </div>
          </Link>
          <p className="text-text-secondary text-lg max-w-md leading-relaxed pr-8">
            The definitive resource for high-fidelity technical manuals, faceless reel assets, and diagnostic architectural frameworks. Built for authors, by authors.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold uppercase tracking-widest text-accent text-xs mb-8">Navigation</h4>
          <ul className="space-y-4 text-text-secondary text-sm">
            <li><Link to="/library" className="hover:text-white transition-colors">Master Library</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">Digital Vault</Link></li>
            <li><Link to="/deals" className="hover:text-white transition-colors">Amazon Nodes</Link></li>
            <li><Link to="/best-picks" className="hover:text-white transition-colors">Daily Picks</Link></li>
            <li><Link to="/solver" className="hover:text-white transition-colors">AI Diagnostics</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-accent text-xs mb-8">Editorial</h4>
          <ul className="space-y-4 text-text-secondary text-sm">
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog Registry</Link></li>
            <li><Link to="/reviews" className="hover:text-white transition-colors">Deep Reviews</Link></li>
            <li><Link to="/comparisons" className="hover:text-white transition-colors">Comparisons</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">The Desk</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Transmissions</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold uppercase tracking-widest text-accent text-xs mb-8">Registry Protocol</h4>
          <ul className="space-y-4 text-text-secondary text-sm">
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Node</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Ops</Link></li>
            <li><Link to="/disclosure" className="hover:text-white transition-colors">Affiliate Link Protocol</Link></li>
            <li><Link to="/disclaimer" className="hover:text-white transition-colors">Legal Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-border gap-8">
        <div className="text-xs text-text-secondary">
          © {new Date().getFullYear()} SolveDial Digital Laboratory. High-fidelity systems for modern creators.
        </div>
        <div className="flex gap-6">
          <a href="https://facebook.com/solvedial" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-white transition-colors"><Facebook size={20} /></a>
          <a href="https://instagram.com/solvedial" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="https://youtube.com/@solvedial" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-white transition-colors"><Youtube size={20} /></a>
          <a href="https://linkedin.com/company/solvedial" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-white transition-colors"><Linkedin size={20} /></a>
        </div>
      </div>
    </div>
    <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-accent/5 blur-[150px] -z-0 rounded-full translate-x-1/2 -translate-y-1/2" />
  </footer>
);

const LeadMagnet = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('solveDial_leadMagnet');
    if (!hasSeen) {
      const timer = setTimeout(() => setIsVisible(true), 10000); // 10s delay
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setIsVisible(false);
    sessionStorage.setItem('solveDial_leadMagnet', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
           initial={{ opacity: 0, y: 50, scale: 0.9 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           exit={{ opacity: 0, y: 50, scale: 0.9 }}
           className="fixed bottom-10 right-6 md:right-10 z-[100] max-w-sm w-[90vw]"
        >
          <div className="glass-card rounded-3xl p-10 relative overflow-hidden group">
            <button onClick={close} className="absolute top-6 right-6 text-text-secondary hover:text-white transition-colors"><X size={20}/></button>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-accent/20">
                <ShoppingBag className="text-white w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight leading-none font-display">Master the Ecosystem.</h3>
              <p className="text-text-secondary mb-8 leading-relaxed">Download our 45-point checklist for digital author sovereignty. Scale your territory without technical friction.</p>
              <button className="premium-btn w-full">Get The Checklist</button>
            </div>
            <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full -z-0 translate-y-1/2" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Page Components ---

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-bg">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/20 blur-[120px] rounded-full -z-0" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-highlight/10 blur-[100px] rounded-full -z-0" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center lg:text-left grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary border border-border px-4 py-1.5 rounded-full text-xs font-bold text-accent mb-8">
              <Users className="w-4 h-4" /> Trusted by 50k+ Diagnostic Authors
            </div>
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] tracking-tight text-white mb-8 font-display">
              Resolve. <br/>
              <span className="text-gradient">Scale.</span> <br/>
              Sovereign.
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0">
              High-fidelity architecture for the modern digital creator. Bypassing technical bottlenecks with precision-engineered literature and assets.
            </p>
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <Link to="/library" className="premium-btn py-5 px-12 text-base flex items-center gap-3 group">
                Explore The Library <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#protocol" className="px-12 py-5 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-white font-bold transition-all inline-block">
                The Protocol
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 p-4 animate-float">
               <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800" alt="SaaS Preview" className="rounded-2xl shadow-2xl border border-border" />
               <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-2xl">
                  <div className="text-4xl font-bold text-white mb-1 font-display">100k+</div>
                  <div className="text-xs font-bold text-text-secondary uppercase tracking-widest">Assets Delivered</div>
               </div>
               <div className="absolute -top-10 -right-10 glass-card p-8 rounded-2xl">
                  <Shield className="w-10 h-10 mb-4 text-accent" />
                  <div className="text-xs font-bold text-text-secondary uppercase tracking-widest">Verified Systems</div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-primary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {['TechWorld', 'SaaSWeekly', 'CreatorHub', 'DiagnosticPro', 'AuthorSilo'].map(brand => (
              <span key={brand} className="text-2xl font-bold tracking-tighter text-white font-display">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2-9 Deep Specialized Content Section */}
      <HomeDeepContent />
    </div>
  );
};

const LegalPage = ({ title, content }: { title: string, content: string }) => (
  <div className="pt-40 pb-32 bg-bg min-h-screen text-text-primary">
    <div className="max-w-4xl mx-auto px-6 relative">
      <h1 className="text-5xl md:text-6xl font-bold mb-12 tracking-tight uppercase italic font-display leading-none text-white">{title}</h1>
      <div className="prose prose-invert prose-xl font-medium italic text-text-secondary leading-normal max-w-none space-y-10">
        {content.split('\n\n').map((para, i) => (
          <p key={i} className="leading-relaxed border-l-2 border-border pl-8 hover:border-accent transition-colors duration-500">{para}</p>
        ))}
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -z-0" />
    </div>
  </div>
);

// --- Root Application ---

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-bg text-text-primary selection:bg-accent selection:text-white font-sans tracking-tight antialiased">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/blueprint" element={<Blueprint />} />
            <Route path="/products" element={<Products />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/comparisons" element={<Comparisons />} />
            <Route path="/best-picks" element={<BestPicks />} />
            <Route path="/deals" element={<AmazonDealsPage />} />
            <Route path="/tools" element={<MultiToolPlatform />} />
            <Route path="/master-manual" element={<SalesPage />} />
            <Route path="/privacy" element={<LegalPage title="Privacy Policy" content={PRIVACY_POLICY} />} />
            <Route path="/disclaimer" element={<LegalPage title="Disclaimer" content={DISCLAIMER} />} />
            <Route path="/terms" element={<LegalPage title="Terms & Conditions" content={TERMS} />} />
            <Route path="/disclosure" element={<LegalPage title="Affiliate Disclosure" content={DISCLOSURE} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/category/:id" element={<Category />} />
            <Route path="/solver" element={<DiagnosticSolver />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <LeadMagnet />
      </div>
    </BrowserRouter>
  );
}
