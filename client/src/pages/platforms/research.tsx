import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  BookOpen, 
  Search,
  Filter,
  Clock,
  User,
  MapPin,
  Calendar,
  Download,
  Bookmark,
  ArrowLeft,
  FileText,
  Award,
  Eye,
  Share
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    credentials: string;
    institution: string;
  };
  category: string;
  region: string;
  tribe: string;
  timePeriod: string;
  readTime: number;
  publishDate: string;
  views: number;
  verified: boolean;
  downloadable: boolean;
  citations: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

const categories: Category[] = [
  { id: "kingdoms", name: "Kingdoms & Monarchies", icon: "👑", count: 89, description: "African royal histories and governance systems" },
  { id: "migration", name: "Migration Patterns", icon: "🗺️", count: 67, description: "Historical movements of African peoples" },
  { id: "oral-traditions", name: "Oral Traditions", icon: "📜", count: 134, description: "Spoken histories and cultural narratives" },
  { id: "festivals", name: "Festivals & Rituals", icon: "🎭", count: 98, description: "Cultural celebrations and ceremonial practices" },
  { id: "languages", name: "Languages & Linguistics", icon: "🗣️", count: 76, description: "African language families and evolution" },
  { id: "archaeology", name: "Archaeological Discoveries", icon: "🏺", count: 45, description: "Ancient African civilizations and artifacts" }
];

const featuredArticles: Article[] = [
  {
    id: "1",
    title: "The Kingdom of Kush: Africa's Forgotten Superpower",
    excerpt: "Exploring the magnificent civilization that ruled over Egypt and controlled trade routes between Africa and the Mediterranean for over a millennium.",
    content: "Full article content would be here...",
    author: {
      name: "Dr. Amina Hassan",
      credentials: "PhD in African History",
      institution: "University of Khartoum"
    },
    category: "kingdoms",
    region: "North Africa",
    tribe: "Nubian",
    timePeriod: "800 BCE - 350 CE",
    readTime: 12,
    publishDate: "2024-01-15",
    views: 15643,
    verified: true,
    downloadable: true,
    citations: 34
  },
  {
    id: "2",
    title: "Bantu Migration: The Great Movement That Shaped Africa",
    excerpt: "A comprehensive analysis of the Bantu expansion and its profound impact on African demographics, languages, and cultures across the continent.",
    content: "Full article content would be here...",
    author: {
      name: "Prof. Joseph Mbeki",
      credentials: "Professor of Anthropology",
      institution: "University of Cape Town"
    },
    category: "migration",
    region: "Sub-Saharan Africa",
    tribe: "Bantu",
    timePeriod: "1000 BCE - 1700 CE",
    readTime: 18,
    publishDate: "2024-01-10",
    views: 23891,
    verified: true,
    downloadable: false,
    citations: 67
  },
  {
    id: "3",
    title: "Oral Traditions of the Griot: Keepers of West African History",
    excerpt: "Examining the role of griots as living libraries who preserve centuries of history, genealogy, and cultural knowledge through song and storytelling.",
    content: "Full article content would be here...",
    author: {
      name: "Dr. Fatou Diallo",
      credentials: "PhD in Cultural Studies",
      institution: "Université Cheikh Anta Diop"
    },
    category: "oral-traditions",
    region: "West Africa",
    tribe: "Mandinka",
    timePeriod: "Medieval - Present",
    readTime: 8,
    publishDate: "2024-01-08",
    views: 9876,
    verified: true,
    downloadable: true,
    citations: 23
  }
];

