import React from 'react';
import { Smartphone, Zap, Search, ChevronRight, TrendingUp, Cpu, Battery, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { products } from '../data/products';

export const GsmArenaData: React.FC = () => {
    const mobileProducts = products.filter(p => p.category === 'Smartphones');

    return (
        <section className="bg-white rounded-[3rem] p-8 md:p-16 border border-slate-200 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                        <Smartphone size={12} /> Intelligence Registry
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tighter italic">
                        Mobile Diagnostic <span className="text-blue-600">Archive</span>
                    </h2>
                    <p className="text-slate-500 font-medium max-w-xl italic">
                        Real-time technical metrics synced from the master mobile data nodes. Structural deconstruction of the latest silicon hardware.
                    </p>
                </div>
                
                <div className="flex gap-4 w-full md:w-auto">
                   <div className="relative flex-grow md:w-64">
                       <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                       <input 
                        type="text" 
                        placeholder="Search Device Registry..." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all italic font-medium"
                       />
                   </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mobileProducts.map((phone, idx) => (
                    <motion.div 
                        key={phone.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group bg-slate-50 rounded-[2.5rem] p-8 border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all duration-500 relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-slate-800 tracking-tighter leading-none mb-2 italic">
                                    {phone.title}
                                </h3>
                                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">ID: {phone.slug}</span>
                            </div>
                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center p-2">
                                <img src={phone.image} alt="" className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                            </div>
                        </div>

                        <div className="space-y-4 mb-10 relative z-10">
                            {phone.specs && (
                                <>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                                            <Cpu size={14} className="text-blue-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Logic Node</span>
                                            <span className="text-xs font-bold truncate max-w-[150px]">{phone.specs.processor}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                                            <TrendingUp size={14} className="text-blue-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Visual Matrix</span>
                                            <span className="text-xs font-bold truncate max-w-[150px]">{phone.specs.display}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                                            <Camera size={14} className="text-blue-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Optical Grid</span>
                                            <span className="text-xs font-bold truncate max-w-[150px]">{phone.specs.camera}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                                            <Battery size={14} className="text-blue-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Energy Core</span>
                                            <span className="text-xs font-bold truncate max-w-[150px]">{phone.specs.battery}</span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex justify-between items-center relative z-10">
                            <span className="text-2xl font-black text-slate-900 italic tracking-tighter">{phone.price}</span>
                            <a 
                             href={phone.affiliateUrl} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg hover:shadow-blue-500/40"
                            >
                                <ChevronRight size={24} />
                            </a>
                        </div>
                        
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[60px] group-hover:bg-blue-500/10 transition-all rounded-full translate-x-1/2 -translate-y-1/2" />
                    </motion.div>
                ))}
            </div>
            
            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-slate-100">
                <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                            </div>
                        ))}
                        <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-[10px] font-black text-white shadow-sm">+99</div>
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Diagnostic authors currently analyzing the grid</p>
                </div>
                
                <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-400">
                    <Zap size={14} className="text-amber-500" /> High-Fidelity Data Stream: <span className="text-slate-800">Operational</span>
                </div>
            </div>
        </section>
    );
};
