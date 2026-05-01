import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../../constants';
import { Target, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

const icons = [ShieldCheck, Target, Zap, HeartHandshake];

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          <div className="lg:w-1/3">
            <div className="inline-block px-3 py-1 bg-white/10 text-brand-gold text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
              Our Advantages
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tighter">
              The <span className="text-brand-green">Gold Standard</span> in Roofing
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              We combine traditional Nigerian values of reliability with modern architectural expertise.
            </p>
            <div className="w-20 h-1.5 bg-brand-green rounded-full" />
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-x-12 gap-y-16">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className="shrink-0">
                    <div className="w-16 h-16 rounded-[1.25rem] bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-green group-hover:text-white transition-all duration-500 shadow-xl">
                      <Icon size={28} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-[13px] leading-relaxed font-medium">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
