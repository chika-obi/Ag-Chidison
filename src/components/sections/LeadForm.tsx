import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { Send, Upload, CheckCircle } from 'lucide-react';
import { SERVICES } from '../../constants';

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="quote" className="py-32 bg-brand-green">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl"
          >
            <CheckCircle className="text-brand-green" size={48} />
          </motion.div>
          <h2 className="text-5xl font-black text-white mb-6 tracking-tighter">Request Received!</h2>
          <p className="text-white/80 text-xl mb-12 font-medium">Our expert engineering team will contact you within the next 24 hours.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-brand-dark text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-xl"
          >
            Send another request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-32 bg-brand-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          
          <div className="lg:col-span-5">
            <div className="inline-block px-3 py-1 bg-brand-red/10 text-brand-red text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
               Ready to start?
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark mt-4 mb-10 leading-[1.1] tracking-tighter">
              Instant Solution <br />
              <span className="text-brand-green">Project Quote</span>
            </h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm shrink-0 border border-brand-border">
                    <CheckCircle size={28} />
                 </div>
                 <div>
                    <h4 className="text-lg font-black text-brand-dark mb-1">Instant Engineering Response</h4>
                    <p className="text-sm text-brand-text-muted font-medium">Connect directly with our specialized project leads.</p>
                 </div>
              </div>
              <div className="flex items-start gap-6">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm shrink-0 border border-brand-border">
                    <CheckCircle size={28} />
                 </div>
                 <div>
                    <h4 className="text-lg font-black text-brand-dark mb-1">Detailed Cost Estimates</h4>
                    <p className="text-sm text-brand-text-muted font-medium">Comprehensive pricing with no hidden structural costs.</p>
                 </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-brand-green/5 border border-brand-border"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-brand-text-muted/60 tracking-widest pl-1">Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-brand-light border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-brand-text-muted/60 tracking-widest pl-1">Phone </label>
                <input required type="tel" placeholder="+234" className="w-full px-6 py-4 bg-brand-light border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 font-medium" />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] font-black uppercase text-brand-text-muted/60 tracking-widest pl-1">Service Required</label>
                <select className="w-full px-6 py-4 bg-brand-light border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 font-bold text-sm appearance-none">
                  {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                </select>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] font-black uppercase text-brand-text-muted/60 tracking-widest pl-1">Project Details</label>
                <textarea rows={4} placeholder="Describe your structural requirements..." className="w-full px-6 py-4 bg-brand-light border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 resize-none font-medium text-sm" />
              </div>

              <div className="md:col-span-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-brand-red text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-brand-red/20 flex items-center justify-center gap-4 text-xs"
                >
                  Get Free Estimate
                  <Send size={18} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
