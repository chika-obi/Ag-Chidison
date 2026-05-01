import { motion } from 'motion/react';
import { useState } from 'react';
import { Maximize2, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Eco-Friendly Estate",
    location: "Enugu, Nigeria",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    category: "Roofing"
  },
  {
    title: "Luxury Commercial Hub",
    location: "Lagos, Nigeria",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    category: "Aluminium"
  },
  {
    title: "Modern Residential Villa",
    location: "Abuja, Nigeria",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    category: "Roofing"
  },
  {
    title: "Public Infrastructure",
    location: "Kano, Nigeria",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    category: "General Contracts"
  },
  {
    title: "Smart Office Complex",
    location: "Port Harcourt",
    image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80",
    category: "Aluminium"
  },
  {
    title: "Private Penthouse",
    location: "Asaba, Nigeria",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    category: "Roofing"
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Roofing", "Aluminium", "General Contracts"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl text-left">
            <div className="inline-block px-3 py-1 bg-brand-gold-light text-brand-gold text-[11px] font-black rounded-full mb-6 uppercase tracking-wider">
              Our Results
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mt-4 tracking-tighter">
              Explore Our <span className="text-brand-green">Architectural</span> Masterpieces
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                  filter === c 
                  ? "bg-brand-green text-white border-brand-green shadow-xl shadow-brand-green/20" 
                  : "bg-brand-light text-brand-text-muted border-brand-border hover:border-brand-green/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, i) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-lg border-4 border-brand-light"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-10 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                 <div className="flex justify-between items-end">
                    <div>
                       <div className="text-brand-gold text-[10px] uppercase font-black tracking-[0.25em] mb-3">{project.category}</div>
                       <h3 className="text-2xl font-black mb-1">{project.title}</h3>
                       <div className="text-white/70 text-xs font-bold">{project.location}</div>
                    </div>
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 15 }}
                      className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer"
                    >
                       <Maximize2 size={20} />
                    </motion.div>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 text-center">
           <button className="inline-flex items-center gap-4 text-brand-dark font-black hover:text-brand-green transition-colors group uppercase tracking-[0.2em] text-xs">
              View All 150+ Completed Projects
              <div className="w-10 h-10 rounded-xl border border-brand-border flex items-center justify-center group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white transition-all">
                 <ExternalLink size={16} />
              </div>
           </button>
        </div>
      </div>
    </section>
  );
}
