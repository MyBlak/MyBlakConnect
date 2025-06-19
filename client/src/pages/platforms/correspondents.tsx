import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Camera, 
  Upload,
  MapPin,
  Clock,
  Eye,
  Heart,
  MessageCircle,
  DollarSign,
  ArrowLeft,
  Plus,
  Filter,
  Search,
  Star,
  Award,
  Play,
  Image as ImageIcon,
  FileText,
  Video
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

interface Story {
  id: string;
  title: string;
  description: string;
  type: "photo" | "video" | "article";
  contributor: {
    name: string;
    location: string;
    verified: boolean;
    stories: number;
  };
  location: {
    town: string;
    region: string;
    country: string;
    coordinates: string;
  };
  category: string;
  tribe: string;
  views: number;
  likes: number;
  comments: number;
  publishDate: string;
  featured: boolean;
  premium: boolean;
  earnings: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

const categories: Category[] = [
  { id: "festival", name: "Local Festivals", icon: "🎭", count: 89, description: "Cultural celebrations and ceremonies" },
  { id: "daily-life", name: "Daily Life", icon: "🏠", count: 156, description: "Everyday activities and traditions" },
  { id: "craft", name: "Craft in Action", icon: "🎨", count: 67, description: "Traditional crafts and artisans" },
  { id: "food", name: "Food & Cuisine", icon: "🍲", count: 98, description: "Local foods and cooking traditions" },
  { id: "history", name: "Ancestral Stories", icon: "📚", count: 45, description: "Local histories and oral traditions" },
  { id: "nature", name: "Nature & Landscape", icon: "🌍", count: 76, description: "Natural beauty and environments" }
];

const featuredStories: Story[] = [
  {
    id: "1",
    title: "Yam Festival in Igboland",
    description: "The annual New Yam Festival marks the end of the farming season and celebrates the harvest in traditional Igbo culture.",
    type: "video",
    contributor: {
      name: "Chidi Okafor",
      location: "Enugu, Nigeria",
      verified: true,
      stories: 23
    },
    location: {
      town: "Enugu",
      region: "Southeast Nigeria",
      country: "Nigeria",
      coordinates: "6.5244°N, 7.5086°E"
    },
    category: "festival",
    tribe: "Igbo",
    views: 12543,
    likes: 1205,
    comments: 89,
    publishDate: "2024-01-15",
    featured: true,
    premium: false,
    earnings: 125.50
  },
  {
    id: "2",
    title: "Traditional Kente Weaving",
    description: "Master weaver demonstrates the intricate process of creating authentic Kente cloth patterns passed down through generations.",
    type: "photo",
    contributor: {
      name: "Akosua Mensah",
      location: "Kumasi, Ghana",
      verified: true,
      stories: 41
    },
    location: {
      town: "Kumasi",
      region: "Ashanti Region",
      country: "Ghana",
      coordinates: "6.6885°N, 1.6244°W"
    },
    category: "craft",
    tribe: "Ashanti",
    views: 8967,
    likes: 856,
    comments: 67,
    publishDate: "2024-01-12",
    featured: true,
    premium: false,
    earnings: 89.75
  },
  {
    id: "3",
    title: "Coffee Ceremony Tradition",
    description: "Experience the sacred Ethiopian coffee ceremony, a cornerstone of social and spiritual life in Ethiopian communities.",
    type: "article",
    contributor: {
      name: "Tigist Haile",
      location: "Addis Ababa, Ethiopia",
      verified: false,
      stories: 12
    },
    location: {
      town: "Addis Ababa",
      region: "Central Ethiopia",
      country: "Ethiopia",
      coordinates: "9.0320°N, 38.7469°E"
    },
    category: "daily-life",
    tribe: "Amhara",
    views: 5432,
    likes: 423,
    comments: 34,
    publishDate: "2024-01-10",
    featured: false,
    premium: true,
    earnings: 54.25
  }
];

export default function CorrespondentsPortal() {
  const { user, isAuthenticated, hasRole, hasTier } = useAuth();
  const [stories, setStories] = useState<Story[]>(featuredStories);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  const isCorrespondent = hasRole("correspondent");
  const canViewBehindScenes = hasTier("premium");
  const canSubmitRequests = hasTier("legacy");

  const filteredStories = stories.filter(story => {
    const matchesCategory = selectedCategory === "all" || story.category === selectedCategory;
    const matchesRegion = selectedRegion === "all" || story.location.region.includes(selectedRegion);
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.tribe.toLowerCase().includes(searchQuery.toLowerCase());
    const canAccess = !story.premium || canViewBehindScenes;
    return matchesCategory && matchesRegion && matchesSearch && canAccess;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "photo": return <ImageIcon className="h-4 w-4" />;
      case "video": return <Video className="h-4 w-4" />;
      case "article": return <FileText className="h-4 w-4" />;
      default: return <Camera className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "photo": return "bg-blue-100 text-blue-800";
      case "video": return "bg-red-100 text-red-800";
      case "article": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <h1 className="font-display text-3xl font-bold text-dark-brown">
                Correspondents Portal
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              {!isAuthenticated ? (
                <Link href="/auth">
                  <Button className="bg-cyan-500 text-white hover:bg-cyan-600">
                    Join as Correspondent
                  </Button>
                </Link>
              ) : isCorrespondent ? (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-cyan-600">Correspondent</Badge>
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Submit Story
                  </Button>
                  <Button variant="outline">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Earnings
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-blue-600">
                    {user?.tier === 'free' ? 'View Only' : 
                     user?.tier === 'basic' ? 'Comment' :
                     user?.tier === 'premium' ? 'Behind Scenes' : 'Submit Requests'}
                  </Badge>
                  <Button variant="outline">
                    Become Correspondent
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
                  placeholder="Search stories, locations, tribes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="West Africa">West Africa</SelectItem>
                  <SelectItem value="East Africa">East Africa</SelectItem>
                  <SelectItem value="Central Africa">Central Africa</SelectItem>
                  <SelectItem value="Southern Africa">Southern Africa</SelectItem>
                  <SelectItem value="North Africa">North Africa</SelectItem>
                </SelectContent>
              </Select>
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
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    Story Categories
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedCategory === "all" 
                          ? "bg-cyan-500 text-white" 
                          : "hover:bg-gray-100"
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
                              ? "bg-cyan-500 text-white" 
                              : "hover:bg-gray-100"
                          }`}
                        >
                          <span className="flex items-center">
                            <span className="mr-2">{category.icon}</span>
                            {category.name}
                          </span>
                          <span className="text-sm opacity-70">{category.count}</span>
                        </button>
                        {selectedCategory === category.id && (
                          <p className="text-xs text-gray-500 px-3 py-1">
                            {category.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Correspondent Info */}
              {isCorrespondent && (
                <Card className="border-cyan-500">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Your Stats</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Stories Published</span>
                        <span className="font-semibold">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Views</span>
                        <span className="font-semibold">45.2K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Earnings</span>
                        <span className="font-semibold text-green-600">$1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Pending Review</span>
                        <span className="font-semibold text-orange-600">3</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 text-white">
                      View Dashboard
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Access Levels */}
              {!isAuthenticated && (
                <Card className="border-cyan-500">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Become a Correspondent</h4>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div>• Share your community's stories</div>
                      <div>• Earn money for approved content</div>
                      <div>• Connect your culture to the world</div>
                      <div>• Build your storytelling portfolio</div>
                    </div>
                    <Link href="/auth">
                      <Button className="w-full bg-cyan-500 text-white hover:bg-cyan-600">
                        Join Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              {!canViewBehindScenes && isAuthenticated && (
                <Card className="border-blue-600">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Upgrade for More</h4>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div>• Behind-the-scenes content</div>
                      <div>• Early access to stories</div>
                      <div>• Submit story requests</div>
                      <div>• Direct contributor messaging</div>
                    </div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      Upgrade to Premium
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Top Contributors */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold text-dark-brown mb-4">Top Contributors</h4>
                  <div className="space-y-3">
                    {stories.slice(0, 3).map((story, index) => (
                      <div key={story.id} className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-cyan-100 rounded-full">
                          <span className="text-sm font-bold text-cyan-600">{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{story.contributor.name}</p>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <span>{story.contributor.location}</span>
                            {story.contributor.verified && (
                              <Award className="h-3 w-3 text-green-500" />
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">{story.contributor.stories}</p>
                          <p className="text-xs text-gray-500">stories</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Stories Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredStories.length} stories
                {selectedCategory !== "all" && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
                        {story.type === "video" ? (
                          <Play className="h-16 w-16 text-cyan-600/60" />
                        ) : story.type === "photo" ? (
                          <ImageIcon className="h-16 w-16 text-blue-600/60" />
                        ) : (
                          <FileText className="h-16 w-16 text-green-600/60" />
                        )}
                      </div>
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button size="lg" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                          {getTypeIcon(story.type)}
                          <span className="ml-2">
                            {story.type === "video" ? "Watch" : story.type === "photo" ? "View" : "Read"}
                          </span>
                        </Button>
                      </div>
                      
                      {story.featured && (
                        <Badge className="absolute top-2 left-2 bg-golden-yellow text-dark-brown">
                          Featured
                        </Badge>
                      )}
                      
                      {story.premium && (
                        <Badge className="absolute top-2 right-2 bg-blue-600 text-white">
                          Premium
                        </Badge>
                      )}

                      <Badge className={`absolute bottom-2 left-2 ${getTypeColor(story.type)}`}>
                        {getTypeIcon(story.type)}
                        <span className="ml-1 capitalize">{story.type}</span>
                      </Badge>
                    </div>

                    <CardContent className="p-6">
                      <div className="mb-3">
                        <h3 className="font-semibold text-lg text-dark-brown group-hover:text-cyan-600 transition-colors line-clamp-2">
                          {story.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                          {story.description}
                        </p>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Camera className="h-3 w-3 mr-2" />
                          <span className="font-medium">{story.contributor.name}</span>
                          {story.contributor.verified && (
                            <Award className="h-3 w-3 ml-1 text-green-500" />
                          )}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-3 w-3 mr-2" />
                          <span>{story.location.town}, {story.location.country}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Badge variant="outline" className="text-xs">
                            {story.tribe}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center">
                            <Eye className="h-3 w-3 mr-1" />
                            {story.views.toLocaleString()}
                          </div>
                          <div className="flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            {story.likes}
                          </div>
                          <div className="flex items-center">
                            <MessageCircle className="h-3 w-3 mr-1" />
                            {story.comments}
                          </div>
                        </div>
                        <span>{story.publishDate}</span>
                      </div>

                      {isCorrespondent && story.contributor.name === user?.firstName && (
                        <div className="flex items-center justify-between pt-3 border-t">
                          <span className="text-sm text-gray-600">Earnings</span>
                          <span className="font-semibold text-green-600">
                            ${story.earnings.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredStories.length === 0 && (
              <div className="text-center py-12">
                <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No stories found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}

            {/* Call to Action */}
            {!isCorrespondent && isAuthenticated && (
              <Card className="mt-8 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
                <CardContent className="p-8 text-center">
                  <Camera className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold text-dark-brown mb-4">
                    Share Your Community's Story
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Become a MyBlak correspondent and earn money while sharing the beautiful stories, 
                    traditions, and daily life of your community with the world.
                  </p>
                  <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Plus className="h-5 w-5 mr-2" />
                    Apply as Correspondent
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}