export default function ResearchPortal() {
  const { user, isAuthenticated, hasTier } = useAuth();
  const [articles, setArticles] = useState<Article[]>(featuredArticles);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<string>("all");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const canDownload = hasTier("premium");
  const hasUnlimitedAccess = hasTier("basic");
  const canAccessArchives = hasTier("legacy");

  const toggleBookmark = (articleId: string) => {
    if (!isAuthenticated) return;
    setBookmarks(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const matchesRegion = selectedRegion === "all" || article.region === selectedRegion;
    const matchesTimePeriod = selectedTimePeriod === "all" || article.timePeriod.includes(selectedTimePeriod);
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tribe.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesRegion && matchesTimePeriod && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-warm-beige">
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
                Research & Archives
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              {!isAuthenticated ? (
                <Link href="/auth">
                  <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
                    Sign In to Research
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-indigo-600">
                    {user?.tier === 'free' ? '5 articles/month' : 
                     user?.tier === 'basic' ? 'Unlimited' :
                     user?.tier === 'premium' ? 'Premium Access' : 'Archive Access'}
                  </Badge>
                  <Button variant="outline">
                    <Bookmark className="h-4 w-4 mr-2" />
                    My Bookmarks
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
                  placeholder="Search articles, kingdoms, tribes, historical periods..."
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
              <Select value={selectedTimePeriod} onValueChange={setSelectedTimePeriod}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="All Periods" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Periods</SelectItem>
                  <SelectItem value="Ancient">Ancient</SelectItem>
                  <SelectItem value="Medieval">Medieval</SelectItem>
                  <SelectItem value="Colonial">Colonial</SelectItem>
                  <SelectItem value="Modern">Modern</SelectItem>
                  <SelectItem value="Contemporary">Contemporary</SelectItem>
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
                    Research Areas
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedCategory === "all" 
                          ? "bg-indigo-600 text-white" 
                          : "hover:bg-gray-100"
                      }`}
                    >
                      All Research Areas
                    </button>
                    {categories.map(category => (
                      <div key={category.id}>
                        <button
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                            selectedCategory === category.id 
                              ? "bg-indigo-600 text-white" 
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

              {/* Access Level */}
              {!isAuthenticated && (
                <Card className="border-indigo-600">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Join Research Portal</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Access verified research and bookmark articles for later reading.
                    </p>
                    <Link href="/auth">
                      <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700">
                        Sign Up Free
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              {isAuthenticated && user?.tier === 'free' && (
                <Card className="border-purple-600">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Upgrade for More</h4>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div>• Unlimited article access</div>
                      <div>• Downloadable research packs</div>
                      <div>• Exclusive archive materials</div>
                      <div>• Citation tools</div>
                    </div>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      Upgrade to Basic
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Quick Stats */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold text-dark-brown mb-4">Archive Statistics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Articles</span>
                      <span className="font-semibold">1,247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Verified Researchers</span>
                      <span className="font-semibold">89</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cultural Groups</span>
                      <span className="font-semibold">156</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Time Periods</span>
                      <span className="font-semibold">12</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Articles List */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredArticles.length} articles
                {selectedCategory !== "all" && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              </p>
            </div>

            <div className="space-y-6">
              {filteredArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {article.verified && (
                              <Badge className="bg-green-100 text-green-800">
                                <Award className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                            <Badge variant="outline">{article.category}</Badge>
                            <Badge variant="outline">{article.region}</Badge>
                          </div>
                          <h3 className="text-xl font-bold text-dark-brown hover:text-indigo-600 transition-colors cursor-pointer mb-2">
                            {article.title}
                          </h3>
                          <p className="text-gray-600 mb-4">{article.excerpt}</p>
                          
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex items-center text-sm text-gray-500">
                                <User className="h-4 w-4 mr-2" />
                                <div>
                                  <span className="font-medium text-gray-700">{article.author.name}</span>
                                  <div className="text-xs">{article.author.credentials}</div>
                                  <div className="text-xs">{article.author.institution}</div>
                                </div>
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>{article.tribe} • {article.region}</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="h-4 w-4 mr-2" />
                                <span>Period: {article.timePeriod}</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <Clock className="h-4 w-4 mr-2" />
                                <span>{article.readTime} min read</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                {article.views.toLocaleString()}
                              </div>
                              <div className="flex items-center">
                                <FileText className="h-4 w-4 mr-1" />
                                {article.citations} citations
                              </div>
                              <span>Published {article.publishDate}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {isAuthenticated && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => toggleBookmark(article.id)}
                                >
                                  <Bookmark 
                                    className={`h-4 w-4 ${
                                      bookmarks.includes(article.id) ? 'fill-indigo-600 text-indigo-600' : ''
                                    }`} 
                                  />
                                </Button>
                              )}
                              <Button size="sm" variant="ghost">
                                <Share className="h-4 w-4" />
                              </Button>
                              {canDownload && article.downloadable && (
                                <Button size="sm" variant="ghost">
                                  <Download className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t">
                        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Read Article
                        </Button>
                        <div className="text-sm text-gray-500">
                          {hasUnlimitedAccess ? 'Full access' : 
                           user?.tier === 'free' ? 'Limited access' : 
                           'Premium content'}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}