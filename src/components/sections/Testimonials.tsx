import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Star, Quote, Play, X, UserCheck } from 'lucide-react';
import { TESTIMONIALS, VIDEO_TESTIMONIALS } from '../../constants';
import { cn } from '../../lib/utils';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [viewType, setViewType] = useState<'text' | 'video'>('text');
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const activeVideo = VIDEO_TESTIMONIALS[active % VIDEO_TESTIMONIALS.length];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Switch */}
        <div className="text-center mb-20">
           <Quote className="mx-auto text-brand-green/10 mb-4" size={64} />
           <div className="inline-block px-3 py-1 bg-brand-green/10 text-brand-green text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
             Client Endorsements
           </div>
           <h2 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tighter mb-10">
             Trusted by <span className="text-brand-green">Leading Developers</span>
           </h2>

           {/* Toggle Switch */}
           <div className="flex justify-center mb-4">
              <div className="bg-brand-light p-1.5 rounded-2xl flex border border-brand-border shadow-inner">
                 <button 
                   onClick={() => { setViewType('text'); setActive(0); }}
                   className={cn(
                     "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                     viewType === 'text' ? "bg-white text-brand-green shadow-md scale-105" : "text-brand-text-muted hover:text-brand-dark"
                   )}
                 >
                   Read Reviews
                 </button>
                 <button 
                   onClick={() => { setViewType('video'); setActive(0); }}
                   className={cn(
                     "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                     viewType === 'video' ? "bg-brand-green text-white shadow-lg shadow-brand-green/20 scale-105" : "text-brand-text-muted hover:text-brand-dark"
                   )}
                 >
                   <Play size={14} className="fill-current" />
                   Video Stories
                 </button>
              </div>
           </div>
        </div>

        <div className="max-w-5xl mx-auto">
           <AnimatePresence mode="wait">
             {viewType === 'text' ? (
                <motion.div
                  key="text-testimonials"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative h-[450px] md:h-[350px]"
                >
                  {TESTIMONIALS.map((t, i) => (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ 
                        opacity: active === i ? 1 : 0,
                        scale: active === i ? 1 : 0.95,
                        pointerEvents: active === i ? 'auto' : 'none'
                      }}
                      className="absolute inset-0 flex flex-col items-center text-center p-10 md:p-16 bg-brand-light rounded-[3rem] border border-brand-border shadow-inner"
                    >
                      <div className="flex gap-1.5 mb-8">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} size={18} className="fill-brand-gold text-brand-gold" />
                        ))}
                      </div>
                      
                      <p className="text-xl md:text-2xl font-bold text-brand-dark italic leading-relaxed mb-10 tracking-tight">
                        "{t.content}"
                      </p>

                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-2xl bg-brand-green flex items-center justify-center text-white font-black text-xs">
                            {t.name.split(' ')[0][0]}{t.name.split(' ')[1]?.[0]}
                         </div>
                         <div className="text-left">
                            <div className="font-black text-brand-dark text-lg leading-none mb-1">{t.name}</div>
                            <div className="text-[11px] text-brand-red font-black uppercase tracking-widest">{t.role}</div>
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
             ) : (
                <motion.div
                  key="video-testimonials"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid lg:grid-cols-5 gap-8 items-center bg-brand-dark rounded-[3.5rem] p-8 md:p-12 overflow-hidden relative group"
                >
                  <div className="lg:col-span-3">
                     <div 
                        onClick={() => setPlayingVideo(activeVideo.videoUrl)}
                        className="relative aspect-video rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl border-4 border-white/10 group/thumb"
                     >
                        <img 
                          src={activeVideo.thumbnail} 
                          alt={activeVideo.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/thumb:scale-110 opacity-60"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/thumb:bg-black/0 transition-colors">
                           <motion.div 
                             whileHover={{ scale: 1.1 }}
                             className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center text-white shadow-[0_0_50px_rgba(6,95,70,0.4)] relative z-10"
                           >
                              <Play size={32} className="fill-current" />
                           </motion.div>
                        </div>
                        <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-black text-white uppercase tracking-widest">
                           Verified Video Review
                        </div>
                     </div>
                  </div>

                  <div className="lg:col-span-2 text-white">
                     <Quote className="text-brand-gold opacity-40 mb-6" size={40} />
                     <p className="text-lg font-bold italic mb-8 leading-relaxed text-gray-200">
                        "{activeVideo.content}"
                     </p>
                     
                     <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-gold">
                           <UserCheck size={24} />
                        </div>
                        <div>
                           <div className="text-xl font-black leading-none mb-1">{activeVideo.name}</div>
                           <div className="text-[10px] uppercase font-black tracking-widest text-brand-gold">{activeVideo.role}</div>
                        </div>
                     </div>
                  </div>
                </motion.div>
             )}
           </AnimatePresence>

           <div className="flex justify-center gap-3 mt-12 pb-4">
              {(viewType === 'text' ? TESTIMONIALS : VIDEO_TESTIMONIALS).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500",
                    active === i ? "bg-brand-green w-10" : "bg-brand-border w-2"
                  )}
                />
              ))}
           </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setPlayingVideo(null)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            >
              <X size={40} />
            </button>
            <div className="w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black">
               <iframe 
                width="100%" 
                height="100%" 
                src={`${playingVideo}?autoplay=1`} 
                title="Client Testimonial" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
