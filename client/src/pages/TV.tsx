import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Search, 
  Filter, 
  Clock,
  Eye,
  Star,
  Plus,
  User,
  Settings,
  Moon,
  Sun,
  Lock,
  LogIn,
  Video,
  Heart,
  Share2,
  Download,
  Volume2,
  Maximize,
  Pause,
  SkipBack,
  SkipForward,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  BookmarkPlus,
  Headphones,
  Monitor,
  Smartphone,
  Cast,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  TrendingUp,
  Award,
  Globe
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

interface TvContent {
  id: string;
  title: string;
  description: string;
  category: string;
  author: string;
  tags: string[];
  quality: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration: number;
  views: number;
  likes: number;
  rating: number;
  ratingCount: number;
  isPublished: boolean;
  isFeatured: boolean;
  isPremium: boolean;
  culturalOrigin: string;
  language: string;
  educationalValue: string;
  ageRating: string;
  releaseYear: number;
  castMembers: string[];
  crew: any;
  culturalContext: string;
  subcategory: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export default function TV() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedVideo, setSelectedVideo] = useState<TvContent | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quality, setQuality] = useState("HD");
  const [showControls, setShowControls] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  const { theme } = useTheme();
  const toggleTheme = () => {}; // Placeholder for theme toggle
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Fetch TV content from API
  const { data: tvContent = [], isLoading, error, refetch } = useQuery({
    queryKey: ["/api/tv/content"],
    retry: 3,
    refetchInterval: 15000, // Refresh every 15 seconds
    staleTime: 5000, // Consider data stale after 5 seconds
  });

  // Log content for debugging
  useEffect(() => {
    if (Array.isArray(tvContent) && tvContent.length > 0) {
      console.log(`TV Platform loaded ${tvContent.length} published content items:`, tvContent.map((c: any) => ({ id: c.id, title: c.title, category: c.category })));
    } else {
      console.log('No TV content loaded or empty array');
    }
  }, [tvContent]);

  const categories = [
    { id: "all", name: "All", color: "bg-gray-500", icon: Grid3X3 },
    { id: "history", name: "History", color: "bg-blue-500", icon: Award },
    { id: "folklore", name: "Folklore", color: "bg-purple-500", icon: BookmarkPlus },
    { id: "documentaries", name: "Documentaries", color: "bg-green-500", icon: Video },
    { id: "interviews", name: "Interviews", color: "bg-orange-500", icon: MessageSquare },
    { id: "culture", name: "Culture & Rituals", color: "bg-red-500", icon: Globe },
    { id: "music", name: "Music & Arts", color: "bg-pink-500", icon: Headphones },
  ];

  // Filter content based on search and category
  const filteredContent = (tvContent as TvContent[]).filter((content) => {
    const matchesSearch = !searchTerm || 
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.culturalOrigin.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory;
    
    return matchesSearch && matchesCategory && content.isPublished;
  });

  const featuredContent = (tvContent as TvContent[]).filter(content => content.isFeatured && content.isPublished);
  const trendingContent = (tvContent as TvContent[])
    .filter(content => content.isPublished)
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  const handleVideoClick = (video: TvContent) => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to watch videos.",
        variant: "destructive",
      });
      return;
    }
    
    setSelectedVideo(video);
    setShowPlayer(true);
    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(video.duration || 1800); // Default 30 minutes
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
  };

  const handleQualityChange = (newQuality: string) => {
    setQuality(newQuality);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from likes" : "Added to likes",
      description: isLiked ? "Video removed from your liked videos" : "Video added to your liked videos",
    });
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Removed from watchlist" : "Added to watchlist",
      description: isBookmarked ? "Video removed from your watchlist" : "Video saved to your watchlist",
    });
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  // Video Player Component
  const VideoPlayer = () => {
    if (!selectedVideo) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black z-50 flex items-center justify-center"
      >
        {/* Video Container */}
        <div className="relative w-full h-full max-w-7xl mx-auto">
          {/* Video Element Placeholder */}
          <div className="w-full h-full bg-gray-900 flex items-center justify-center relative group">
            <img 
              src={selectedVideo.thumbnailUrl || "/api/placeholder/1920/1080"}
              alt={selectedVideo.title}
              className="w-full h-full object-cover"
            />
            
            {/* Video Overlay */}
            <div className="absolute inset-0 bg-black/30" />
            
            {/* Play/Pause Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePlayPause}
              className="absolute inset-0 flex items-center justify-center"
            >
              {isPlaying ? (
                <Pause className="h-20 w-20 text-white bg-black/50 rounded-full p-4" />
              ) : (
                <Play className="h-20 w-20 text-white bg-black/50 rounded-full p-4" />
              )}
            </motion.button>

            {/* Video Controls */}
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6"
                >
                  {/* Progress Bar */}
                  <div className="w-full mb-4">
                    <div className="flex items-center gap-2 text-white text-sm mb-2">
                      <span>{formatDuration(currentTime)}</span>
                      <div className="flex-1 bg-gray-600 rounded-full h-1 relative">
                        <div 
                          className="bg-amber-500 h-1 rounded-full"
                          style={{ width: `${(currentTime / duration) * 100}%` }}
                        />
                      </div>
                      <span>{formatDuration(duration)}</span>
                    </div>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" onClick={() => handleSeek(Math.max(0, currentTime - 10))}>
                        <SkipBack className="h-5 w-5 text-white" />
                      </Button>
                      
                      <Button variant="ghost" size="sm" onClick={handlePlayPause}>
                        {isPlaying ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-white" />}
                      </Button>
                      
                      <Button variant="ghost" size="sm" onClick={() => handleSeek(Math.min(duration, currentTime + 10))}>
                        <SkipForward className="h-5 w-5 text-white" />
                      </Button>

                      <div className="flex items-center gap-2">
                        <Volume2 className="h-5 w-5 text-white" />
                        <div className="w-20 bg-gray-600 rounded-full h-1">
                          <div 
                            className="bg-white h-1 rounded-full"
                            style={{ width: `${volume * 100}%` }}
                          />
                        </div>
                      </div>

                      <span className="text-white text-sm">{quality}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={handleLike}>
                        <ThumbsUp className={`h-5 w-5 ${isLiked ? 'text-amber-500' : 'text-white'}`} />
                      </Button>
                      
                      <Button variant="ghost" size="sm" onClick={handleBookmark}>
                        <BookmarkPlus className={`h-5 w-5 ${isBookmarked ? 'text-amber-500' : 'text-white'}`} />
                      </Button>
                      
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-5 w-5 text-white" />
                      </Button>
                      
                      <Button variant="ghost" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
                        <Maximize className="h-5 w-5 text-white" />
                      </Button>
                      
                      <Button variant="ghost" size="sm" onClick={() => setShowPlayer(false)}>
                        <span className="text-white text-xl">×</span>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Video Info Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            className="absolute top-0 right-0 w-96 h-full bg-gray-900 bg-opacity-95 p-6 overflow-y-auto"
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-2">{selectedVideo.title}</h2>
                <p className="text-gray-300 text-sm mb-4">{selectedVideo.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {formatViews(selectedVideo.views)} views
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    {selectedVideo.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current text-yellow-500" />
                    {selectedVideo.rating.toFixed(1)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">{selectedVideo.category}</Badge>
                  <Badge variant="outline">{selectedVideo.culturalOrigin}</Badge>
                  <Badge variant="outline">{selectedVideo.language}</Badge>
                  <Badge variant="outline">{selectedVideo.ageRating}</Badge>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Creator</h3>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/api/placeholder/40/40" />
                    <AvatarFallback>{selectedVideo.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-white font-medium">{selectedVideo.author}</p>
                    <p className="text-gray-400 text-sm">Cultural Heritage Specialist</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Cultural Context</h3>
                <p className="text-gray-300 text-sm">{selectedVideo.culturalContext}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Educational Value</h3>
                <p className="text-gray-300 text-sm">{selectedVideo.educationalValue}</p>
              </div>

              {selectedVideo.castMembers && selectedVideo.castMembers.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Featured</h3>
                  <ul className="space-y-1">
                    {selectedVideo.castMembers.map((member, index) => (
                      <li key={index} className="text-gray-300 text-sm">{member}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedVideo.tags && selectedVideo.tags.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedVideo.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={myBlakLogo} alt="MyBlak" className="h-10 w-auto" />
              <div>
                <h1 className="text-2xl font-bold text-amber-500">MyBlak TV</h1>
                <p className="text-sm text-gray-400">Celebrating African Heritage</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-80 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <Avatar>
                    <AvatarImage src="/api/placeholder/40/40" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">User</span>
                </div>
              ) : (
                <Button onClick={() => window.location.href = '/api/login'}>
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Featured Content */}
      {featuredContent.length > 0 && (
        <section className="relative h-[70vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${featuredContent[0]?.thumbnailUrl || '/api/placeholder/1920/1080'})` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl">
                <Badge className="mb-4 bg-amber-600 text-white">Featured</Badge>
                <h2 className="text-5xl font-bold mb-4">{featuredContent[0]?.title}</h2>
                <p className="text-xl text-gray-300 mb-6 line-clamp-3">
                  {featuredContent[0]?.description}
                </p>
                
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-300">
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current text-yellow-500" />
                    {featuredContent[0]?.rating.toFixed(1)}
                  </span>
                  <span>{featuredContent[0]?.releaseYear}</span>
                  <span>{featuredContent[0]?.ageRating}</span>
                  <span>{formatDuration(featuredContent[0]?.duration || 1800)}</span>
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    size="lg" 
                    className="bg-white text-black hover:bg-gray-200"
                    onClick={() => handleVideoClick(featuredContent[0])}
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Watch Now
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                    <Plus className="mr-2 h-5 w-5" />
                    My List
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-4 pb-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`whitespace-nowrap flex items-center gap-2 ${
                    selectedCategory === category.id 
                      ? "bg-amber-600 hover:bg-amber-700" 
                      : "border-gray-600 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      {trendingContent.length > 0 && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-6 w-6 text-amber-500" />
              <h2 className="text-2xl font-bold">Trending Now</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {trendingContent.map((content, index) => (
                <motion.div
                  key={content.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group cursor-pointer"
                  onClick={() => handleVideoClick(content)}
                >
                  <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <img 
                      src={content.thumbnailUrl || "/api/placeholder/320/180"} 
                      alt={content.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-red-600 text-white text-xs">#{index + 1}</Badge>
                    </div>
                  </div>
                  <h3 className="text-sm font-medium mt-2 line-clamp-2">{content.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {selectedCategory === "all" ? "All Content" : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <div className="text-sm text-gray-400">
              {filteredContent.length} video{filteredContent.length !== 1 ? 's' : ''} found
            </div>
          </div>

          {/* Content Grid/List */}
          {isLoading ? (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"} gap-6`}>
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-lg animate-pulse">
                  <div className="aspect-video bg-gray-700 rounded-t-lg"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredContent.length > 0 ? (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"} gap-6`}>
              {filteredContent.map((content, index) => (
                <motion.div
                  key={content.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="bg-gray-900 border-gray-800 hover:bg-gray-800 transition-colors cursor-pointer group overflow-hidden" onClick={() => handleVideoClick(content)}>
                    <div className={`${viewMode === "grid" ? "aspect-video" : "aspect-video md:aspect-auto md:h-48"} bg-gray-800 rounded-t-lg overflow-hidden relative`}>
                      <img 
                        src={content.thumbnailUrl || "/api/placeholder/320/180"} 
                        alt={content.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Eye className="h-4 w-4 text-white" />
                        <span className="text-xs text-white">{formatViews(content.views)}</span>
                      </div>
                      {content.isFeatured && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-red-600 text-white">Featured</Badge>
                        </div>
                      )}
                      {content.isPremium && (
                        <div className="absolute bottom-2 left-2">
                          <Badge className="bg-amber-600 text-white flex items-center gap-1">
                            <Award className="h-3 w-3" />
                            Premium
                          </Badge>
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2">
                        <Badge variant="secondary" className="bg-black/70 text-white border-none text-xs">
                          {formatDuration(content.duration || 1800)}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-800 text-xs">
                          {content.category}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {content.culturalOrigin}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-white group-hover:text-amber-500 transition-colors mb-2 line-clamp-2">
                        {content.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                        {content.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-current text-yellow-500 mr-1" />
                            <span className="text-sm text-gray-300">{content.rating.toFixed(1)}</span>
                          </div>
                          <div className="flex items-center text-gray-400">
                            <span className="text-xs">By {content.author}</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black">
                          <Play className="h-3 w-3 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No content found</p>
                <p className="text-sm mt-2">Try adjusting your search or category filter</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Player Modal */}
      <AnimatePresence>
        {showPlayer && <VideoPlayer />}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={myBlakLogo} alt="MyBlak" className="h-8 w-auto" />
              <div>
                <p className="text-sm text-gray-400">© 2024 MyBlak TV. Celebrating African Heritage.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="sm">About</Button>
              <Button variant="ghost" size="sm">Privacy</Button>
              <Button variant="ghost" size="sm">Terms</Button>
              <Button variant="ghost" size="sm">Support</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}