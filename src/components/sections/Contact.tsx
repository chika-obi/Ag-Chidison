import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Linkedin, Facebook, Instagram, Music } from 'lucide-react';
import { COMPANY_NAME, CAC_NUMBER, PHONE_NUMBER, WHATSAPP_LINK } from '../../constants';

export default function Contact() {
  const socialLinks = [
    { Icon: Facebook, href: "#" },
    { Icon: Instagram, href: "#" },
    { Icon: Linkedin, href: "#" },
    { Icon: Music, href: "#" }, // TikTok
    { Icon: MessageCircle, href: WHATSAPP_LINK },
  ];

  return (
    <section id="contact" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24">
          
          {/* Info Side */}
          <div>
            <div className="inline-block px-3 py-1 bg-brand-green/10 text-brand-green text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
               Reach Out
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mt-4 mb-10 tracking-tighter leading-tight">
              Let’s Talk About <br />
              <span className="text-brand-green">Your Next Project</span>
            </h2>
            
            <p className="text-lg text-brand-text-muted mb-16 leading-relaxed">
              Whether it’s a residential home or a large commercial complex, we’re ready to help you build something that lasts.
            </p>

            <div className="space-y-10">
              <div className="flex gap-8 items-start group">
                 <div className="w-16 h-16 rounded-2xl bg-brand-green/5 border border-brand-green/10 flex items-center justify-center text-brand-green shrink-0 group-hover:bg-brand-green group-hover:text-white transition-all duration-500">
                    <MapPin size={28} />
                 </div>
                 <div>
                    <h4 className="text-xl font-black text-brand-dark mb-1 tracking-tight">Onitsha HQ</h4>
                    <p className="text-sm text-brand-text-muted font-medium leading-relaxed max-w-xs">
                      AG Chidison Plaza, Near Main Market, <br />
                      Anambra State, Nigeria.
                    </p>
                 </div>
              </div>

              <div className="flex gap-8 items-start group">
                 <div className="w-16 h-16 rounded-2xl bg-brand-red/5 border border-brand-red/10 flex items-center justify-center text-brand-red shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-500">
                    <Phone size={28} />
                 </div>
                 <div>
                    <h4 className="text-xl font-black text-brand-dark mb-1 tracking-tight">Hotlines</h4>
                    <p className="text-sm text-brand-text-muted font-medium">{PHONE_NUMBER}</p>
                    <p className="text-sm text-brand-text-muted font-medium">+234 812 345 6789</p>
                 </div>
              </div>
            </div>

            <div className="mt-20 flex gap-4">
              {socialLinks.map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target={href !== "#" ? "_blank" : undefined}
                  rel={href !== "#" ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 rounded-2xl bg-brand-light border border-brand-border flex items-center justify-center text-brand-text-muted hover:text-brand-green hover:bg-brand-green/5 transition-all"
                >
                   <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Styled Map Component */}
          <div className="relative h-[500px] lg:h-auto min-h-[600px]">
             <div className="absolute inset-0 rounded-[3.5rem] overflow-hidden bg-brand-light shadow-2xl border-[12px] border-brand-light group">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&w=1200&q=75" 
                  alt="City Layout" 
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 transition-all duration-1000"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                
                {/* Pin Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <motion.div
                     animate={{ y: [0, -10, 0] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="relative"
                   >
                     <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.4)] relative z-10 border-4 border-white">
                        <MapPin className="text-white" size={32} />
                     </div>
                     <div className="absolute top-full left-1/2 -translate-x-1/2 w-6 h-6 bg-brand-red rotate-45 -translate-y-3" />
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-red/10 rounded-full animate-ping pointer-events-none" />
                   </motion.div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
