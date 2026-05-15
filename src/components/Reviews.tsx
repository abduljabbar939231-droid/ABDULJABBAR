import { Star, CheckCircle2, AlertTriangle } from 'lucide-react';
import { REVIEWS } from '../constants';
import { ReviewsDetailedContent } from './ReviewsDetailedContent';

export const Reviews = () => (
  <div className="pt-40 pb-32 bg-bg min-h-screen">
    <div className="max-w-7xl mx-auto px-6 text-text-primary">
      {/* Massive Detailed Content Section */}
      <section className="mb-48">
        <ReviewsDetailedContent />
      </section>

      <div className="mb-20">
        <div className="inline-flex items-center gap-2 bg-secondary border border-border text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
          <Star className="w-3 h-3 fill-accent" /> Expert Appraisal
        </div>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-display uppercase italic leading-none">Intelligence Reviews</h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-3xl font-medium italic">Unbiased, technical evaluations of products that promise to solve architectural bottlenecks.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {REVIEWS.map((review) => (
          <div key={review.id} className="group">
            <div className="aspect-video bg-secondary rounded-3xl overflow-hidden mb-8 border border-border transition-all duration-500 group-hover:border-accent group-hover:shadow-[0_0_30px_rgba(37,99,235,0.1)]">
              <img 
                src={review.image} 
                alt={review.title} 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{review.category} Intelligence</span>
              <div className="flex items-center gap-2 bg-secondary border border-border text-white px-4 py-1.5 rounded-xl text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" /> {review.rating}
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6 font-display uppercase italic leading-none group-hover:text-accent transition-colors">{review.title}</h2>
            <p className="text-text-secondary text-lg mb-8 font-medium italic leading-relaxed line-clamp-3">{review.summary}</p>
            
            <div className="grid grid-cols-2 gap-8 mb-10 p-8 bg-secondary/30 rounded-3xl border border-border group-hover:border-accent/20 transition-all">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary italic">Positive Delta</h4>
                {review.pros.map((pro, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-white">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" /> {pro}
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary italic">Negative Noise</h4>
                {review.cons.map((con, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-white">
                    <AlertTriangle className="w-4 h-4 text-accent shrink-0" /> {con}
                  </div>
                ))}
              </div>
            </div>
            <button className="premium-btn w-full text-xs tracking-widest uppercase">Analyze Full Deep-Dive</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);
