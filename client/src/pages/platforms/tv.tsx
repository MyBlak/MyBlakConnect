import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Play, 
  Search,
  Filter,
  Clock,
  Eye,
  Star,
  Volume2,
  Bookmark,
  ArrowLeft,
  Grid,
  List,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  category: string;
  region: string;
  language: string;
  subtitles: string[];
  views: number;
  rating: number;
  uploadDate: string;
  featured: boolean;
  premium: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

const categories: Category[] = [
  { id: "folklore", name: "Folklore & Tales", icon: "📚", count: 156, description: "Traditional stories and oral traditions" },
  { id: "history", name: "History & Kingdoms", icon: "👑", count: 89, description: "Historical documentaries and royal heritage" },
  { id: "culture", name: "Culture & Rituals", icon: "🎭", count: 134, description: "Cultural practices and ceremonies" },
  { id: "music", name: "Music & Dance", icon: "🎵", count: 98, description: "Traditional and contemporary African music" },
  { id: "interviews", name: "Interviews", icon: "🎤", count: 67, description: "Conversations with cultural leaders" },
  { id: "documentaries", name: "Documentaries", icon: "🎬", count: 45, description: "In-depth cultural documentaries" }
];

const featuredVideos: Video[] = [
  {
    id: "1",
    title: "The Legend of Queen Nzinga",
    description: "Discover the remarkable story of Angola's warrior queen who fought against Portuguese colonization",
    duration: "42:15",
    thumbnail: "/api/placeholder/480/270",
    category: "history",
    region: "Central Africa",
    language: "English",
    subtitles: ["English", "Portuguese", "Kimbundu"],
    views: 89543,
    rating: 4.8,
    uploadDate: "2024-01-15",
    featured: true,
    premium: false
  },
  {
    id: "2",
    title: "Yoruba Creation Mythology",
    description: "Animated retelling of how Olodumare created the world according to Yoruba tradition",
    duration: "28:30",
    thumbnail: "/api/placeholder/480/270",
    category: "folklore",
    region: "West Africa",
    language: "Yoruba",
    subtitles: ["English", "Yoruba", "French"],
    views: 156789,
    rating: 4.9,
    uploadDate: "2024-01-10",
    featured: true,
    premium: false
  },
  {
    id: "3",
    title: "Ethiopian Coffee Ceremony",
    description: "Join a traditional Ethiopian coffee ceremony and learn about this sacred cultural practice",
    duration: "18:45",
    thumbnail: "/api/placeholder/480/270",
    category: "culture",
    region: "East Africa",
    language: "Amharic",
    subtitles: ["English", "Amharic"],
    views: 67234,
    rating: 4.7,
    uploadDate: "2024-01-08",
    featured: false,
    premium: true
  }
];

