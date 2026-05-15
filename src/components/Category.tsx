import { useParams } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export const Category = () => {
  const { id } = useParams();
  const category = CATEGORIES.find(c => c.id === id);

  if (!category) return (
    <div className="pt-40 pb-32 text-center bg-bg min-h-screen flex flex-col justify-center items-center">
      <h2 className="text-text-secondary font-display text-4xl uppercase tracking-tighter">Category Mismatch</h2>
      <p className="text-accent font-bold mt-4 uppercase tracking-[0.3em] text-[10px]">Error Code: Protocol_Void_0x1</p>
    </div>
  );

  return (
    <div className="pt-40 pb-32 bg-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 max-w-4xl relative">
          <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
            Diagnostic Silo: {category.id}
          </div>
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-8 tracking-tight font-display uppercase italic leading-none">{category.title}</h1>
          <p className="text-2xl text-text-secondary font-medium italic leading-relaxed max-w-3xl">{category.description}</p>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -z-10" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.topics?.map((topic, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-video bg-secondary rounded-2xl mb-8 overflow-hidden relative border border-border transition-all duration-500 group-hover:border-accent group-hover:shadow-[0_0_30px_rgba(37,99,235,0.1)]">
                <div className="absolute inset-0 bg-bg/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 backdrop-blur-md">
                  <span className="text-white font-bold uppercase tracking-[0.3em] text-[10px] border border-border px-8 py-4 rounded-xl hover:bg-accent hover:border-accent transition-all shadow-xl">Deploy Guide</span>
                </div>
                <img 
                  src={`https://picsum.photos/seed/${id}${i}/800/450`} 
                  alt={topic} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight font-display uppercase italic leading-none group-hover:text-accent transition-colors">{topic}: Logical Protocol</h3>
              <p className="text-text-secondary text-lg font-medium italic mb-8 leading-relaxed">Master-class level troubleshooting workflow for {category.title.toLowerCase()} specialists.</p>
              <div className="flex items-center gap-3 text-accent text-[10px] font-bold uppercase tracking-widest bg-secondary w-fit px-4 py-2 rounded-xl border border-border">
                <CheckCircle2 className="w-4 h-4 text-success" /> Protocol Verified
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
