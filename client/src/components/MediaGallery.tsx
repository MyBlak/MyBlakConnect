import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize, Heart, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'audio';
  title: string;
  description: string;
  thumbnail: string;
  duration?: string;
  category: string;
  culturalOrigin: string;
  likes: number;
  views: number;
}

interface MediaGalleryProps {
  items: MediaItem[];
  featured?: boolean;
  autoplay?: boolean;
}

export function MediaGallery({ items, featured = false, autoplay = false }: MediaGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const currentItem = items[currentIndex];

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <div className="relative w-full h-full">
      {/* Main Media Display */}
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {/* Media Content Simulation */}
            <div className="relative w-full h-full bg-gradient-to-br from-purple-600 via-blue-500 to-teal-400">
              {/* Cultural Pattern Overlay */}
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                  radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08) 0%, transparent 60%),
                  linear-gradient(45deg, rgba(255,255,255,0.03) 25%, transparent 25%)`,
                backgroundSize: '100px 100px, 80px 80px, 40px 40px'
              }}></div>

              {/* Media Type Specific Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                {currentItem.type === 'video' ? (
                  <div className="text-center">
                    <div className="w-24 h-24 bg-black/40 rounded-full flex items-center justify-center mb-4 hover:scale-110 transition-transform cursor-pointer backdrop-blur-sm border border-white/20">
                      {isPlaying ? (
                        <Pause className="w-12 h-12 text-white ml-1" />
                      ) : (
                        <Play className="w-12 h-12 text-white ml-2" />
                      )}
                    </div>
                    <div className="text-white text-lg font-medium">{currentItem.title}</div>
                    <div className="text-white/80 text-sm">{currentItem.culturalOrigin}</div>
                  </div>
                ) : currentItem.type === 'audio' ? (
                  <div className="text-center">
                    <div className="w-32 h-32 bg-black/40 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20">
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className="w-2 bg-white rounded-full animate-pulse"
                            style={{
                              height: `${20 + Math.random() * 40}px`,
                              animationDelay: `${i * 0.1}s`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="text-white text-lg font-medium">{currentItem.title}</div>
                    <div className="text-white/80 text-sm">Traditional {currentItem.culturalOrigin} Music</div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-black/40 rounded-lg flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20">
                      <span className="text-white text-2xl">📸</span>
                    </div>
                    <div className="text-white text-lg font-medium">{currentItem.title}</div>
                    <div className="text-white/80 text-sm">{currentItem.description}</div>
                  </div>
                )}
              </div>

              {/* Media Controls Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsMuted(!isMuted)}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </Button>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsLiked(!isLiked)}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Media Info Overlay */}
              <div className="absolute top-4 left-4 right-4">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge className="bg-black/60 text-white backdrop-blur-sm mb-2">
                      {currentItem.category}
                    </Badge>
                    <div className="text-white text-sm">
                      {currentItem.duration && (
                        <span className="bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
                          {currentItem.duration}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right text-white text-sm">
                    <div className="bg-black/60 px-2 py-1 rounded backdrop-blur-sm mb-1">
                      ❤️ {currentItem.likes.toLocaleString()}
                    </div>
                    <div className="bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
                      👁️ {currentItem.views.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {currentItem.type !== 'image' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div 
                    className="h-full bg-white transition-all duration-300"
                    style={{ width: `${(currentIndex + 1) * (100 / items.length)}%` }}
                  ></div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={prevItem}
        >
          ←
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={nextItem}
        >
          →
        </Button>
      </div>

      {/* Media Thumbnails */}
      <div className="flex space-x-2 mt-4 overflow-x-auto">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`flex-shrink-0 w-20 h-12 rounded cursor-pointer transition-all ${
              index === currentIndex 
                ? 'ring-2 ring-golden-yellow shadow-lg' 
                : 'opacity-70 hover:opacity-100'
            }`}
            onClick={() => setCurrentIndex(index)}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500 rounded flex items-center justify-center">
              <span className="text-white text-xs">
                {item.type === 'video' ? '🎥' : item.type === 'audio' ? '🎵' : '📷'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Media Info */}
      <div className="mt-4 p-4 bg-white/5 rounded-lg backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-2">{currentItem.title}</h3>
        <p className="text-white/80 text-sm mb-2">{currentItem.description}</p>
        <div className="flex items-center justify-between text-xs text-white/70">
          <span>Cultural Origin: {currentItem.culturalOrigin}</span>
          <span>{currentIndex + 1} of {items.length}</span>
        </div>
      </div>
    </div>
  );
}