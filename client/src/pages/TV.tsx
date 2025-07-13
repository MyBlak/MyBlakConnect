import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, Search, Filter, Star, Eye, Clock, Globe,
  Tv, Home, Heart, Bookmark, Share, Volume2,
  SkipBack, SkipForward, Pause, Maximize,
  TrendingUp, Users, Crown, ArrowLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TvContent {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  duration?: number;
  views: number;
  likes: number;
  rating: number;
  culturalOrigin?: string;
  language: string;
  educationalValue?: string;
  isFeatured: boolean;
  isPremium: boolean;
  createdAt: string;
}

const categories = [
  "All", "History", "Folklore", "Documentaries", 
  "Interviews", "Culture & Rituals", "Music & Arts"
];

export default function TV() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContent, setSelectedContent] = useState<TvContent | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Fetch TV content
  const { data: content = [], isLoading, error } = useQuery({
    queryKey: ["/api/tv/content", selectedCategory, searchQuery],
    queryFn: () => {
      const params = new URLSearchParams();
      if (selectedCategory !== "All") params.append("category", selectedCategory);
      if (searchQuery.trim()) params.append("search", searchQuery.trim());
      return apiRequest("GET", `/api/tv/content?${params.toString()}`);
    },
  });

  // Featured content
  const featuredContent = content.filter((item: TvContent) => item.isFeatured).slice(0, 5);
  const regularContent = content.filter((item: TvContent) => !item.isFeatured);

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "N/A";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlay = (contentItem: TvContent) => {
    setSelectedContent(contentItem);
    setIsPlaying(true);
  };

  const closePlayer = () => {
    setSelectedContent(null);
    setIsPlaying(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-red-400 font-medium">Loading MyBlak TV...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Video Player Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <div className="w-full max-w-6xl mx-4">
            {/* Video Player */}
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-600/20 flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-24 w-24 text-white/80 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">{selectedContent.title}</h3>
                  <p className="text-white/70">Video player simulation</p>
                </div>
              </div>
              
              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-white/70">
                      {formatDuration(selectedContent.duration)}
                    </span>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Info */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h2 className="text-3xl font-bold mb-4">{selectedContent.title}</h2>
                <p className="text-gray-300 mb-6">{selectedContent.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge className="bg-red-600 hover:bg-red-700">
                    {selectedContent.category}
                  </Badge>
                  {selectedContent.culturalOrigin && (
                    <Badge variant="outline" className="text-white border-gray-600">
                      <Globe className="h-3 w-3 mr-1" />
                      {selectedContent.culturalOrigin}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-white border-gray-600">
                    {selectedContent.language}
                  </Badge>
                  {selectedContent.isPremium && (
                    <Badge className="bg-orange-600 hover:bg-orange-700">
                      <Crown className="h-3 w-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {selectedContent.views.toLocaleString()} views
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {selectedContent.likes.toLocaleString()} likes
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    {selectedContent.rating.toFixed(1)} rating
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 border-gray-600 hover:bg-gray-800">
                    <Heart className="h-4 w-4 mr-2" />
                    Like
                  </Button>
                  <Button variant="outline" className="border-gray-600 hover:bg-gray-800">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="border-gray-600 hover:bg-gray-800">
                    <Share className="h-4 w-4" />
                  </Button>
                </div>

                {selectedContent.educationalValue && (
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">Educational Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 text-sm">{selectedContent.educationalValue}</p>
                    </CardContent>
                  </Card>
                )}

                <Button 
                  onClick={closePlayer}
                  variant="outline" 
                  className="w-full border-gray-600 hover:bg-gray-800"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Browse
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-red-400 hover:text-red-300">
                <Home className="h-5 w-5" />
                <span className="text-sm">Back to MyBlak</span>
              </Link>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                  <Tv className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold">MyBlak TV</h1>
              </div>
            </div>

            {/* Search */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search African content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Grid
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="bg-red-600 hover:bg-red-700"
                >
                  List
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="bg-gray-800 border-gray-700">
            {categories.map((category) => (
              <TabsTrigger 
                key={category} 
                value={category}
                className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {error ? (
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8 text-center">
              <Tv className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Unable to Load Content
              </h3>
              <p className="text-gray-400 mb-6">
                We're having trouble loading the content. Please try again later.
              </p>
              <Button 
                onClick={() => window.location.reload()} 
                className="bg-red-600 hover:bg-red-700"
              >
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Featured Content */}
            {featuredContent.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Star className="h-6 w-6 text-orange-400" />
                  Featured Content
                </h2>
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {featuredContent.map((item: TvContent) => (
                    <Card 
                      key={item.id} 
                      className="bg-gray-800 border-gray-700 hover:border-red-600 transition-all cursor-pointer group"
                      onClick={() => handlePlay(item)}
                    >
                      <div className="aspect-video bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-t-lg relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                          <Play className="h-12 w-12 text-white/80 group-hover:scale-110 transition-transform" />
                        </div>
                        <Badge className="absolute top-3 left-3 bg-orange-600 hover:bg-orange-700">
                          Featured
                        </Badge>
                        {item.isPremium && (
                          <Badge className="absolute top-3 right-3 bg-yellow-600 hover:bg-yellow-700">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      <CardHeader>
                        <CardTitle className="text-white line-clamp-2">{item.title}</CardTitle>
                        <CardDescription className="text-gray-400 line-clamp-2">
                          {item.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                          <Badge variant="outline" className="text-red-400 border-red-600">
                            {item.category}
                          </Badge>
                          <span>{formatDuration(item.duration)}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {item.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {item.likes.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Regular Content */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-red-400" />
                {selectedCategory === "All" ? "All Content" : selectedCategory}
              </h2>
              
              {content.length === 0 ? (
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-12 text-center">
                    <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      No Content Found
                    </h3>
                    <p className="text-gray-400 mb-6">
                      {searchQuery ? 
                        `No content matches "${searchQuery}". Try different keywords.` :
                        "No content available in this category yet."
                      }
                    </p>
                    {searchQuery && (
                      <Button 
                        onClick={() => setSearchQuery("")}
                        variant="outline"
                        className="border-gray-600 hover:bg-gray-800"
                      >
                        Clear Search
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <div className={cn(
                  viewMode === "grid" 
                    ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "space-y-4"
                )}>
                  {regularContent.map((item: TvContent) => (
                    <Card 
                      key={item.id} 
                      className={cn(
                        "bg-gray-800 border-gray-700 hover:border-red-600 transition-all cursor-pointer group",
                        viewMode === "list" && "flex flex-row"
                      )}
                      onClick={() => handlePlay(item)}
                    >
                      <div className={cn(
                        "bg-gradient-to-br from-red-600/20 to-orange-600/20 relative overflow-hidden",
                        viewMode === "grid" ? "aspect-video rounded-t-lg" : "w-48 rounded-l-lg"
                      )}>
                        <div className="absolute inset-0 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                          <Play className="h-8 w-8 text-white/80 group-hover:scale-110 transition-transform" />
                        </div>
                        {item.isPremium && (
                          <Badge className="absolute top-2 right-2 bg-yellow-600 hover:bg-yellow-700 text-xs">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      <div className="flex-1 p-4">
                        <h3 className="font-semibold text-white mb-2 line-clamp-2">{item.title}</h3>
                        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                          <Badge variant="outline" className="text-red-400 border-red-600 text-xs">
                            {item.category}
                          </Badge>
                          <span>{formatDuration(item.duration)}</span>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {item.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {item.likes.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h3 className="text-xl font-semibold mb-4">MyBlak TV</h3>
          <p className="text-gray-400 mb-6">
            Celebrating African heritage through authentic documentaries, cultural stories, and educational content.
          </p>
          <div className="flex justify-center items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              42,000+ viewers
            </span>
            <span className="flex items-center gap-1">
              <Tv className="h-4 w-4" />
              500+ videos
            </span>
            <span className="flex items-center gap-1">
              <Globe className="h-4 w-4" />
              54 countries
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}