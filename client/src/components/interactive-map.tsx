import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Location } from "@/lib/types";

export default function InteractiveMap() {
  const { data: locations, isLoading, error } = useQuery<Location[]>({
    queryKey: ["/api/locations"],
  });

  if (isLoading) {
    return (
      <section id="explore" className="py-20 bg-gradient-to-b from-sandy-brown/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-brown mb-6">
              Explore <span className="text-burnt-orange">Africa</span>
            </h2>
          </div>
          <div className="bg-white rounded-2xl shadow-2xl h-96 animate-pulse"></div>
        </div>
      </section>
    );
  }

  if (error || !locations) {
    return (
      <section id="explore" className="py-20 bg-gradient-to-b from-sandy-brown/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to Load Locations</h2>
            <p className="text-gray-600">Please try refreshing the page</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="explore" className="py-20 bg-gradient-to-b from-sandy-brown/10 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-dark-brown mb-6"
          >
            Explore <span className="text-burnt-orange">Africa</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Discover local villages, towns, and cities across the continent. Connect with communities and explore their unique stories, traditions, and innovations.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            <div className="lg:col-span-2">
              <div className="h-96 lg:h-[600px] bg-gradient-to-br from-sandy-brown/20 to-burnt-orange/20 relative flex items-center justify-center">
                {/* Placeholder for interactive map */}
                <div className="text-center">
                  <div className="text-6xl text-burnt-orange mb-4">🗺️</div>
                  <h3 className="text-2xl font-display font-semibold text-dark-brown mb-2">Interactive Map</h3>
                  <p className="text-gray-600">Click on regions to explore local communities</p>
                </div>
                
                {/* Interactive markers based on locations */}
                <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-burnt-orange rounded-full cursor-pointer hover:bg-firebrick transition-colors animate-pulse"></div>
                <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-burnt-orange rounded-full cursor-pointer hover:bg-firebrick transition-colors animate-pulse"></div>
                <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-burnt-orange rounded-full cursor-pointer hover:bg-firebrick transition-colors animate-pulse"></div>
              </div>
            </div>
            
            <div className="p-8 bg-gradient-to-b from-burnt-orange to-firebrick text-white">
              <h3 className="text-2xl font-display font-bold mb-6">Featured Locations</h3>
              
              {locations.map((location, index) => (
                <motion.div
                  key={location.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="mb-6 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <div className="flex items-start">
                    <MapPin className="text-goldenrod text-xl mr-3 mt-1 h-5 w-5" />
                    <div>
                      <h4 className="font-semibold text-lg">{location.name}</h4>
                      <p className="text-white/80 text-sm mb-2">{location.description}</p>
                      <span className="text-goldenrod text-xs font-medium">{location.stories} stories</span>
                    </div>
                  </div>
                </motion.div>
              ))}

              <button className="w-full bg-goldenrod text-dark-brown font-semibold py-3 rounded-lg hover:bg-yellow-500 transition-colors mt-4">
                View All Locations
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
