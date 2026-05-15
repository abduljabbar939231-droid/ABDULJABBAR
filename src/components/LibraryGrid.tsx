import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS, type Asset } from '../constants';
import { ChevronRight, Lock, ExternalLink, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export default function LibraryGrid() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [filter, setFilter] = useState<'all' | 'manual' | 'blueprint' | 'repair' | 'finance' | 'advocacy'>('all');

  const filteredAssets = filter === 'all' 
    ? ASSETS 
    : ASSETS.filter(a => a.category === filter);

  return (
    <section className="max-w-7xl mx-auto px-6 py-32 border-t border-white/5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
        <div>
          <h2 className="mono-label text-brand-accent mb-4 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-brand-accent" />
            Master Catalog
          </h2>
          <h3 className="text-5xl serif-heading">Structured Assets</h3>
        </div>

        <div className="flex flex-wrap border border-white/5 self-start">
          {['all', 'manual', 'blueprint', 'repair', 'finance', 'advocacy'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-6 py-3 mono-label text-[9px] transition-all border-r border-white/5 last:border-r-0",
                filter === f ? "bg-white text-black" : "text-white/30 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredAssets.map((asset, i) => (
          <AssetCard 
            key={asset.id} 
            asset={asset} 
            index={i} 
            onClick={() => setSelectedAsset(asset)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedAsset && (
          <AssetModal asset={selectedAsset} onClose={() => setSelectedAsset(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function AssetCard({ asset, index, onClick }: { asset: Asset, index: number, onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="group relative h-[380px] glass-card p-8 flex flex-col justify-between cursor-pointer hover:bg-white/[0.05] transition-all duration-500"
    >
      <div>
        <div className="w-10 h-[2px] bg-brand-accent mb-6 transform transition-all group-hover:w-full duration-500" />
        <p className="mono-label text-white/30 mb-2">Volume 0{index + 1}</p>
        <h4 className="text-3xl serif-heading tracking-tight leading-tight group-hover:text-brand-accent transition-colors">
          {asset.title.split(' ').map((word, i) => i === 0 ? <span key={i}>{word}<br/></span> : word + ' ')}
        </h4>
      </div>

      <div className="space-y-4">
        <p className="text-sm opacity-40 leading-relaxed line-clamp-2">
          {asset.description}
        </p>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="mono-label text-[9px]">Open Asset</span>
          <ChevronRight size={12} className="text-brand-accent" />
        </div>
      </div>

      {asset.premium && (
        <Lock size={12} className="absolute top-8 right-8 text-white/20" />
      )}
    </motion.div>
  );
}

function AssetModal({ asset, onClose }: { asset: Asset, onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-20">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-dark/95 backdrop-blur-xl"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl max-h-full bg-brand-dark border border-white/10 rounded-xl overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-brand-accent uppercase tracking-widest">
              Asset ID: {asset.id}
            </span>
            <div className="h-4 w-[1px] bg-white/10" />
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
              Imran Precision Eng.
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-4 tracking-tight leading-none">{asset.title}</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {asset.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-white/40 uppercase border border-white/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-lg text-white/80 leading-relaxed italic border-l-2 border-brand-accent pl-6 py-2">
                  {asset.description}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/40">Technical Brief</h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {asset.longDescription || asset.description}
                </p>
              </div>

              <div className="pt-8 flex gap-4">
                {asset.premium ? (
                  <button className="flex-1 py-4 bg-brand-accent text-white font-mono font-bold uppercase tracking-widest rounded flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
                    <Lock size={16} />
                    Unlock Asset
                  </button>
                ) : (
                  <button className="flex-1 py-4 bg-white text-black font-mono font-bold uppercase tracking-widest rounded flex items-center justify-center gap-3 hover:bg-brand-accent hover:text-white transition-colors">
                    Download Resources
                    <ExternalLink size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-8">
               <div className="aspect-video rounded-lg overflow-hidden border border-white/10 shadow-2xl relative group">
                <img src={asset.image} alt={asset.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="bg-white/[0.01] border border-white/5 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                  <h3 className="text-xs font-mono uppercase tracking-widest opacity-40">Protocol Preview</h3>
                </div>
                <div className="prose prose-invert prose-xs max-w-none prose-headings:font-mono prose-headings:uppercase prose-headings:tracking-widest">
                  <div className="font-mono text-[11px] leading-relaxed text-white/50">
                    {asset.content ? (
                      <ReactMarkdown>{asset.content}</ReactMarkdown>
                    ) : (
                      "Full documentation encrypted. Authorization required for high-fidelity access."
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
