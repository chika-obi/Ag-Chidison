import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'motion/react';
import { COMPANY_NAME, CAC_NUMBER, REGISTRATION_DATE, STATS } from '../../constants';

function StatCounter({ value, label }: { value: string, label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  
  // Parse the number from strings like "250+" or "10+"
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const isSpecial = value.includes('/'); // For "24/7"
  
  const rounded = useTransform(count, (latest) => {
    if (isSpecial) return value;
    const num = Math.round(latest);
    return value.includes('+') ? `${num}+` : num;
  });

  const [displayValue, setDisplayValue] = useState(isSpecial ? value : "0");

  useEffect(() => {
    if (isInView && !isSpecial) {
      const controls = animate(count, numericValue, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, numericValue, count, isSpecial]);

  useEffect(() => {
    return rounded.on("change", (latest) => {
      setDisplayValue(latest.toString());
    });
  }, [rounded]);

  return (
    <div ref={ref}>
      <motion.div className="text-3xl font-black text-brand-dark mb-2 tracking-tighter">
        {displayValue}
      </motion.div>
      <div className="text-[11px] text-brand-text-muted font-black uppercase tracking-widest">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute left-0 top-0 w-full h-px bg-brand-border/50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Interactive Visual/Story */}
          <div className="relative">
             <div className="aspect-[4/5] bg-brand-light rounded-[3rem] overflow-hidden relative group border-[12px] border-brand-light shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&w=800&q=75" 
                  alt="Construction Site"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-10 left-10 right-10">
                   <div className="glass p-8 rounded-3xl">
                      <p className="text-brand-dark text-lg font-bold italic leading-relaxed">
                        "Reliability isn't just a promise; it's our structural foundation."
                      </p>
                      <div className="mt-6 flex items-center gap-4">
                         <div className="w-12 h-12 rounded-2xl bg-brand-green flex items-center justify-center text-white font-black">AG</div>
                         <div>
                            <div className="text-brand-dark text-[10px] font-black uppercase tracking-[0.2em]">Management Team</div>
                            <div className="text-brand-text-muted text-[11px] font-bold">AG Chidison Services</div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Floating Trust Card */}
             <motion.div 
               whileHover={{ y: -5 }}
               className="absolute -top-10 -right-10 bg-brand-gold p-10 rounded-[2.5rem] shadow-2xl z-20 hidden lg:block"
             >
                <div className="text-white text-5xl font-black mb-1">2023</div>
                <div className="text-white/80 text-[10px] uppercase font-black tracking-[0.25em]">Registered CAC</div>
             </motion.div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-block px-3 py-1 bg-brand-gold-light text-brand-gold text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
              Our Journey
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mt-4 mb-8 leading-tight">
              Building Trust with <br/> <span className="text-brand-green">Precision Engineering</span>
            </h2>
            
            <p className="text-lg text-brand-text-muted mb-8 leading-relaxed">
              AG CHIDISON ROOFING SERVICES is a premier indigenous building solutions provider. We have redefined the Nigerian landscape with durable, architecturally superior roofing that survives the test of time.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-brand-border">
               {STATS.map((stat, i) => (
                 <motion.div
                   key={stat.label}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   viewport={{ once: true }}
                 >
                   <StatCounter value={stat.value} label={stat.label} />
                 </motion.div>
               ))}
            </div>

            <motion.a
               href="#quote"
               whileHover={{ x: 5 }}
               className="mt-12 inline-flex items-center gap-4 text-brand-green font-black group text-sm uppercase tracking-widest"
            >
              Partner with the best
              <div className="w-12 h-px bg-brand-green group-hover:w-20 transition-all opacity-50" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
