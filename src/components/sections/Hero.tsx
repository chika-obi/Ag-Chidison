import { motion } from 'motion/react';
import { Phone, ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_NAME, CAC_NUMBER, PHONE_NUMBER, WHATSAPP_LINK } from '../../constants';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 md:pt-40 overflow-hidden bg-brand-light">
      {/* Background Decorative Element */}
      <div className="absolute -right-20 -top-20 w-[600px] h-[600px] bg-gradient-to-br from-emerald-100/50 to-amber-50/30 rounded-full blur-3xl -z-10" />
      <div className="absolute left-1/4 bottom-0 w-px h-full bg-brand-border/50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 bg-brand-gold-light text-brand-gold text-[11px] font-black rounded-full mb-8 uppercase tracking-wider"
            >
              Nigeria's Premier Roofing & Construction
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black text-brand-dark leading-[1.05] mb-8 tracking-tighter">
              Reliable <span className="text-brand-green">Roofing</span>,<br/>
              Durable <span className="text-brand-green">Solutions</span>,<br/>
              Trusted <span className="text-brand-gold">Craft</span>.
            </h1>
            
            <p className="text-lg text-brand-text-muted mb-10 max-w-lg leading-relaxed">
              Delivering world-class aluminum works, water connectors, and architectural solutions for premium Nigerian homes and developments since 2023.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#quote"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-green text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-brand-green/20 flex items-center gap-2 group"
              >
                Request a Quote Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white border border-brand-border text-brand-dark px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-light transition-colors"
              >
                Explore Expertise
              </motion.a>
            </div>
          </motion.div>

          {/* Right Visual (Interactive Visual Proxy) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Image with Theme Borders */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                <img 
                  src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&w=1200&q=80" 
                  alt="Modern Stone-Coated Roof Structure" 
                  className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
            </div>

            {/* Stats Overlay like the theme's Trust Bar but for Hero */}
            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-3xl shadow-2xl hidden md:block z-20">
              <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-xs font-bold text-brand-dark">150+ Projects in Nigeria</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                    <span className="text-xs font-bold text-brand-dark">{CAC_NUMBER} Certified</span>
                  </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Contact Shortcuts */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
         <motion.a
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.9 }}
           href={WHATSAPP_LINK}
           target="_blank"
           rel="noopener noreferrer"
           className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
           title="Chat on WhatsApp"
         >
           <MessageCircle size={24} fill="currentColor" fillOpacity={0.2} />
         </motion.a>
         <motion.a
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.9 }}
           href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
           className="bg-brand-red text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
           title="Call Us"
         >
           <Phone size={24} />
         </motion.a>
      </div>
    </section>
  );
}

// Internal icons needed
import { Award, CheckCircle2 } from 'lucide-react';
