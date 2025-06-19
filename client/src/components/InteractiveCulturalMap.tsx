import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Users, 
  Globe, 
  Heart,
  Home,
  Wheat,
  Fish,
  Mountain,
  TreePine,
  Waves,
  Crown,
  Music,
  Palette,
  Book,
  X
} from "lucide-react";

interface CulturalRegion {
  id: string;
  name: string;
  countries: string[];
  position: { x: number; y: number };
  color: string;
  description: string;
  majorTribes: string[];
  languages: string[];
  livelihoods: string[];
  culturalPractices: string[];
  population: string;
  climate: string;
  famousFor: string[];
}

const culturalRegions: CulturalRegion[] = [
  {
    id: "west-africa",
    name: "West Africa",
    countries: ["Nigeria", "Ghana", "Senegal", "Mali", "Burkina Faso", "Guinea", "Sierra Leone", "Liberia"],
    position: { x: 45, y: 35 },
    color: "bg-orange-500",
    description: "Rich in ancient empires, vibrant traditions, and diverse languages",
    majorTribes: ["Yoruba", "Igbo", "Hausa", "Akan", "Wolof", "Mandinka", "Fulani"],
    languages: ["Yoruba", "Igbo", "Hausa", "Twi", "Wolof", "French", "English"],
    livelihoods: ["Agriculture", "Trading", "Fishing", "Crafts", "Mining"],
    culturalPractices: ["Kente Weaving", "Griots Storytelling", "Masquerade Festivals", "Traditional Music"],
    population: "400+ million",
    climate: "Tropical savanna to desert",
    famousFor: ["Ancient Mali Empire", "Nollywood", "Kente Cloth", "Djembe Drums"]
  },
  {
    id: "east-africa",
    name: "East Africa",
    countries: ["Kenya", "Tanzania", "Ethiopia", "Uganda", "Rwanda", "Burundi", "Somalia"],
    position: { x: 70, y: 40 },
    color: "bg-green-500",
    description: "Cradle of humanity with diverse cultures and stunning landscapes",
    majorTribes: ["Kikuyu", "Luo", "Maasai", "Amhara", "Oromo", "Tutsi", "Hutu"],
    languages: ["Swahili", "Amharic", "Oromo", "Kikuyu", "Luo", "English"],
    livelihoods: ["Pastoralism", "Agriculture", "Tourism", "Coffee farming"],
    culturalPractices: ["Maasai Jumping Dance", "Coffee Ceremony", "Beadwork", "Oral Poetry"],
    population: "300+ million",
    climate: "Highland tropical to arid",
    famousFor: ["Great Rift Valley", "Mount Kilimanjaro", "Serengeti", "Ancient Churches of Lalibela"]
  },
  {
    id: "southern-africa",
    name: "Southern Africa",
    countries: ["South Africa", "Zimbabwe", "Botswana", "Namibia", "Zambia", "Malawi", "Lesotho"],
    position: { x: 65, y: 75 },
    color: "bg-blue-500",
    description: "Known for mining heritage, diverse ecosystems, and resilient cultures",
    majorTribes: ["Zulu", "Xhosa", "Shona", "Ndebele", "Tswana", "San", "Herero"],
    languages: ["Zulu", "Xhosa", "Shona", "Tswana", "English", "Afrikaans"],
    livelihoods: ["Mining", "Agriculture", "Tourism", "Hunting & Gathering"],
    culturalPractices: ["Ndebele Art", "Zulu Reed Dance", "San Rock Art", "Traditional Healing"],
    population: "200+ million",
    climate: "Temperate to desert",
    famousFor: ["Victoria Falls", "Table Mountain", "Diamond Mining", "Ubuntu Philosophy"]
  },
  {
    id: "central-africa",
    name: "Central Africa",
    countries: ["Democratic Republic of Congo", "Cameroon", "Central African Republic", "Chad", "Gabon"],
    position: { x: 55, y: 50 },
    color: "bg-purple-500",
    description: "Heart of Africa with dense forests and rich biodiversity",
    majorTribes: ["Bakongo", "Luba", "Mongo", "Bamileke", "Sara", "Fang"],
    languages: ["Lingala", "Kikongo", "French", "Sango", "Arabic"],
    livelihoods: ["Forest farming", "Hunting", "Mining", "River fishing"],
    culturalPractices: ["Mask Carving", "Rumba Music", "Traditional Wrestling", "Initiation Ceremonies"],
    population: "150+ million",
    climate: "Tropical rainforest",
    famousFor: ["Congo Basin", "Gorilla Trekking", "Traditional Masks", "Rumba Music"]
  },
  {
    id: "north-africa",
    name: "North Africa",
    countries: ["Egypt", "Libya", "Tunisia", "Algeria", "Morocco", "Sudan"],
    position: { x: 55, y: 20 },
    color: "bg-yellow-500",
    description: "Gateway between Africa and the Mediterranean with ancient civilizations",
    majorTribes: ["Arab", "Berber", "Nubian", "Tuareg", "Coptic"],
    languages: ["Arabic", "Berber", "French", "Nubian"],
    livelihoods: ["Agriculture", "Trading", "Tourism", "Nomadic herding"],
    culturalPractices: ["Henna Art", "Sufi Music", "Carpet Weaving", "Traditional Architecture"],
    population: "250+ million",
    climate: "Desert to Mediterranean",
    famousFor: ["Pyramids of Giza", "Sahara Desert", "Ancient Carthage", "Berber Culture"]
  }
];