export default function MyBlakTV() {
  const { user, isAuthenticated, hasTier } = useAuth();
  const [videos, setVideos] = useState<Video[]>(featuredVideos);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const canAccessHD = hasTier("basic");
  const canAccessPremium = hasTier("premium");
  const canAccess4K = hasTier("legacy");

  const toggleWatchlist = (videoId: string) => {
    if (!isAuthenticated) return;
    setWatchlist(prev => 
      prev.includes(videoId) 
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId]
    );
  };

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === "all" || video.category === selectedCategory;
    const matchesRegion = selectedRegion === "all" || video.region === selectedRegion;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const canAccess = !video.premium || canAccessPremium;
    return matchesCategory && matchesRegion && matchesSearch && canAccess;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-white hover:bg-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <h1 className="font-display text-3xl font-bold">
                MyBlak <span className="text-golden-yellow">TV</span>
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              {!isAuthenticated ? (
                <Link href="/auth">
                  <Button className="bg-golden-yellow text-gray-900 hover:bg-amber-400">
                    Sign In to Watch
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-burnt-orange">
                    {user?.tier === 'free' ? 'Free Tier' : 
                     user?.tier === 'basic' ? 'Basic' :
                     user?.tier === 'premium' ? 'Premium' : 'Legacy+'}
                  </Badge>
                  <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                    My Watchlist
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search videos, stories, documentaries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px] bg-gray-700 border-gray-600 text-white">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-[150px] bg-gray-700 border-gray-600 text-white">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="West Africa">West Africa</SelectItem>
                  <SelectItem value="East Africa">East Africa</SelectItem>
                  <SelectItem value="Central Africa">Central Africa</SelectItem>
                  <SelectItem value="Southern Africa">Southern Africa</SelectItem>
                  <SelectItem value="North Africa">North Africa</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex border border-gray-600 rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="text-white hover:bg-gray-700"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="text-white hover:bg-gray-700"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Categories */}
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-4">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedCategory === "all" 
                          ? "bg-burnt-orange text-white" 
                          : "hover:bg-gray-700 text-gray-300"
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map(category => (
                      <div key={category.id}>
                        <button
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                            selectedCategory === category.id 
                              ? "bg-burnt-orange text-white" 
                              : "hover:bg-gray-700 text-gray-300"
                          }`}
                        >
                          <span className="flex items-center">
                            <span className="mr-2">{category.icon}</span>
                            {category.name}
                          </span>
                          <span className="text-sm opacity-70">{category.count}</span>
                        </button>
                        {selectedCategory === category.id && (
                          <p className="text-xs text-gray-400 px-3 py-1">
                            {category.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tier Benefits */}
              {!isAuthenticated && (
                <Card className="bg-gray-800 border-golden-yellow">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-white mb-2">Join MyBlak TV</h4>
                    <p className="text-sm text-gray-300 mb-4">
                      Sign up to access HD videos and create your watchlist.
                    </p>
                    <Link href="/auth">
                      <Button className="w-full bg-golden-yellow text-gray-900 hover:bg-amber-400">
                        Sign Up Free
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              {isAuthenticated && user?.tier === 'free' && (
                <Card className="bg-gray-800 border-burnt-orange">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-white mb-2">Upgrade Your Experience</h4>
                    <div className="space-y-2 text-sm text-gray-300 mb-4">
                      <div>• HD Video Quality</div>
                      <div>• Unlimited Watching</div>
                      <div>• Exclusive Documentaries</div>
                      <div>• Download for Offline</div>
                    </div>
                    <Button className="w-full bg-burnt-orange text-white hover:bg-firebrick">
                      Upgrade to Basic
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Videos Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-gray-400">
                Showing {filteredVideos.length} videos
                {selectedCategory !== "all" && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              </p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-gray-800 border-gray-700">
                      <div className="relative">
                        <div className="aspect-video bg-gradient-to-br from-burnt-orange/20 to-golden-yellow/20 flex items-center justify-center">
                          <Play className="h-16 w-16 text-white/80" />
                        </div>
                        
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="lg" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                            <Play className="h-6 w-6 mr-2" />
                            Play
                          </Button>
                        </div>
                        
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          {video.duration}
                        </div>
                        
                        {video.featured && (
                          <Badge className="absolute top-2 left-2 bg-golden-yellow text-gray-900">
                            Featured
                          </Badge>
                        )}
                        
                        {video.premium && (
                          <Badge className="absolute top-2 right-2 bg-burnt-orange text-white">
                            Premium
                          </Badge>
                        )}

                        {isAuthenticated && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="absolute top-2 right-2 text-white hover:text-golden-yellow"
                            onClick={() => toggleWatchlist(video.id)}
                          >
                            <Bookmark 
                              className={`h-4 w-4 ${
                                watchlist.includes(video.id) ? 'fill-golden-yellow text-golden-yellow' : ''
                              }`} 
                            />
                          </Button>
                        )}
                      </div>

                      <CardContent className="p-4">
                        <div className="mb-2">
                          <h3 className="font-semibold text-white group-hover:text-golden-yellow transition-colors line-clamp-2">
                            {video.title}
                          </h3>
                          <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                            {video.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                          <span>{video.region}</span>
                          <span>{video.language}</span>
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3 text-sm">
                            <div className="flex items-center">
                              <Eye className="h-3 w-3 mr-1" />
                              {video.views.toLocaleString()}
                            </div>
                            <div className="flex items-center">
                              <Star className="h-3 w-3 mr-1 fill-golden-yellow text-golden-yellow" />
                              {video.rating}
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            {video.subtitles.length > 0 && (
                              <Volume2 className="h-3 w-3 text-gray-400" />
                            )}
                          </div>
                        </div>

                        <Button size="sm" className="w-full bg-burnt-orange hover:bg-firebrick text-white">
                          <Play className="h-4 w-4 mr-2" />
                          Watch Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow bg-gray-800 border-gray-700">
                      <CardContent className="p-6">
                        <div className="grid md:grid-cols-4 gap-6">
                          <div className="aspect-video bg-gradient-to-br from-burnt-orange/20 to-golden-yellow/20 rounded-lg flex items-center justify-center relative group">
                            <Play className="h-12 w-12 text-white/80" />
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                              {video.duration}
                            </div>
                          </div>
                          
                          <div className="md:col-span-2 space-y-2">
                            <div className="flex items-start justify-between">
                              <h3 className="font-semibold text-lg text-white">{video.title}</h3>
                              {isAuthenticated && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => toggleWatchlist(video.id)}
                                  className="text-gray-400 hover:text-golden-yellow"
                                >
                                  <Bookmark 
                                    className={`h-4 w-4 ${
                                      watchlist.includes(video.id) ? 'fill-golden-yellow text-golden-yellow' : ''
                                    }`} 
                                  />
                                </Button>
                              )}
                            </div>
                            <p className="text-gray-400">{video.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>{video.region}</span>
                              <span>{video.language}</span>
                              <div className="flex items-center">
                                <Eye className="h-3 w-3 mr-1" />
                                {video.views.toLocaleString()} views
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                                {video.category}
                              </Badge>
                              {video.subtitles.map(lang => (
                                <Badge key={lang} variant="outline" className="text-xs border-gray-600 text-gray-400">
                                  {lang} subtitles
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-between">
                            <div className="text-right">
                              <div className="flex items-center justify-end space-x-1 mb-2">
                                <Star className="h-4 w-4 fill-golden-yellow text-golden-yellow" />
                                <span className="font-medium text-white">{video.rating}</span>
                              </div>
                              <div className="text-sm text-gray-400">
                                {video.uploadDate}
                              </div>
                            </div>
                            <Button className="mt-4 bg-burnt-orange hover:bg-firebrick text-white">
                              <Play className="h-4 w-4 mr-2" />
                              Watch Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {filteredVideos.length === 0 && (
              <div className="text-center py-12">
                <Play className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">No videos found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}