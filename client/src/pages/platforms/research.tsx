import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowLeft, User, Calendar, MapPin, Bookmark, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = [
  { id: "regions", name: "Regions", icon: "🌍", count: 54 },
  { id: "ethnic-groups", name: "Ethnic Groups", icon: "👥", count: 142 },
  { id: "time-periods", name: "Time Periods", icon: "⏰", count: 28 },
  { id: "kingdoms", name: "Kingdoms", icon: "👑", count: 67 },
  { id: "migration-paths", name: "Migration Paths", icon: "🗺️", count: 23 },
  { id: "rituals", name: "Rituals & Ceremonies", icon: "🎭", count: 89 }
];

const timePeriods = ["All Periods", "Ancient (Before 500 CE)", "Medieval (500-1500 CE)", "Colonial (1500-1960)", "Modern (1960-Present)"];
const regions = ["All Regions", "West Africa", "East Africa", "Central Africa", "Southern Africa", "North Africa"];

const researchEntries = [
  {
    id: 1,
    title: "The Kingdom of Kush: Black Pharaohs of Sudan",
    excerpt: "The Kushites ruled over Egypt as the 25th Dynasty, known as the Black Pharaohs, from approximately 744 to 656 BCE...",
    category: "Kingdoms",
    region: "East Africa",
    timePeriod: "Ancient (Before 500 CE)",
    author: "Dr. Amara Okafor",
    institution: "University of Lagos",
    publishDate: "2024-01-15",
    readTime: "12 min",
    citations: 23,
    bookmarks: 156,
    verified: true,
    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73162?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "The Bantu Migrations: Shaping African Demographics",
    excerpt: "The Bantu expansion was a series of migrations of the original Proto-Bantu-speaking group, which spread from an original nucleus around Cameroon...",
    category: "Migration Paths",
    region: "Central Africa",
    timePeriod: "Ancient (Before 500 CE)",
    author: "Prof. Kwame Asante",
    institution: "Ghana Institute of Social Sciences",
    publishDate: "2024-02-03",
    readTime: "18 min",
    citations: 45,
    bookmarks: 203,
    verified: true,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Yoruba Cosmology and Religious Practices",
    excerpt: "The Yoruba religious system encompasses a complex pantheon of orishas, each governing different aspects of life and nature...",
    category: "Rituals & Ceremonies",
    region: "West Africa",
    timePeriod: "All Periods",
    author: "Dr. Folake Adebayo",
    institution: "University of Ibadan",
    publishDate: "2024-01-28",
    readTime: "15 min",
    citations: 34,
    bookmarks: 178,
    verified: true,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "The Dogon People: Astronomical Knowledge and Traditions",
    excerpt: "The Dogon people of Mali possess sophisticated astronomical knowledge, including detailed understanding of the Sirius star system...",
    category: "Ethnic Groups",
    region: "West Africa",
    timePeriod: "Medieval (500-1500 CE)",
    author: "Dr. Marcel Griaule",
    institution: "Sorbonne University",
    publishDate: "2024-02-10",
    readTime: "20 min",
    citations: 67,
    bookmarks: 289,
    verified: true,
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Great Zimbabwe: African Medieval Architecture",
    excerpt: "Great Zimbabwe represents the pinnacle of indigenous African architecture, featuring massive stone structures built without mortar...",
    category: "Kingdoms",
    region: "Southern Africa",
    timePeriod: "Medieval (500-1500 CE)",
    author: "Dr. Chipo Manjengwa",
    institution: "University of Zimbabwe",
    publishDate: "2024-01-20",
    readTime: "14 min",
    citations: 28,
    bookmarks: 145,
    verified: true,
    image: "https://images.unsplash.com/photo-1594736797933-d0c4d17a7215?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Ancient Nok Civilization: Terracotta Art and Iron Working",
    excerpt: "The Nok culture flourished in northern and central Nigeria between 1500 BCE and 500 CE, known for sophisticated terracotta sculptures...",
    category: "Regions",
    region: "West Africa",
    timePeriod: "Ancient (Before 500 CE)",
    author: "Prof. Akinwumi Ogundiran",
    institution: "Brown University",
    publishDate: "2024-02-15",
    readTime: "16 min",
    citations: 52,
    bookmarks: 234,
    verified: true,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop"
  }
];

