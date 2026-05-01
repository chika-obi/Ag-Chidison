import { motion } from 'motion/react';
import { SERVICES } from '../../constants';
import { ArrowUpRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-32 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-block px-3 py-1 bg-brand-green/10 text-brand-green text-[11px] font-black rounded-full mb-6 uppercase tracking-wider"
          >
            Our Expertise
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-brand-dark mt-4 leading-tight tracking-tighter"
          >
            Engineering <span className="text-brand-green">Durability</span> Across Nigeria
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group bg-white p-10 rounded-[2.5rem] border border-brand-border card-hover relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                 <ArrowUpRight className="text-brand-gold" size={24} />
              </div>

              <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center text-brand-green mb-8 group-hover:bg-brand-green group-hover:text-white transition-all duration-500 shadow-inner">
                <service.icon size={32} />
              </div>
              
              <h3 className="text-xl font-black text-brand-dark mb-4 group-hover:text-brand-green-dark transition-colors leading-tight">
                {service.title}
              </h3>
              
              <p className="text-brand-text-muted text-[13px] leading-relaxed mb-8 font-medium">
                {service.description}
              </p>

              <a 
                href="#quote" 
                className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-gold flex items-center gap-3 group/btn"
              >
                Inquire
                <div className="w-6 h-px bg-brand-gold group-hover/btn:w-10 transition-all opacity-50" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
