import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Play, Search, Filter, Bookmark, Download, ArrowLeft, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = [
  { id: "history", name: "History", icon: "📜", count: 45 },
  { id: "folklore", name: "Folklore", icon: "🌟", count: 32 },
  { id: "warrior-queens", name: "Warrior Queens", icon: "👑", count: 18 },
  { id: "origin-stories", name: "Origin Stories", icon: "🌍", count: 28 },
  { id: "interviews", name: "Interviews", icon: "🎤", count: 56 },
  { id: "culture-rituals", name: "Culture & Rituals", icon: "🎭", count: 41 }
];

const regions = ["All Regions", "West Africa", "East Africa", "Central Africa", "Southern Africa", "North Africa"];
const languages = ["English", "French", "Yoruba", "Swahili", "Hausa", "Amharic", "Wolof"];

const featuredVideos = [
  {
    id: 1,
    title: "The Kingdom of Kush: Nubian Pharaohs",
    description: "Discover the powerful Nubian dynasty that ruled both Sudan and Egypt",
    thumbnail: "https://images.unsplash.com/photo-1539650116574-75c0c6d73162?w=400&h=225&fit=crop",
    duration: "42:15",
    category: "History",
    region: "East Africa",
    views: "124K",
    rating: 4.8
  },
  {
    id: 2,
    title: "Anansi Tales: The Wisdom Spider",
    description: "Traditional West African folktales about the clever trickster Anansi",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop",
    duration: "28:30",
    category: "Folklore",
    region: "West Africa",
    views: "89K",
    rating: 4.9
  },
  {
    id: 3,
    title: "Queen Nzinga: The Warrior Princess",
    description: "The incredible story of Angola's fearless 17th-century queen",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0c4d17a7215?w=400&h=225&fit=crop",
    duration: "35:45",
    category: "Warrior Queens",
    region: "Central Africa",
    views: "156K",
    rating: 4.7
  },
  {
    id: 4,
    title: "The Great Migration: Origins of Humanity",
    description: "How our ancestors journeyed from Africa to populate the world",
    thumbnail: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=225&fit=crop",
    duration: "51:20",
    category: "Origin Stories",
    region: "East Africa",
    views: "203K",
    rating: 4.6
  },
  {
    id: 5,
    title: "Modern Griot: Keeping Oral Traditions Alive",
    description: "Contemporary artists preserving ancient storytelling traditions",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop",
    duration: "19:45",
    category: "Interviews",
    region: "West Africa",
    views: "67K",
    rating: 4.8
  },
  {
    id: 6,
    title: "Masai Coming of Age Ceremony",
    description: "Witness the sacred rituals that mark the transition to adulthood",
    thumbnail: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=225&fit=crop",
    duration: "33:12",
    category: "Culture & Rituals",
    region: "East Africa",
    views: "142K",
    rating: 4.9
  }
];

export default function TvPlatform() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredVideos = featuredVideos.filter(video => {
    const matchesCategory = selectedCategory === "all" || video.category.toLowerCase().replace(/\s+/g, '-').replace('&', '') === selectedCategory;
    const matchesRegion = selectedRegion === "All Regions" || video.region === selectedRegion;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesRegion && matchesSearch;
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-black'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border-b sticky top-0 z-50 backdrop-blur-md bg-opacity-95`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <div className="text-2xl font-bold text-burnt-orange">MyBlak TV</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search videos, stories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-10 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-300'}`}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDarkMode(!darkMode)}
                className="text-gray-400 hover:text-white"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="relative rounded-2xl overflow-hidden h-96 bg-gradient-to-r from-burnt-orange/20 to-deep-gold/20">
            <div className="absolute inset-0 bg-black/40"></div>
            <img 
              src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&h=400&fit=crop"
              alt="African landscape"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-5xl font-bold mb-4">Stories of Our Heritage</h1>
                <p className="text-xl mb-6 max-w-2xl">Discover the rich tapestry of African culture through documentaries, folktales, and untold histories</p>
                <Button size="lg" className="bg-burnt-orange hover:bg-burnt-orange/90 text-white">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Featured
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedCategory("all")}
              className={`p-6 rounded-xl text-center cursor-pointer transition-all ${
                selectedCategory === "all" 
                  ? "bg-burnt-orange text-white" 
                  : darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-gray-50"
              }`}
            >
              <div className="text-3xl mb-2">🌍</div>
              <div className="font-semibold">All Videos</div>
              <div className="text-sm opacity-75">{featuredVideos.length} videos</div>
            </motion.div>
            {categories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-xl text-center cursor-pointer transition-all ${
                  selectedCategory === category.id 
                    ? "bg-burnt-orange text-white" 
                    : darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-gray-50"
                }`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="font-semibold">{category.name}</div>
                <div className="text-sm opacity-75">{category.count} videos</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className={`w-48 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className={`w-48 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((language) => (
                <SelectItem key={language} value={language}>{language}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: video.id * 0.1 }}
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
              className="group cursor-pointer"
            >
              <Card className={`overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} hover:shadow-xl transition-all duration-300`}>
                <div className="relative">
                  <img 
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: hoveredVideo === video.id ? 1 : 0 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-4"
                    >
                      <Play className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge variant="secondary" className="bg-burnt-orange text-white">
                      {video.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{video.title}</h3>
                  <p className={`text-sm mb-3 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {video.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {video.views} views • ⭐ {video.rating}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Badge variant="outline" className="text-xs">
                      {video.region}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎥</div>
            <h3 className="text-xl font-semibold mb-2">No videos found</h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TvPlatform;