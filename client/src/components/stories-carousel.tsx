import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Story } from "@/lib/types";

export default function StoriesCarousel() {
  const [currentStory, setCurrentStory] = useState(0);
  
  const { data: stories, isLoading, error } = useQuery<Story[]>({
    queryKey: ["/api/stories"],
  });

  if (isLoading) {
    return (
      <section id="stories" className="py-20 bg-dark-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Featured <span className="text-goldenrod">Stories</span>
            </h2>
          </div>
          <div className="bg-gray-700 rounded-2xl h-96 animate-pulse"></div>
        </div>
      </section>
    );
  }

  if (error || !stories || stories.length === 0) {
    return (
      <section id="stories" className="py-20 bg-dark-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-400 mb-4">No Stories Available</h2>
            <p className="text-white/80">Check back soon for featured content</p>
          </div>
        </div>
      </section>
    );
  }

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const goToStory = (index: number) => {
    setCurrentStory(index);
  };

  const getBackgroundGradient = (category: string) => {
    switch (category.toLowerCase()) {
      case 'innovation':
        return 'from-burnt-orange to-firebrick';
      case 'culture':
        return 'from-goldenrod to-sandy-brown';
      case 'music':
        return 'from-firebrick to-burnt-orange';
      default:
        return 'from-burnt-orange to-firebrick';
    }
  };

  return (
    <section id="stories" className="py-20 bg-dark-brown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Featured <span className="text-goldenrod">Stories</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Discover inspiring stories, cultural insights, and groundbreaking achievements from across the African continent.
          </motion.p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStory}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-96">
                  <div 
                    className="bg-cover bg-center" 
                    style={{ backgroundImage: `url(${stories[currentStory].image})` }}
                  ></div>
                  <div className={`bg-gradient-to-br ${getBackgroundGradient(stories[currentStory].category)} p-8 lg:p-12 flex flex-col justify-center`}>
                    <span className={`${stories[currentStory].category === 'Culture' ? 'text-dark-brown' : 'text-goldenrod'} font-semibold text-sm uppercase tracking-wide mb-2`}>
                      {stories[currentStory].category}
                    </span>
                    <h3 className={`text-3xl font-display font-bold ${stories[currentStory].category === 'Culture' ? 'text-dark-brown' : 'text-white'} mb-4`}>
                      {stories[currentStory].title}
                    </h3>
                    <p className={`${stories[currentStory].category === 'Culture' ? 'text-dark-brown/80' : 'text-white/90'} text-lg mb-6`}>
                      {stories[currentStory].excerpt}
                    </p>
                    <button className={`self-start ${stories[currentStory].category === 'Culture' ? 'bg-dark-brown text-white hover:bg-gray-800' : 'bg-white text-dark-brown hover:bg-gray-100'} font-semibold py-3 px-6 rounded-lg transition-colors`}>
                      Read Full Story
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <button 
            onClick={prevStory}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={nextStory}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStory(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentStory ? 'bg-white' : 'bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