const InteractiveCulturalMap = () => {
  const [selectedRegion, setSelectedRegion] = useState<CulturalRegion | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  // Fetch cultural regions from database
  const { data: regions, isLoading } = useQuery({
    queryKey: ["/api/cultural-regions"],
  });

  // Use database regions if available, otherwise fallback to static data
  const displayRegions = regions && regions.length > 0 ? regions : culturalRegions;

  return (
    <div className="relative w-full">
      {/* Map Container */}
      <div className="relative bg-gradient-to-b from-blue-100 to-green-100 dark:from-blue-900/20 dark:to-green-900/20 rounded-xl p-8 min-h-[600px] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-amber-400 rotate-45"></div>
          <div className="absolute top-20 right-20 w-16 h-16 border border-orange-400 rotate-12"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 border border-green-400 -rotate-12"></div>
        </div>

        {/* SVG Map Outline of Africa */}
        <svg
          viewBox="0 0 800 600"
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 1 }}
        >
          {/* Simplified Africa continent outline */}
          <path
            d="M400 50 C450 60, 500 80, 520 120 C540 160, 550 200, 570 240 C580 280, 590 320, 600 360 C610 400, 620 440, 630 480 C635 520, 630 560, 620 580 L580 590 L540 595 L500 590 L460 585 L420 580 L380 575 L340 570 L300 565 L260 560 L220 550 L180 540 L160 520 L150 480 L140 440 L135 400 L140 360 L150 320 L160 280 L170 240 L180 200 L200 160 L220 120 L250 90 L290 70 L340 55 L390 50 Z"
            fill="rgba(59, 130, 246, 0.1)"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="2"
          />
        </svg>

        {/* Interactive Region Points */}
        {displayRegions.map((region: CulturalRegion) => (
          <motion.div
            key={region.id}
            className="absolute cursor-pointer group"
            style={{
              left: `${region.position.x}%`,
              top: `${region.position.y}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 10
            }}
            onMouseEnter={() => setHoveredRegion(region.id)}
            onMouseLeave={() => setHoveredRegion(null)}
            onClick={() => setSelectedRegion(region)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`w-6 h-6 ${region.color} rounded-full border-4 border-white shadow-lg group-hover:shadow-xl transition-all duration-300`}>
              <div className="absolute inset-0 bg-white/30 rounded-full animate-ping"></div>
            </div>
            
            {/* Hover Tooltip */}
            <AnimatePresence>
              {hoveredRegion === region.id && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: -40 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap z-20"
                >
                  {region.name}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/80"></div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-4 z-20">
          <h4 className="font-semibold mb-3 text-sm">Cultural Regions</h4>
          <div className="space-y-2">
            {displayRegions.map((region: CulturalRegion) => (
              <div key={region.id} className="flex items-center gap-2 text-xs">
                <div className={`w-3 h-3 ${region.color} rounded-full`}></div>
                <span>{region.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-4 z-20">
          <div className="text-center">
            <h4 className="font-semibold mb-2 text-sm">Africa Overview</h4>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                <span>54 Countries</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>1.3B+ People</span>
              </div>
              <div className="flex items-center gap-1">
                <Music className="h-3 w-3" />
                <span>2000+ Languages</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Region Detail Modal */}
      <AnimatePresence>
        {selectedRegion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedRegion(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white dark:bg-gray-900 border-b p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 ${selectedRegion.color} rounded-full`}></div>
                  <h2 className="text-2xl font-bold">{selectedRegion.name}</h2>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedRegion(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-6">
                <p className="text-lg text-muted-foreground mb-6">{selectedRegion.description}</p>

                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="people">People</TabsTrigger>
                    <TabsTrigger value="culture">Culture</TabsTrigger>
                    <TabsTrigger value="livelihood">Livelihood</TabsTrigger>
                    <TabsTrigger value="heritage">Heritage</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <MapPin className="h-5 w-5" />
                            Geographic Info
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div>
                              <span className="font-medium">Countries:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {selectedRegion.countries.map((country) => (
                                  <Badge key={country} variant="outline">{country}</Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="font-medium">Population:</span>
                              <span className="ml-2">{selectedRegion.population}</span>
                            </div>
                            <div>
                              <span className="font-medium">Climate:</span>
                              <span className="ml-2">{selectedRegion.climate}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Crown className="h-5 w-5" />
                            Famous For
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {selectedRegion.famousFor.map((item, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <Heart className="h-4 w-4 text-red-500" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="people" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Major Tribes & Ethnicities
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.majorTribes.map((tribe) => (
                              <Badge key={tribe} className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                                {tribe}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Book className="h-5 w-5" />
                            Languages
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.languages.map((language) => (
                              <Badge key={language} variant="secondary">
                                {language}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="culture" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Palette className="h-5 w-5" />
                          Cultural Practices & Traditions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedRegion.culturalPractices.map((practice, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                              <Music className="h-5 w-5 text-amber-600" />
                              <span>{practice}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="livelihood" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Home className="h-5 w-5" />
                          Traditional Livelihoods
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedRegion.livelihoods.map((livelihood, index) => {
                            const icons = [Wheat, Fish, Mountain, TreePine, Waves];
                            const IconComponent = icons[index % icons.length];
                            return (
                              <div key={index} className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <IconComponent className="h-5 w-5 text-green-600" />
                                <span>{livelihood}</span>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="heritage" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Cultural Heritage Highlights</CardTitle>
                        <CardDescription>
                          Discover the rich cultural heritage that defines {selectedRegion.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                            <h4 className="font-semibold mb-2">Traditional Arts & Crafts</h4>
                            <p className="text-sm text-muted-foreground">
                              From intricate beadwork to masterful woodcarvings, {selectedRegion.name} is renowned for preserving ancient artistic traditions passed down through generations.
                            </p>
                          </div>
                          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <h4 className="font-semibold mb-2">Oral Traditions</h4>
                            <p className="text-sm text-muted-foreground">
                              Stories, proverbs, and historical accounts are preserved through oral traditions, maintaining the collective memory and wisdom of communities.
                            </p>
                          </div>
                          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <h4 className="font-semibold mb-2">Festivals & Ceremonies</h4>
                            <p className="text-sm text-muted-foreground">
                              Vibrant festivals celebrate harvests, honor ancestors, mark life transitions, and strengthen community bonds through music, dance, and shared traditions.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveCulturalMap;