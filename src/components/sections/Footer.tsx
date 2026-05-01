import Logo from '../ui/Logo';
import { CAC_NUMBER, NAV_LINKS, PHONE_NUMBER } from '../../constants';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Music } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-24 pb-12 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo variant="light" />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
              <span className="text-[9px] font-black uppercase tracking-widest text-brand-gold">CAC Registered</span>
              <span className="h-1 w-1 rounded-full bg-brand-gold/30" />
              <span className="text-[10px] font-mono font-bold text-gray-300">{CAC_NUMBER}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Premier roofing and structural solutions across Nigeria. Built on reliability, engineering excellence, and customer trust since 2023.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin, Music].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-green hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-gold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-gold mb-8">Expertise</h4>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Stone Coated Roofing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aluminium Windows</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Water Connectors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">General Contracts</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-gold mb-8">Hotline</h4>
            <ul className="space-y-4">
               <li className="flex gap-3 items-start text-sm text-gray-400">
                 <MapPin size={18} className="text-brand-green shrink-0" />
                 <span>Onitsha HQ, Anambra State.</span>
               </li>
               <li className="flex gap-3 items-center text-sm text-gray-400">
                 <Phone size={18} className="text-brand-green shrink-0" />
                 <span>{PHONE_NUMBER}</span>
               </li>
               <li className="flex gap-3 items-center text-sm text-gray-400">
                 <Mail size={18} className="text-brand-green shrink-0" />
                 <span>info@agchidison.com</span>
               </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
              © {new Date().getFullYear()} AG Chidison Services. {CAC_NUMBER}
           </div>
           <div className="flex gap-8">
              <a href="#" className="text-[10px] text-gray-500 hover:text-white font-black uppercase tracking-widest">Privacy Policy</a>
              <a href="#" className="text-[10px] text-gray-500 hover:text-white font-black uppercase tracking-widest">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
