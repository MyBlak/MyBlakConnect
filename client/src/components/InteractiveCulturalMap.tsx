import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Users, Globe, Star, BookOpen, Palette, Home, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CulturalRegion {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  countries: string[];
  majorTribes: string[];
  languages: string[];
  traditions: string[];
  livelihoods: string[];
  highlights: string[];
  population: number;
  description: string;
}

interface RegionModalData extends CulturalRegion {
  artifacts: string[];
  festivals: string[];
  spirituality: string[];
  modernInfluence: string[];
}

export default function InteractiveCulturalMap() {
  const [selectedRegion, setSelectedRegion] = useState<RegionModalData | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const culturalRegions: RegionModalData[] = [
    {
      id: "west-africa",
      name: "West Africa",
      coordinates: { x: 32, y: 50 },
      countries: ["Nigeria", "Ghana", "Senegal", "Mali", "Burkina Faso", "Ivory Coast"],
      majorTribes: ["Yoruba", "Igbo", "Hausa", "Akan", "Wolof", "Mandinka"],
      languages: ["Yoruba", "Igbo", "Hausa", "Twi", "Wolof", "French"],
      traditions: ["Kente weaving", "Yoruba drumming", "Griots storytelling", "Ancestral veneration"],
      livelihoods: ["Agriculture", "Trading", "Artisan crafts", "Fishing", "Herding"],
      highlights: ["Ancient Kingdoms of Mali & Songhai", "Timbuktu manuscripts", "Benin Bronzes"],
      population: 400000000,
      description: "Home to diverse cultures with rich oral traditions, complex kingdoms, and artistic heritage.",
      artifacts: ["Benin Bronzes", "Kente cloth", "Talking drums", "Akan gold weights"],
      festivals: ["Yam Festival", "Durbar Festival", "Homowo Festival", "Adae Festival"],
      spirituality: ["Yoruba Orisha", "Akan Ancestral Worship", "Islamic Sufism", "Traditional Healing"],
      modernInfluence: ["Afrobeats music", "Nollywood cinema", "Fashion design", "Tech innovation"]
    },
    {
      id: "east-africa",
      name: "East Africa",
      coordinates: { x: 68, y: 48 },
      countries: ["Ethiopia", "Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi"],
      majorTribes: ["Maasai", "Kikuyu", "Oromo", "Amhara", "Tutsi", "Hutu"],
      languages: ["Swahili", "Amharic", "Oromo", "Kikuyu", "Luganda", "Kinyarwanda"],
      traditions: ["Maasai warrior culture", "Coffee ceremonies", "Rift Valley pastoralism", "Mountain agriculture"],
      livelihoods: ["Pastoralism", "Coffee farming", "Tourism", "Highland agriculture", "Fishing"],
      highlights: ["Cradle of humanity", "Great Rift Valley", "Mount Kilimanjaro", "Ethiopian Christianity"],
      population: 450000000,
      description: "Birthplace of humanity with ancient civilizations, highland cultures, and nomadic traditions.",
      artifacts: ["Ethiopian Orthodox crosses", "Maasai jewelry", "Coptic manuscripts", "Rock churches"],
      festivals: ["Timkat (Epiphany)", "Maasai Eunoto", "Kuomboka Festival", "Irreecha Festival"],
      spirituality: ["Ethiopian Orthodox", "Traditional Oromo beliefs", "Maasai spirituality", "Ubuntu philosophy"],
      modernInfluence: ["Coffee culture", "Conservation efforts", "Distance running", "Mobile banking"]
    },
    {
      id: "southern-africa",
      name: "Southern Africa",
      coordinates: { x: 48, y: 78 },
      countries: ["South Africa", "Zimbabwe", "Botswana", "Namibia", "Zambia", "Lesotho"],
      majorTribes: ["Zulu", "Xhosa", "Shona", "Ndebele", "Tswana", "San"],
      languages: ["Zulu", "Xhosa", "Shona", "Afrikaans", "English", "Tswana"],
      traditions: ["Ubuntu philosophy", "San rock art", "Zulu warrior traditions", "Shona sculpture"],
      livelihoods: ["Mining", "Agriculture", "Tourism", "Hunting-gathering", "Cattle herding"],
      highlights: ["Great Zimbabwe ruins", "Diamond mining", "Ubuntu philosophy", "Nelson Mandela legacy"],
      population: 180000000,
      description: "Region of ancient kingdoms, mineral wealth, and the struggle for freedom and equality.",
      artifacts: ["Great Zimbabwe structures", "San rock paintings", "Ndebele art", "Zulu shields"],
      festivals: ["Heritage Day", "Umhlanga (Reed Dance)", "Kuomboka", "Incwala Festival"],
      spirituality: ["Ubuntu philosophy", "Ancestral veneration", "San shamanism", "Christian missions"],
      modernInfluence: ["Anti-apartheid movement", "Mining technology", "Wildlife conservation", "Ubuntu in business"]
    },
    {
      id: "central-africa",
      name: "Central Africa",
      coordinates: { x: 48, y: 58 },
      countries: ["Democratic Republic of Congo", "Cameroon", "Central African Republic", "Chad", "Gabon"],
      majorTribes: ["Bantu peoples", "Pygmy groups", "Fang", "Bamileke", "Sara"],
      languages: ["Lingala", "French", "Sango", "Fang", "Bamileke", "Sara"],
      traditions: ["Rainforest cultures", "Mask carving", "Bantu migrations", "River civilizations"],
      livelihoods: ["Forestry", "Mining", "River fishing", "Hunting-gathering", "Agriculture"],
      highlights: ["Congo River", "Rainforest biodiversity", "Ancient Bantu migrations", "Mineral wealth"],
      population: 180000000,
      description: "Heart of Africa with dense rainforests, diverse Bantu cultures, and rich mineral resources.",
      artifacts: ["Kuba textiles", "Fang masks", "Pygmy music", "Traditional sculptures"],
      festivals: ["Ngondo Festival", "Bantu cultural celebrations", "Forest spirit ceremonies"],
      spirituality: ["Bantu ancestral beliefs", "Forest spirits", "Pygmy shamanism", "Christian missions"],
      modernInfluence: ["Environmental conservation", "Mining industry", "Music fusion", "Cultural preservation"]
    },
    {
      id: "north-africa", 
      name: "North Africa",
      coordinates: { x: 50, y: 28 },
      countries: ["Egypt", "Libya", "Tunisia", "Algeria", "Morocco", "Sudan"],
      majorTribes: ["Arabs", "Berbers", "Nubians", "Copts", "Tuareg"],
      languages: ["Arabic", "Berber languages", "French", "Coptic", "Nubian"],
      traditions: ["Islamic scholarship", "Berber crafts", "Desert nomadism", "Ancient Egyptian heritage"],
      livelihoods: ["Agriculture", "Trade", "Nomadic herding", "Fishing", "Tourism"],
      highlights: ["Ancient Egypt", "Islamic Golden Age", "Sahara Desert", "Mediterranean trade"],
      population: 240000000,
      description: "Crossroads of Africa, Arabia, and the Mediterranean with ancient civilizations and Islamic culture.",
      artifacts: ["Pyramids", "Islamic calligraphy", "Berber jewelry", "Coptic textiles"],
      festivals: ["Eid celebrations", "Berber New Year", "Coptic Christmas", "Desert festivals"],
      spirituality: ["Islam", "Coptic Christianity", "Berber beliefs", "Ancient Egyptian legacy"],
      modernInfluence: ["Islamic scholarship", "Archaeological tourism", "Oil industry", "Cultural revival"]
    }
  ];

  const MapSVG = () => (
    <svg 
      viewBox="0 0 100 100" 
      className="w-full h-full"
      style={{ maxHeight: '600px' }}
    >
      {/* Gradient definition */}
      <defs>
        <linearGradient id="africaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="50%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        
        <filter id="regionGlow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Accurate Africa continent outline based on real geographical shape */}
      <path
        d="M 50 8
           C 54 8 58 10 62 12
           C 66 14 69 17 72 21
           C 74 25 75 29 76 33
           C 77 37 77 41 78 45
           C 79 49 79 53 78 57
           C 77 61 75 65 73 68
           C 70 72 66 75 62 77
           C 58 79 54 80 50 81
           C 46 80 42 79 38 77
           C 34 75 30 72 27 68
           C 25 65 23 61 22 57
           C 21 53 21 49 22 45
           C 23 41 23 37 24 33
           C 25 29 26 25 28 21
           C 31 17 34 14 38 12
           C 42 10 46 8 50 8 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.8"
        className="drop-shadow-lg"
      />

      {/* Horn of Africa (Somalia/Ethiopia extension) */}
      <path
        d="M 72 41
           C 75 40 78 42 79 45
           C 80 48 79 51 77 53
           C 75 55 72 54 71 52
           C 70 50 70 47 71 44
           C 71 42 71 41 72 41 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.6"
        className="drop-shadow-lg"
      />

      {/* Madagascar (small island off the east coast) */}
      <ellipse
        cx="78"
        cy="72"
        rx="2"
        ry="6"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.4"
        className="drop-shadow-sm"
      />

      {/* Regional boundaries - subtle dividing lines */}
      <g stroke="#d97706" strokeWidth="0.3" fill="none" opacity="0.35">
        {/* Sahara Desert southern boundary */}
        <line x1="28" y1="38" x2="75" y2="38" strokeDasharray="3,2" />
        {/* Central-Southern Africa boundary */}
        <line x1="30" y1="68" x2="70" y2="68" strokeDasharray="3,2" />
        {/* East-West Africa boundary */}
        <line x1="50" y1="28" x2="50" y2="78" strokeDasharray="3,2" />
        {/* Horn of Africa extension */}
        <path d="M 65 42 Q 72 40 75 44" strokeDasharray="2,1" />
      </g>

      {/* Regional markers with accurate positioning */}
      {culturalRegions.map((region) => (
        <g key={region.id}>
          <circle
            cx={region.coordinates.x}
            cy={region.coordinates.y}
            r={hoveredRegion === region.id ? "4" : "3"}
            fill={hoveredRegion === region.id ? "#ea580c" : "#f97316"}
            stroke="white"
            strokeWidth="1.5"
            className="cursor-pointer transition-all duration-200 hover:fill-orange-600"
            style={hoveredRegion === region.id ? { filter: "url(#regionGlow)" } : {}}
            onMouseEnter={() => setHoveredRegion(region.id)}
            onMouseLeave={() => setHoveredRegion(null)}
            onClick={() => setSelectedRegion(region)}
          />
          
          {/* Region labels with better positioning */}
          <text
            x={region.coordinates.x}
            y={region.coordinates.y - 7}
            textAnchor="middle"
            className="fill-gray-700 text-xs font-semibold pointer-events-none"
            style={{ fontSize: '3.5px' }}
          >
            {region.name.replace(' ', '\n')}
          </text>
        </g>
      ))}

      {/* Accurate country labels positioned on real geography */}
      <g className="fill-gray-600 text-xs font-medium pointer-events-none" style={{ fontSize: '2.2px' }}>
        {/* North Africa */}
        <text x="58" y="32" textAnchor="middle">EGYPT</text>
        <text x="40" y="32" textAnchor="middle">LIBYA</text>
        <text x="30" y="30" textAnchor="middle">MOROCCO</text>
        <text x="46" y="30" textAnchor="middle">ALGERIA</text>
        
        {/* West Africa */}
        <text x="32" y="52" textAnchor="middle">NIGERIA</text>
        <text x="26" y="48" textAnchor="middle">GHANA</text>
        <text x="22" y="52" textAnchor="middle">SENEGAL</text>
        
        {/* East Africa */}
        <text x="70" y="46" textAnchor="middle">ETHIOPIA</text>
        <text x="68" y="56" textAnchor="middle">KENYA</text>
        <text x="66" y="62" textAnchor="middle">TANZANIA</text>
        
        {/* Central Africa */}
        <text x="46" y="60" textAnchor="middle">D.R. CONGO</text>
        <text x="52" y="54" textAnchor="middle">CAMEROON</text>
        
        {/* Southern Africa */}
        <text x="46" y="80" textAnchor="middle">SOUTH AFRICA</text>
        <text x="40" y="76" textAnchor="middle">NAMIBIA</text>
        <text x="54" y="76" textAnchor="middle">BOTSWANA</text>
      </g>
      
      {/* Major geographical features */}
      <g className="fill-amber-700 text-xs font-light pointer-events-none" style={{ fontSize: '1.5px' }}>
        <text x="48" y="34" textAnchor="middle">SAHARA DESERT</text>
        <text x="44" y="74" textAnchor="middle">KALAHARI</text>
        <text x="42" y="60" textAnchor="middle">CONGO BASIN</text>
        <text x="72" y="42" textAnchor="middle">HORN OF AFRICA</text>
      </g>
    </svg>
  );

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"
          >
            African Cultural Exploration
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Discover the rich tapestry of African cultures, traditions, and heritage across the continent
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card className="h-full border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Globe className="w-6 h-6 text-orange-600" />
                  Interactive Cultural Map
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-300">
                  Click on any region to explore its unique cultures, traditions, and heritage
                </p>
              </CardHeader>
              <CardContent>
                <div className="aspect-square max-w-lg mx-auto">
                  <MapSVG />
                </div>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {culturalRegions.map((region) => (
                    <Button
                      key={region.id}
                      variant={hoveredRegion === region.id ? "default" : "outline"}
                      size="sm"
                      className="text-sm"
                      onMouseEnter={() => setHoveredRegion(region.id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => setSelectedRegion(region)}
                    >
                      {region.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Region Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {hoveredRegion && (
              <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {culturalRegions.find(r => r.id === hoveredRegion)?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {culturalRegions.find(r => r.id === hoveredRegion)?.description}
                  </p>
                  <div className="space-y-3">
                    <div>
                      <Badge variant="outline" className="mb-2">Major Tribes</Badge>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {culturalRegions.find(r => r.id === hoveredRegion)?.majorTribes.slice(0, 3).join(", ")}
                      </p>
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-2">Languages</Badge>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {culturalRegions.find(r => r.id === hoveredRegion)?.languages.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Cultural Statistics */}
            <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  Cultural Diversity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">2000+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Languages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">3000+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Ethnic Groups</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">54</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">1.3B+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">People</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Region Detail Modal */}
        <AnimatePresence>
          {selectedRegion && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedRegion(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-orange-600">{selectedRegion.name}</h3>
                    <Button variant="ghost" onClick={() => setSelectedRegion(null)}>
                      ✕
                    </Button>
                  </div>

                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="people">People</TabsTrigger>
                      <TabsTrigger value="culture">Culture</TabsTrigger>
                      <TabsTrigger value="livelihood">Livelihood</TabsTrigger>
                      <TabsTrigger value="heritage">Heritage</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="mt-6">
                      <div className="space-y-4">
                        <p className="text-gray-600 dark:text-gray-300">{selectedRegion.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <MapPin className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Countries</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {selectedRegion.countries.length} nations
                            </div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Population</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {(selectedRegion.population / 1000000).toFixed(0)}M people
                            </div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <Globe className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Languages</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {selectedRegion.languages.length}+ major languages
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="people" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Users className="w-5 h-5 text-orange-600" />
                            Major Ethnic Groups
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.majorTribes.map((tribe) => (
                              <Badge key={tribe} variant="outline">{tribe}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Globe className="w-5 h-5 text-orange-600" />
                            Languages Spoken
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.languages.map((language) => (
                              <Badge key={language} variant="secondary">{language}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-orange-600" />
                            Countries & Regions
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.countries.map((country) => (
                              <Badge key={country} className="bg-orange-100 text-orange-800">{country}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="culture" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-orange-600" />
                            Traditional Arts & Crafts
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.artifacts.map((artifact) => (
                              <Badge key={artifact} variant="outline">{artifact}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Star className="w-5 h-5 text-orange-600" />
                            Festivals & Celebrations
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.festivals.map((festival) => (
                              <Badge key={festival} variant="secondary">{festival}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Heart className="w-5 h-5 text-orange-600" />
                            Spiritual Traditions
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.spirituality.map((practice) => (
                              <Badge key={practice} className="bg-purple-100 text-purple-800">{practice}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="livelihood" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Home className="w-5 h-5 text-orange-600" />
                            Traditional Livelihoods
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.livelihoods.map((livelihood) => (
                              <Badge key={livelihood} variant="outline">{livelihood}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Star className="w-5 h-5 text-orange-600" />
                            Modern Influence
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.modernInfluence.map((influence) => (
                              <Badge key={influence} className="bg-green-100 text-green-800">{influence}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-orange-600" />
                            Cultural Practices
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.traditions.map((tradition) => (
                              <Badge key={tradition} variant="secondary">{tradition}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="heritage" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-orange-600" />
                            Historical Highlights
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.highlights.map((highlight) => (
                              <Badge key={highlight} className="bg-amber-100 text-amber-800">{highlight}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                          <Card className="p-4">
                            <h5 className="font-medium mb-2">Cultural Preservation</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              Ongoing efforts to preserve languages, traditions, and cultural practices for future generations.
                            </p>
                          </Card>
                          <Card className="p-4">
                            <h5 className="font-medium mb-2">Modern Adaptation</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              How traditional cultures adapt and thrive in contemporary African societies.
                            </p>
                          </Card>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}