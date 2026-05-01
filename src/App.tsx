import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import HistoryTimeline from './components/sections/HistoryTimeline';
import MissionVision from './components/sections/MissionVision';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Testimonials from './components/sections/Testimonials';
import LeadForm from './components/sections/LeadForm';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import FloatingChatWidget from './components/FloatingChatWidget';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-brand-green selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-green z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <HistoryTimeline />
        <MissionVision />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Testimonials />
        <LeadForm />
        <Contact />
      </main>

      <Footer />
      
      <FloatingChatWidget />
      
      {/* Background decoration elements that float across sections */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
         <motion.div 
           animate={{ 
             y: [0, 50, 0],
             x: [0, 20, 0],
           }}
           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-green/5 rounded-[4rem] blur-[80px]"
         />
         <motion.div 
           animate={{ 
             y: [0, -80, 0],
             x: [0, -30, 0],
           }}
           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-gold/5 rounded-[4rem] blur-[100px]"
         />
      </div>
    </div>
  );
}
