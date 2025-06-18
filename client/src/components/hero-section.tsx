import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-r from-burnt-orange/80 to-firebrick/70"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6"
        >
          Welcome to <span className="text-goldenrod">MyBlak</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          Your gateway to Pan-African culture, commerce, and community. Discover the richness of African heritage, connect with local villages, and explore a thriving digital ecosystem.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button 
            onClick={() => scrollToSection('platforms')}
            className="bg-goldenrod hover:bg-yellow-500 text-dark-brown font-semibold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Now
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-dark-brown font-semibold py-4 px-8 rounded-lg transition-all flex items-center justify-center gap-2">
            <Play className="h-4 w-4" /> Watch Intro
          </button>
        </motion.div>
      </div>
    </section>
  );
}