export default function ResearchPortal() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedPeriod, setSelectedPeriod] = useState("All Periods");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntries = researchEntries.filter(entry => {
    const matchesCategory = selectedCategory === "all" || entry.category.toLowerCase().replace(/\s+/g, '-').replace('&', '') === selectedCategory;
    const matchesRegion = selectedRegion === "All Regions" || entry.region === selectedRegion;
    const matchesPeriod = selectedPeriod === "All Periods" || entry.timePeriod === selectedPeriod;
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         entry.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesRegion && matchesPeriod && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <div className="text-2xl font-bold text-burnt-orange">Research Portal</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search research, authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-50 border-gray-300"
                />
              </div>
              <Button className="bg-burnt-orange hover:bg-burnt-orange/90 text-white">
                Contribute Research
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-4 text-gray-900">African Cultural Archives</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore verified research on African history, cultures, kingdoms, and traditions. 
            A comprehensive repository of scholarly knowledge celebrating our heritage.
          </p>
          <div className="bg-gradient-to-r from-burnt-orange/10 to-deep-gold/10 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-burnt-orange">500+</div>
                <div className="text-gray-600">Research Articles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-burnt-orange">120+</div>
                <div className="text-gray-600">Verified Contributors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-burnt-orange">50+</div>
                <div className="text-gray-600">Ethnic Groups Covered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-burnt-orange">15+</div>
                <div className="text-gray-600">Academic Institutions</div>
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
              className={`p-6 rounded-xl text-center cursor-pointer transition-all border-2 ${
                selectedCategory === "all" 
                  ? "bg-burnt-orange text-white border-burnt-orange" 
                  : "bg-gray-50 hover:bg-gray-100 border-gray-200"
              }`}
            >
              <div className="text-3xl mb-2">📚</div>
              <div className="font-semibold">All Research</div>
              <div className="text-sm opacity-75">{researchEntries.length} articles</div>
            </motion.div>
            {categories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-xl text-center cursor-pointer transition-all border-2 ${
                  selectedCategory === category.id 
                    ? "bg-burnt-orange text-white border-burnt-orange" 
                    : "bg-gray-50 hover:bg-gray-100 border-gray-200"
                }`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="font-semibold">{category.name}</div>
                <div className="text-sm opacity-75">{category.count} articles</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-48 bg-white border-gray-300">
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48 bg-white border-gray-300">
              <SelectValue placeholder="Select Time Period" />
            </SelectTrigger>
            <SelectContent>
              {timePeriods.map((period) => (
                <SelectItem key={period} value={period}>{period}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: entry.id * 0.1 }}
              className="group cursor-pointer"
            >
              <Card className="overflow-hidden bg-white border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <img 
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex space-x-2">
                    <Badge className="bg-burnt-orange text-white">
                      {entry.category}
                    </Badge>
                    {entry.verified && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        ✓ Verified
                      </Badge>
                    )}
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-burnt-orange transition-colors">
                    {entry.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {entry.excerpt}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{entry.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{entry.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex space-x-4 text-gray-500">
                      <span>📝 {entry.citations} citations</span>
                      <span>🔖 {entry.bookmarks} bookmarks</span>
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
                  
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">
                      <MapPin className="w-3 h-3 mr-1" />
                      {entry.region}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {entry.timePeriod}
                    </Badge>
                  </div>
                  
                  <div className="mt-3 text-xs text-gray-500">
                    {entry.institution} • {entry.publishDate}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredEntries.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold mb-2">No research found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResearchPortal;