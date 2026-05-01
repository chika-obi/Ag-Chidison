import { motion } from 'motion/react';
import { Target, Eye, Shield, Users, Rocket, Heart } from 'lucide-react';

const CORE_VALUES = [
  {
    icon: Shield,
    title: "Integrity",
    description: "Honesty and transparency in every contract and construction phase."
  },
  {
    icon: Rocket,
    title: "Innovation",
    description: "Using cutting-edge materials and modern architectural techniques."
  },
  {
    icon: Heart,
    title: "Quality",
    description: "A relentless pursuit of excellence in every roof and pillar we build."
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your vision is our priority. We build to satisfy your lifelong dreams."
  }
];

export default function MissionVision() {
  return (
    <section id="mission" className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/5 skew-x-12 translate-x-1/2 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Mission & Vision */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-8 bg-white rounded-[2rem] shadow-xl shadow-brand-green/5 border border-brand-green/10"
            >
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-brand-green rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-black text-brand-dark mb-4">Our Mission</h3>
              <p className="text-brand-text-muted leading-relaxed">
                To provide superior building solutions through innovative engineering and high-quality materials, ensuring every structure we touch becomes a symbol of durability and craftsmanship. We are committed to excellence in every shingle and pillar.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative p-8 bg-white rounded-[2rem] shadow-xl shadow-brand-green/5 border border-brand-green/10"
            >
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-brand-gold rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-black text-brand-dark mb-4">Our Vision</h3>
              <p className="text-brand-text-muted leading-relaxed">
                To be the leading construction and roofing powerhouse in Africa, recognized for excellence, integrity, and transforming skylines with sustainable architectural beauty that stands the test of generations.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Core Values */}
          <div>
            <div className="mb-12">
              <span className="text-brand-green font-black uppercase tracking-widest text-xs">The Pillars of AG Chidison</span>
              <h2 className="text-4xl font-black text-brand-dark mt-2">Core Values</h2>
              <div className="w-20 h-1.5 bg-brand-gold mt-4 rounded-full" />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {CORE_VALUES.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white hover:border-brand-green/30 transition-all group"
                >
                  <value.icon className="text-brand-green mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h4 className="text-lg font-bold text-brand-dark mb-2">{value.title}</h4>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
