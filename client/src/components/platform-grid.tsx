import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Platform } from "@/lib/types";

export default function PlatformGrid() {
  const { data: platforms, isLoading, error } = useQuery<Platform[]>({
    queryKey: ["/api/platforms"],
  });

  if (isLoading) {
    return (
      <section id="platforms" className="py-20 bg-gradient-to-b from-white to-sandy-brown/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-brown mb-6">
              Explore Our <span className="text-burnt-orange">Ecosystem</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg h-80 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-2xl"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !platforms) {
    return (
      <section id="platforms" className="py-20 bg-gradient-to-b from-white to-sandy-brown/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to Load Platforms</h2>
            <p className="text-gray-600">Please try refreshing the page</p>
          </div>
        </div>
      </section>
    );
  }

  const getIconComponent = (iconClass: string) => {
    // Map Font Awesome classes to Lucide icons or return a generic icon
    const iconMap: { [key: string]: string } = {
      "fas fa-tv": "📺",
      "fas fa-shopping-bag": "🛍️",
      "fas fa-language": "🗣️",
      "fas fa-microscope": "🔬",
      "fas fa-newspaper": "📰",
      "fas fa-users": "👥"
    };
    return iconMap[iconClass] || "📦";
  };

  return (
    <section id="platforms" className="py-20 bg-gradient-to-b from-white to-sandy-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-dark-brown mb-6"
          >
            Explore Our <span className="text-burnt-orange">Ecosystem</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Dive into diverse platforms that celebrate African excellence across entertainment, commerce, education, and research.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              <div 
                className="h-48 bg-cover bg-center" 
                style={{ backgroundImage: `url(${platform.image})` }}
              ></div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="text-2xl text-burnt-orange mr-3">
                    {getIconComponent(platform.icon)}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-dark-brown">
                    {platform.name}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">{platform.description}</p>
                <a 
                  href={platform.link}
                  className="text-burnt-orange font-semibold hover:text-firebrick transition-colors flex items-center gap-1"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
