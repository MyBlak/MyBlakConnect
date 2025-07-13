import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Users, Star, Eye, Calendar, MapPin, Play, BookOpen, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

interface PlatformHighlight {
  id: string;
  platform: string;
  title: string;
  description: string;
  image: string;
  category: string;
  metrics: {
    views?: number;
    likes?: number;
    engagement?: number;
    participants?: number;
  };
  culturalContext?: string;
  location?: string;
  date: string;
  featured: boolean;
}

export default function PlatformHighlights() {
  const [highlights, setHighlights] = useState<PlatformHighlight[]>([]);
  const [activeTab, setActiveTab] = useState("featured");
  const [loading, setLoading] = useState(true);

  // Sample highlights data with authentic African content
  const sampleHighlights: PlatformHighlight[] = [
    {
      id: "1",
      platform: "TV",
      title: "Ethiopian Coffee Ceremony: Sacred Traditions",
      description: "Experience the spiritual journey of Ethiopian coffee preparation, from green beans to the sacred three rounds of blessing.",
      image: "/api/placeholder/400/250",
      category: "Culture & Rituals",
      metrics: { views: 45200, likes: 3400, engagement: 89 },
      culturalContext: "Ethiopian Highland Traditions",
      location: "Addis Ababa, Ethiopia",
      date: "2025-01-10",
      featured: true
    },
    {
      id: "2",
      platform: "Research",
      title: "Ancient Timbuktu Libraries: Preserving Knowledge",
      description: "Discover the magnificent manuscript collections that made Timbuktu a center of learning in medieval Africa.",
      image: "/api/placeholder/400/250",
      category: "History",
      metrics: { views: 28900, likes: 2100 },
      culturalContext: "Mali Empire Heritage",
      location: "Timbuktu, Mali",
      date: "2025-01-08",
      featured: true
    },
    {
      id: "3",
      platform: "Language Hub",
      title: "Yoruba Language Immersion Course",
      description: "Master the tonal beauty of Yoruba through interactive lessons with native speakers from Lagos and Ibadan.",
      image: "/api/placeholder/400/250",
      category: "Language Learning",
      metrics: { participants: 1250, engagement: 92 },
      culturalContext: "Yoruba Cultural Heritage",
      location: "Lagos, Nigeria",
      date: "2025-01-05",
      featured: true
    },
    {
      id: "4",
      platform: "Marketplace",
      title: "Handwoven Kente Cloth Collection",
      description: "Authentic Ghanaian Kente patterns crafted by master weavers, each telling a unique story of heritage.",
      image: "/api/placeholder/400/250",
      category: "Traditional Crafts",
      metrics: { views: 15600, likes: 890 },
      culturalContext: "Ashanti Weaving Traditions",
      location: "Kumasi, Ghana",
      date: "2025-01-12",
      featured: false
    },
    {
      id: "5",
      platform: "Correspondents",
      title: "South African Youth Movement: Ubuntu in Action",
      description: "Young activists in Cape Town organize community gardens, embodying the spirit of Ubuntu through collective action.",
      image: "/api/placeholder/400/250",
      category: "Social Impact",
      metrics: { views: 19300, likes: 1560, engagement: 76 },
      culturalContext: "Ubuntu Philosophy",
      location: "Cape Town, South Africa",
      date: "2025-01-07",
      featured: true
    },
    {
      id: "6",
      platform: "True Identity",
      title: "Tracing Bantu Migration Patterns",
      description: "DNA analysis reveals ancient migration routes of Bantu-speaking peoples across sub-Saharan Africa.",
      image: "/api/placeholder/400/250",
      category: "Heritage Discovery",
      metrics: { participants: 890, engagement: 94 },
      culturalContext: "Pan-African Heritage",
      location: "Multiple Regions",
      date: "2025-01-09",
      featured: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setHighlights(sampleHighlights);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredHighlights = () => {
    switch (activeTab) {
      case "featured":
        return highlights.filter(h => h.featured);
      case "trending":
        return highlights.sort((a, b) => (b.metrics.views || 0) - (a.metrics.views || 0));
      case "recent":
        return highlights.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      default:
        return highlights;
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "TV": return <Play className="w-4 h-4" />;
      case "Research": return <BookOpen className="w-4 h-4" />;
      case "Language Hub": return <MessageCircle className="w-4 h-4" />;
      case "Marketplace": return <Star className="w-4 h-4" />;
      case "Correspondents": return <Users className="w-4 h-4" />;
      case "True Identity": return <TrendingUp className="w-4 h-4" />;
      default: return <Eye className="w-4 h-4" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "TV": return "bg-red-500/10 text-red-600 border-red-200";
      case "Research": return "bg-blue-500/10 text-blue-600 border-blue-200";
      case "Language Hub": return "bg-green-500/10 text-green-600 border-green-200";
      case "Marketplace": return "bg-orange-500/10 text-orange-600 border-orange-200";
      case "Correspondents": return "bg-purple-500/10 text-purple-600 border-purple-200";
      case "True Identity": return "bg-teal-500/10 text-teal-600 border-teal-200";
      default: return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Platform Highlights
            </h2>
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"
          >
            Platform Highlights
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Discover the most engaging content across our MyBlak ecosystem - from cultural documentaries to language learning breakthroughs
          </motion.p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="featured" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Featured
            </TabsTrigger>
            <TabsTrigger value="trending" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Recent
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredHighlights().map((highlight, index) => (
                <motion.div
                  key={highlight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                    <div className="relative overflow-hidden">
                      <img 
                        src={highlight.image} 
                        alt={highlight.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className={`${getPlatformColor(highlight.platform)} flex items-center gap-1`}>
                          {getPlatformIcon(highlight.platform)}
                          {highlight.platform}
                        </Badge>
                      </div>
                      {highlight.featured && (
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                            Featured
                          </Badge>
                        </div>
                      )}
                    </div>

                    <CardHeader>
                      <CardTitle className="text-lg group-hover:text-orange-600 transition-colors">
                        {highlight.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        {highlight.location}
                      </div>
                    </CardHeader>

                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                        {highlight.description}
                      </p>

                      {highlight.culturalContext && (
                        <div className="mb-4">
                          <Badge variant="outline" className="text-xs">
                            {highlight.culturalContext}
                          </Badge>
                        </div>
                      )}

                      {/* Metrics */}
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        {highlight.metrics.views && (
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {highlight.metrics.views.toLocaleString()}
                          </div>
                        )}
                        {highlight.metrics.likes && (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4" />
                            {highlight.metrics.likes.toLocaleString()}
                          </div>
                        )}
                        {highlight.metrics.participants && (
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {highlight.metrics.participants.toLocaleString()}
                          </div>
                        )}
                      </div>

                      <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white">
                        Explore Content
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-orange-200 text-orange-600 hover:bg-orange-50 px-8"
          >
            View All Platform Content
          </Button>
        </div>
      </div>
    </section>
  );
}