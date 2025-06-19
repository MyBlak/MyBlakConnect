import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Camera, Play, Users, Star, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface MapLocation {
  id: string;
  name: string;
  country: string;
  region: string;
  coordinates: { x: number; y: number };
  stories: number;
  population: string;
  languages: string[];
  culturalHighlights: string[];
  mediaCount: {
    photos: number;
    videos: number;
    articles: number;
  };
  featured?: boolean;
}

interface InteractiveMapProps {
  locations: MapLocation[];
  onLocationSelect?: (location: MapLocation) => void;
}

export function InteractiveMap({ locations, onLocationSelect }: InteractiveMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<MapLocation | null>(null);

  const handleLocationClick = (location: MapLocation) => {
    setSelectedLocation(location);
    onLocationSelect?.(location);
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-900 via-teal-800 to-green-700 rounded-2xl overflow-hidden">
      {/* Africa continent outline simulation */}
      <div className="absolute inset-0">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Simplified Africa outline */}
          <path
            d="M200 20 Q160 30 140 60 Q120 90 110 120 Q100 150 120 180 Q140 210 170 240 Q200 260 230 240 Q260 220 280 190 Q300 160 290 130 Q280 100 260 70 Q240 40 220 30 Q210 25 200 20 Z"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
          />
          
          {/* Country boundaries simulation */}
          <path
            d="M200 20 Q180 50 160 80 M160 80 Q180 110 200 140 M200 140 Q220 110 240 80 M240 80 Q260 110 280 140"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      {/* Cultural pattern overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(255,215,0,0.1) 0%, transparent 50%), 
          radial-gradient(circle at 75% 75%, rgba(255,165,0,0.08) 0%, transparent 60%),
          linear-gradient(45deg, rgba(255,255,255,0.02) 25%, transparent 25%)`,
        backgroundSize: '80px 80px, 60px 60px, 30px 30px'
      }}></div>

      {/* Location Markers */}
      {locations.map((location, index) => (
        <motion.div
          key={location.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          style={{
            left: `${location.coordinates.x}%`,
            top: `${location.coordinates.y}%`
          }}
          onClick={() => handleLocationClick(location)}
          onMouseEnter={() => setHoveredLocation(location)}
          onMouseLeave={() => setHoveredLocation(null)}
        >
          <div className="relative">
            {/* Pulsing animation for featured locations */}
            {location.featured && (
              <div className="absolute inset-0 w-8 h-8 bg-golden-yellow/30 rounded-full animate-ping"></div>
            )}
            
            {/* Main marker */}
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
              selectedLocation?.id === location.id
                ? 'bg-golden-yellow scale-125 shadow-lg'
                : hoveredLocation?.id === location.id
                ? 'bg-orange-400 scale-110'
                : location.featured
                ? 'bg-golden-yellow'
                : 'bg-white'
            }`}>
              <MapPin className="w-3 h-3 text-dark-brown" />
            </div>

            {/* Location label */}
            <div className={`absolute top-8 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
              hoveredLocation?.id === location.id || selectedLocation?.id === location.id
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}>
              <div className="bg-black/80 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap backdrop-blur-sm">
                {location.name}
                <div className="text-xs text-white/70">{location.country}</div>
              </div>
            </div>

            {/* Stories indicator */}
            {location.stories > 0 && (
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">{location.stories}</span>
              </div>
            )}
          </div>
        </motion.div>
      ))}

      {/* Location Details Panel */}
      {selectedLocation && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="absolute top-4 right-4 w-80"
        >
          <Card className="bg-black/80 text-white border-white/20 backdrop-blur-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-golden-yellow">{selectedLocation.name}</h3>
                  <p className="text-white/80">{selectedLocation.country}, {selectedLocation.region}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  onClick={() => setSelectedLocation(null)}
                >
                  ×
                </Button>
              </div>

              {/* Population and Language Info */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-sm">
                  <Users className="w-4 h-4 text-golden-yellow" />
                  <span>Population: {selectedLocation.population}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Globe className="w-4 h-4 text-golden-yellow" />
                  <span>Languages: {selectedLocation.languages.join(', ')}</span>
                </div>
              </div>

              {/* Media Statistics */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-blue-400">
                    <Camera className="w-4 h-4" />
                    <span className="text-lg font-semibold">{selectedLocation.mediaCount.photos}</span>
                  </div>
                  <div className="text-xs text-white/70">Photos</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-green-400">
                    <Play className="w-4 h-4" />
                    <span className="text-lg font-semibold">{selectedLocation.mediaCount.videos}</span>
                  </div>
                  <div className="text-xs text-white/70">Videos</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-purple-400">
                    <Star className="w-4 h-4" />
                    <span className="text-lg font-semibold">{selectedLocation.mediaCount.articles}</span>
                  </div>
                  <div className="text-xs text-white/70">Articles</div>
                </div>
              </div>

              {/* Cultural Highlights */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-golden-yellow mb-2">Cultural Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLocation.culturalHighlights.map((highlight, index) => (
                    <Badge key={index} variant="outline" className="text-xs border-white/30 text-white">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1 bg-golden-yellow text-dark-brown hover:bg-golden-yellow/90">
                  Explore Stories
                </Button>
                <Button size="sm" variant="outline" className="flex-1 border-white/30 text-white hover:bg-white/10">
                  View Gallery
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Map Controls */}
      <div className="absolute bottom-4 left-4">
        <div className="flex space-x-2">
          <Button variant="ghost" size="sm" className="bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm">
            🌍 Satellite
          </Button>
          <Button variant="ghost" size="sm" className="bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm">
            🗺️ Cultural
          </Button>
          <Button variant="ghost" size="sm" className="bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm">
            📊 Data
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4">
        <div className="bg-black/60 text-white p-3 rounded-lg backdrop-blur-sm">
          <div className="text-xs font-semibold mb-2">Legend</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-golden-yellow rounded-full"></div>
              <span>Featured Location</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-white rounded-full"></div>
              <span>Community Hub</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Story Count</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}