import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Heart
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

export default function TV() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { theme, setTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  const { data: tvContent = [], isLoading } = useQuery({
    queryKey: ["/api/tv/content"],
    refetchInterval: 5000, // Refetch every 5 seconds to show new uploads
  });

  const handleVideoClick = (video: any) => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to watch videos on MyBlak TV.",
        variant: "destructive",
      });
      return;
    }
    // Handle authenticated video playback
    console.log("Playing video:", video.title);
  };

  const categories = [
    { id: "all", name: "All", color: "bg-gray-500" },
    { id: "history", name: "History", color: "bg-blue-500" },
    { id: "folklore", name: "Folklore", color: "bg-purple-500" },
    { id: "documentaries", name: "Documentaries", color: "bg-green-500" },
    { id: "interviews", name: "Interviews", color: "bg-orange-500" },
    { id: "culture", name: "Culture & Rituals", color: "bg-red-500" },
    { id: "music", name: "Music & Arts", color: "bg-pink-500" },
  ];

  const featuredContent = [
    {
      id: "1",
      title: "The Great Kingdoms of Africa",
      description: "Explore the rise and fall of ancient African empires",
      duration: "45 min",
      category: "History",
      thumbnail: "/content/kingdoms.jpg",
      views: "12.5K",
      rating: 4.8,
      isNew: true,
    },
    {
      id: "2", 
      title: "Anansi Stories Collection",
      description: "Traditional West African folktales featuring the trickster spider",
      duration: "8 episodes",
      category: "Folklore",
      thumbnail: "/content/anansi.jpg",
      views: "8.3K",
      rating: 4.9,
      isNew: false,
    },
    {
      id: "3",
      title: "Modern Africa Rising",
      description: "Contemporary African innovations and success stories",
      duration: "52 min",
      category: "Documentaries", 
      thumbnail: "/content/modern-africa.jpg",
      views: "15.2K",
      rating: 4.7,
      isNew: true,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="bg-black/90 backdrop-blur border-b border-gray-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/">
              <div className="flex items-center space-x-2">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-500">MyBlak TV</span>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/tv">
                <Button variant="ghost" className="text-white hover:text-amber-500">
                  Home
                </Button>
              </Link>
              <Link href="/tv/series">
                <Button variant="ghost" className="text-white hover:text-amber-500">
                  Series
                </Button>
              </Link>
              <Link href="/tv/documentaries">
                <Button variant="ghost" className="text-white hover:text-amber-500">
                  Documentaries
                </Button>
              </Link>
              <Link href="/tv/live">
                <Button variant="ghost" className="text-white hover:text-amber-500">
                  Live
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-80 bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                />
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />
        <img
          src="/hero/african-sunset.jpg"
          alt="Featured Content"
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <Badge className="bg-red-600 text-white mb-4">
                New Episode
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Queens of Africa
              </h1>
              <p className="text-xl mb-6 text-gray-300">
                Discover the powerful women who shaped African history, from Queen Nzinga to Queen Nefertiti.
              </p>
              
              <div className="flex items-center gap-4 mb-6">
                <Badge variant="outline" className="border-white text-white">
                  Documentary Series
                </Badge>
                <div className="flex items-center text-gray-300">
                  <Star className="h-4 w-4 fill-current text-yellow-500 mr-1" />
                  <span>4.9</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>6 episodes</span>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200">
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

      {/* Categories */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-4 pb-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`whitespace-nowrap ${
                  selectedCategory === category.id 
                    ? "bg-amber-600 hover:bg-amber-700" 
                    : "border-gray-600 text-gray-300 hover:bg-gray-800"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Continue Watching */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Continue Watching</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="bg-gray-900 border-gray-800 hover:bg-gray-800 transition-colors cursor-pointer group">
                  <div className="aspect-video bg-gray-800 rounded-t-lg overflow-hidden relative">
                    <img
                      src={`/api/placeholder/300/169`}
                      alt="Content"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="bg-red-600 h-1 rounded-full">
                        <div className="bg-red-400 h-full rounded-full" style={{ width: `${Math.random() * 100}%` }} />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-sm line-clamp-2 text-white">
                      Episode {i + 1}: Traditional Ceremonies
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {Math.floor(Math.random() * 40 + 10)} min left
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Browse Content</h2>
          
          {/* Search and Filter Controls */}
          <div className="flex flex-wrap gap-4 mb-6">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-amber-500 focus:outline-none"
            >
              <option value="all">All Categories</option>
              <option value="history">History</option>
              <option value="folklore">Folklore</option>
              <option value="documentaries">Documentaries</option>
              <option value="interviews">Interviews</option>
              <option value="culture">Culture & Rituals</option>
              <option value="music">Music & Arts</option>
            </select>
            
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
              />
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading ? (
              [...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-lg animate-pulse">
                  <div className="aspect-video bg-gray-700 rounded-t-lg"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                  </div>
                </div>
              ))
            ) : (tvContent as any[]).length > 0 ? (
              (tvContent as any[]).map((content: any, index: number) => (
                <motion.div
                  key={content.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-gray-900 border-gray-800 hover:bg-gray-800 transition-colors cursor-pointer group" onClick={() => handleVideoClick(content)}>
                    <div className="aspect-video bg-gray-800 rounded-t-lg overflow-hidden relative">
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
                        <span className="text-xs text-white">{content.views?.toLocaleString() || '0'}</span>
                      </div>
                      {content.isFeatured && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-red-600 text-white">Featured</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                          {content.category}
                        </Badge>
                        <span className="text-xs text-gray-400">{content.duration ? `${Math.floor(content.duration / 60)}m` : '30m'}</span>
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
                            <span className="text-sm text-gray-300">{content.rating || '4.5'}</span>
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
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No content found matching your criteria</p>
                  <p className="text-sm mt-2">Try adjusting your search or category filter</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <Card className="bg-gray-900 border-gray-800 hover:bg-gray-800 transition-colors cursor-pointer group">
                  <div className="aspect-[3/4] bg-gray-800 rounded-lg overflow-hidden relative">
                    <img
                      src={`/api/placeholder/225/300`}
                      alt="Content"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-amber-600 text-white text-xs">
                        #{i + 1}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-500">MyBlak TV</span>
              </div>
              <p className="text-gray-400">
                Celebrating African culture through premium streaming content.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white">Content</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/tv/history">History</Link></li>
                <li><Link href="/tv/folklore">Folklore</Link></li>
                <li><Link href="/tv/documentaries">Documentaries</Link></li>
                <li><Link href="/tv/interviews">Interviews</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/tv/offline">Offline Viewing</Link></li>
                <li><Link href="/tv/subtitles">Subtitles</Link></li>
                <li><Link href="/tv/live">Live Streaming</Link></li>
                <li><Link href="/tv/kids">Kids Content</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MyBlak TV. Streaming African culture worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}