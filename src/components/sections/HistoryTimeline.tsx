import { motion } from 'motion/react';
import { TIMELINE_MILESTONES } from '../../constants';
import { Calendar, Award, Star, TrendingUp, ShieldCheck } from 'lucide-react';

const ICONS = [Calendar, TrendingUp, Star, ShieldCheck, Award];

export default function HistoryTimeline() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-green font-black uppercase tracking-widest text-xs">Our Evolution</span>
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mt-4">The Road to Excellence</h2>
            <div className="w-24 h-1.5 bg-brand-gold mx-auto mt-6 rounded-full" />
          </motion.div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-brand-green/10 hidden md:block" />
          
          <div className="space-y-12 md:space-y-24">
            {TIMELINE_MILESTONES.map((milestone, index) => {
              const Icon = ICONS[index % ICONS.length];
              const isEven = index % 2 === 0;

              return (
                <div key={milestone.year} className="relative">
                  {/* Circle on line */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 w-12 h-12 bg-white border-4 border-brand-green rounded-full z-10 hidden md:flex items-center justify-center text-brand-green shadow-xl">
                    <Icon size={20} />
                  </div>

                  <div className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content Box */}
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`w-full md:w-1/2 ${isEven ? 'md:text-right' : 'md:text-left'}`}
                    >
                      <div className="bg-brand-light p-8 md:p-10 rounded-[2.5rem] border border-brand-green/5 hover:border-brand-green/20 transition-all shadow-sm group">
                        <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'flex-row'}`}>
                           <span className="text-3xl font-black text-brand-green">{milestone.year}</span>
                           <div className="h-px flex-1 bg-brand-green/20" />
                        </div>
                        <h3 className="text-24px font-black text-brand-dark mb-4 group-hover:text-brand-green transition-colors">{milestone.title}</h3>
                        <p className="text-brand-text-muted leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>

                    {/* Empty half for spacing */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
