import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MapPin, 
  Calendar, 
  Users, 
  TrendingUp,
  Camera,
  Send,
  UserPlus,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

interface CommunityPost {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    location: string;
    culturalBackground: string;
    verified: boolean;
  };
  content: string;
  mediaFiles: string[];
  culturalContext?: string;
  location?: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isHighlight: boolean;
  createdAt: string;
}

interface CommunityStats {
  totalMembers: number;
  activePosts: number;
  culturalGroups: number;
  countriesRepresented: number;
}

export default function CommunitySection() {
  const { isAuthenticated, user } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    totalMembers: 0,
    activePosts: 0,
    culturalGroups: 0,
    countriesRepresented: 0
  });
  const [activeTab, setActiveTab] = useState("highlights");
  const [newPost, setNewPost] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Sample community data with authentic African diaspora content
  const samplePosts: CommunityPost[] = [
    {
      id: "1",
      author: {
        id: "u1",
        name: "Amara Okafor",
        avatar: "/api/placeholder/40/40",
        location: "Lagos, Nigeria",
        culturalBackground: "Igbo Heritage",
        verified: true
      },
      content: "Just completed my first traditional Igbo pottery piece using techniques passed down from my grandmother. The clay from our ancestral village holds so much history and spiritual energy. 🏺✨ #IgboCrafts #TraditionalArt",
      mediaFiles: ["/api/placeholder/300/200"],
      culturalContext: "Igbo Pottery Traditions",
      location: "Lagos, Nigeria",
      tags: ["IgboCrafts", "TraditionalArt", "Pottery", "Heritage"],
      likes: 234,
      comments: 45,
      shares: 12,
      isLiked: false,
      isHighlight: true,
      createdAt: "2025-01-12T10:30:00Z"
    },
    {
      id: "2",
      author: {
        id: "u2",
        name: "Kwame Asante",
        avatar: "/api/placeholder/40/40",
        location: "Accra, Ghana",
        culturalBackground: "Akan Heritage",
        verified: true
      },
      content: "Teaching my daughter the meaning behind each Adinkra symbol on our family kente. Today we learned about 'Sankofa' - the importance of learning from the past to move forward. Knowledge is power! 📚⚡",
      mediaFiles: ["/api/placeholder/300/200"],
      culturalContext: "Akan Wisdom Traditions",
      location: "Accra, Ghana",
      tags: ["Adinkra", "Kente", "Akan", "FamilyTraditions"],
      likes: 189,
      comments: 32,
      shares: 28,
      isLiked: true,
      isHighlight: true,
      createdAt: "2025-01-11T15:45:00Z"
    },
    {
      id: "3",
      author: {
        id: "u3",
        name: "Zara Mohammed",
        avatar: "/api/placeholder/40/40",
        location: "Khartoum, Sudan",
        culturalBackground: "Sudanese-Arabic",
        verified: false
      },
      content: "The aroma of freshly ground coffee beans fills our home during the traditional Sudanese coffee ceremony. Each cup tells a story, each sip connects us to generations before us. ☕️❤️",
      mediaFiles: [],
      culturalContext: "Sudanese Coffee Culture",
      location: "Khartoum, Sudan",
      tags: ["Coffee", "Sudan", "Traditions", "Family"],
      likes: 156,
      comments: 23,
      shares: 15,
      isLiked: false,
      isHighlight: false,
      createdAt: "2025-01-10T08:20:00Z"
    },
    {
      id: "4",
      author: {
        id: "u4",
        name: "Thabo Mthembu",
        avatar: "/api/placeholder/40/40",
        location: "Johannesburg, South Africa",
        culturalBackground: "Zulu Heritage",
        verified: true
      },
      content: "Ubuntu in action! Our community came together to build homes for families affected by recent floods. 'I am because we are' - this philosophy continues to guide us through challenging times. 🏠🤝",
      mediaFiles: ["/api/placeholder/300/200", "/api/placeholder/300/200"],
      culturalContext: "Ubuntu Philosophy",
      location: "Johannesburg, South Africa",
      tags: ["Ubuntu", "Community", "SocialImpact", "Zulu"],
      likes: 412,
      comments: 67,
      shares: 89,
      isLiked: true,
      isHighlight: true,
      createdAt: "2025-01-09T12:15:00Z"
    }
  ];

  const sampleStats: CommunityStats = {
    totalMembers: 127500,
    activePosts: 8920,
    culturalGroups: 320,
    countriesRepresented: 54
  };

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setPosts(samplePosts);
      setStats(sampleStats);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleShare = (postId: string) => {
    // Implement share functionality
    console.log("Sharing post:", postId);
  };

  const availableTags = [
    "Heritage", "Traditions", "Food", "Music", "Art", "Language", 
    "Festival", "Community", "Family", "Spirituality", "Ubuntu",
    "Diaspora", "Culture", "History", "Crafts", "Stories"
  ];

  const filteredPosts = () => {
    switch (activeTab) {
      case "highlights":
        return posts.filter(post => post.isHighlight);
      case "recent":
        return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case "trending":
        return posts.sort((a, b) => (b.likes + b.comments + b.shares) - (a.likes + a.comments + a.shares));
      default:
        return posts;
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              MyBlak Community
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
    <section className="py-16 px-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"
          >
            MyBlak Community
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Connect with the global African diaspora, share your heritage, and celebrate our diverse cultural tapestry
          </motion.p>
        </div>

        {/* Community Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <Card className="text-center border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">{stats.totalMembers.toLocaleString()}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Community Members</div>
            </CardContent>
          </Card>
          <Card className="text-center border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <MessageCircle className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-indigo-600">{stats.activePosts.toLocaleString()}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Active Posts</div>
            </CardContent>
          </Card>
          <Card className="text-center border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">{stats.culturalGroups}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Cultural Groups</div>
            </CardContent>
          </Card>
          <Card className="text-center border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <Globe className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-indigo-600">{stats.countriesRepresented}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Countries</div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Post Creation (Authenticated Users Only) */}
            {isAuthenticated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Share Your Cultural Journey</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="What cultural tradition or heritage story would you like to share today?"
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <div className="flex flex-wrap gap-2">
                      {availableTags.map((tag) => (
                        <Badge
                          key={tag}
                          variant={selectedTags.includes(tag) ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => {
                            setSelectedTags(prev => 
                              prev.includes(tag) 
                                ? prev.filter(t => t !== tag)
                                : [...prev, tag]
                            );
                          }}
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Camera className="w-4 h-4 mr-2" />
                          Add Media
                        </Button>
                        <Button variant="outline" size="sm">
                          <MapPin className="w-4 h-4 mr-2" />
                          Location
                        </Button>
                      </div>
                      <Button className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white">
                        <Send className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Content Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="highlights" className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Highlights
                </TabsTrigger>
                <TabsTrigger value="recent" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Recent
                </TabsTrigger>
                <TabsTrigger value="trending" className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Trending
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6">
                <AnimatePresence>
                  <div className="space-y-6">
                    {filteredPosts().map((post, index) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm overflow-hidden">
                          <CardHeader>
                            <div className="flex items-start gap-3">
                              <Avatar>
                                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                                <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold">{post.author.name}</h4>
                                  {post.author.verified && (
                                    <Badge className="bg-blue-100 text-blue-800 text-xs">Verified</Badge>
                                  )}
                                  {post.isHighlight && (
                                    <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs">
                                      Highlight
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-300">
                                  {post.author.culturalBackground} • {post.author.location}
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {new Date(post.createdAt).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          </CardHeader>

                          <CardContent>
                            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                              {post.content}
                            </p>

                            {post.mediaFiles.length > 0 && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                                {post.mediaFiles.map((media, idx) => (
                                  <img
                                    key={idx}
                                    src={media}
                                    alt={`Post media ${idx + 1}`}
                                    className="rounded-lg w-full h-48 object-cover"
                                  />
                                ))}
                              </div>
                            )}

                            {post.culturalContext && (
                              <div className="mb-4">
                                <Badge variant="outline" className="text-purple-600 border-purple-200">
                                  {post.culturalContext}
                                </Badge>
                              </div>
                            )}

                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                              <div className="flex items-center gap-6">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className={`flex items-center gap-2 ${post.isLiked ? 'text-red-500' : 'text-gray-500'}`}
                                  onClick={() => handleLike(post.id)}
                                >
                                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                                  {post.likes}
                                </Button>
                                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-gray-500">
                                  <MessageCircle className="w-4 h-4" />
                                  {post.comments}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="flex items-center gap-2 text-gray-500"
                                  onClick={() => handleShare(post.id)}
                                >
                                  <Share2 className="w-4 h-4" />
                                  {post.shares}
                                </Button>
                              </div>
                              {post.location && (
                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                  <MapPin className="w-4 h-4" />
                                  {post.location}
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Authentication Prompt for Non-Logged Users */}
            {!isAuthenticated && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-0 bg-gradient-to-br from-purple-500 to-indigo-500 text-white">
                  <CardContent className="p-6 text-center">
                    <UserPlus className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Join MyBlak Community</h3>
                    <p className="text-purple-100 mb-4 text-sm">
                      Connect with fellow Africans worldwide, share your heritage, and celebrate our diverse cultures.
                    </p>
                    <Button className="w-full bg-white text-purple-600 hover:bg-gray-100">
                      Sign Up Free
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    Trending Topics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { tag: "#HeritageMonth", posts: 1250 },
                      { tag: "#UbuntuInAction", posts: 890 },
                      { tag: "#AfricanCuisine", posts: 654 },
                      { tag: "#TraditionalArt", posts: 543 },
                      { tag: "#LanguageLearning", posts: 432 }
                    ].map((trend) => (
                      <div key={trend.tag} className="flex items-center justify-between">
                        <span className="text-purple-600 font-medium">{trend.tag}</span>
                        <span className="text-sm text-gray-500">{trend.posts} posts</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Featured Cultural Groups */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-600" />
                    Cultural Groups
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Yoruba Heritage", members: 15400, country: "Nigeria" },
                      { name: "Akan Traditions", members: 12800, country: "Ghana" },
                      { name: "Zulu Culture", members: 9200, country: "South Africa" },
                      { name: "Ethiopian History", members: 7600, country: "Ethiopia" }
                    ].map((group) => (
                      <div key={group.name} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full flex items-center justify-center text-white font-medium text-sm">
                          {group.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{group.name}</div>
                          <div className="text-xs text-gray-500">{group.members.toLocaleString()} members • {group.country}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 text-sm">
                    Explore All Groups
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}