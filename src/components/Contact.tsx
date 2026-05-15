import { motion } from 'motion/react';
import { Mail, MessageSquare, MapPin, Phone, Send, Shield, Clock, Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Contact = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Technical Infrastructure Support',
    message: '',
    honeypot: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      setError("Critical nodes missing: Please input name, email, and bottleneck data.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Transmission failed.");
      }

      // Success -> Redirect to Thank You page
      navigate('/thank-you');
    } catch (err) {
      setError(err instanceof Error ? err.message : "Structural error in transmission.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-32 bg-bg min-h-screen text-text-primary">
      <section className="px-6 mb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
                Registry Channels
              </div>
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight font-display leading-none">
                Connect with <span className="text-gradient">Registry</span>
              </h1>
              <p className="text-xl text-text-secondary font-medium leading-relaxed mb-12 max-w-xl">
                Have a technical bottleneck that needs a structural solution? Our desk is open for professional consultation and protocol deployment.
              </p>

              <div className="grid sm:grid-cols-2 gap-10">
                <a href="mailto:support@solvedial.online" className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-secondary border border-border rounded-xl flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">Technical Core</h3>
                    <p className="text-xl font-bold text-white group-hover:text-accent transition-colors">support@solvedial.online</p>
                  </div>
                </a>
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-secondary border border-border rounded-xl flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                    <MessageSquare className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">WhatsApp Hub</h3>
                    <p className="text-xl font-bold text-white group-hover:text-accent transition-colors">+91 Secure Line</p>
                  </div>
                </a>
                <a href="tel:+91XXXXXXXXXX" className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-secondary border border-border rounded-xl flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">Direct Audio</h3>
                    <p className="text-xl font-bold text-white group-hover:text-accent transition-colors">Voice Sync Available</p>
                  </div>
                </a>
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-secondary border border-border rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">Sync Frequency</h3>
                    <p className="text-xl font-bold text-white">Within 24 Node Cycles</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-12 md:p-16 rounded-3xl relative overflow-hidden"
            >
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-10 tracking-tight font-display">Submission Portal</h2>
                <form className="space-y-8" onSubmit={handleSubmit}>
                  {/* Honeypot */}
                  <input 
                    type="text" 
                    name="honeypot" 
                    className="hidden" 
                    value={formData.honeypot} 
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Operator Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Protocol" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-primary/50 border border-border rounded-xl px-6 py-4 focus:outline-none focus:border-accent text-white font-medium transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Comm Link</label>
                      <input 
                        type="email" 
                        required
                        placeholder="node@domain.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-primary/50 border border-border rounded-xl px-6 py-4 focus:outline-none focus:border-accent text-white font-medium transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Protocol Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full bg-primary/50 border border-border rounded-xl px-6 py-4 focus:outline-none focus:border-accent text-white font-medium transition-all appearance-none cursor-pointer"
                    >
                      <option>Technical Infrastructure Support</option>
                      <option>Asset Scaling Strategy</option>
                      <option>System Diagnostic Help</option>
                      <option>General Structural Problem</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Bottleneck Data</label>
                    <textarea 
                      rows={5} 
                      required
                      placeholder="Input complexity parameters..." 
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-primary/50 border border-border rounded-xl px-6 py-4 focus:outline-none focus:border-accent text-white font-medium transition-all resize-none"
                    ></textarea>
                  </div>

                  {error && (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-500 text-sm font-bold bg-red-500/10 p-4 rounded-xl border border-red-500/20"
                    >
                      {error}
                    </motion.p>
                  )}

                  <button 
                    disabled={loading}
                    className="premium-btn w-full flex items-center justify-center gap-4 text-xs tracking-widest disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Initialize Transmission"} <Send className="w-5 h-5" />
                  </button>
                </form>
                <div className="mt-10 flex items-center justify-center gap-6 text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">
                  <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-success" /> Secure Socket</div>
                  <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" /> Filter Protected</div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            </motion.div>
          </div>
        </div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 blur-[150px] -z-0" />
      </section>

      {/* Philosophy Section */}
      <section className="px-6 py-24 bg-primary/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8 tracking-tight font-display">Resolution Manifesto</h2>
          <p className="text-xl text-text-secondary font-medium leading-relaxed italic mb-12">
            Every transmission is analyzed by a specialist. We prioritize structural integrity over automated noise.
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-accent uppercase tracking-widest">Cycle 01</h3>
              <h4 className="text-lg font-bold text-white font-display">Ingestion</h4>
              <p className="text-text-secondary text-sm">Global receipt and initial diagnostic categorization.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-accent uppercase tracking-widest">Cycle 02</h3>
              <h4 className="text-lg font-bold text-white font-display">Optimization</h4>
              <p className="text-text-secondary text-sm">Analysts evaluate core failure points of your bottleneck.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-accent uppercase tracking-widest">Cycle 03</h3>
              <h4 className="text-lg font-bold text-white font-display">Resolution</h4>
              <p className="text-text-secondary text-sm">Strategic advice or resource mapping deployed to endpoint.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
