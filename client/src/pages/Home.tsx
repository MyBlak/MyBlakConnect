import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Play, 
  ShoppingBag, 
  BookOpen, 
  Languages, 
  Users, 
  Search,
  MapPin,
  Star,
  ArrowRight,
  Globe,
  Heart,
  MessageSquare,
  UserPlus
} from "lucide-react";
import InteractiveCulturalMap from "@/components/InteractiveCulturalMap";
import CommunityFeed from "@/components/community/CommunityFeed";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";
import heroImage1 from "@assets/pexels-ali-drabo-10956272-13670802_1750303465033.jpg";
import heroImage2 from "@assets/pexels-bestbe-models-975242-2045018_1750303465035.jpg";
import heroImage3 from "@assets/pexels-breston-kenya-477564-2600339_1750303465033.jpg";

export default function Home() {
  const { data: platforms, isLoading: platformsLoading } = useQuery({
    queryKey: ["/api/platforms"],
  });

  const { data: stories, isLoading: storiesLoading } = useQuery({
    queryKey: ["/api/stories"],
  });

  const { data: testimonials, isLoading: testimonialsLoading } = useQuery({
    queryKey: ["/api/testimonials"],
  });

  // Mock authentication state for demo - replace with actual auth
  const isAuthenticated = false; // This would come from your auth system
  const user = null; // This would come from your auth system

  // Fallback platform data with visual placeholders
  const fallbackPlatforms = [
    {
      id: 1,
      name: "MyBlak TV",
      slug: "tv",
      description: "Streaming platform for African folktales, documentaries, and cultural content",
      shortDescription: "Watch Stories",
      route: "/tv",
      category: "Entertainment"
    },
    {
      id: 2,
      name: "Marketplace",
      slug: "marketplace", 
      description: "Connect with African vendors and discover authentic cultural products",
      shortDescription: "Shop African",
      route: "/marketplace",
      category: "Commerce"
    },
    {
      id: 3,
      name: "Research Portal",
      slug: "research",
      description: "Searchable knowledge base of African cultural history and traditions",
      shortDescription: "Explore Heritage",
      route: "/research",
      category: "Education"
    },
    {
      id: 4,
      name: "Language Hub",
      slug: "language",
      description: "Learn African languages through gamified courses and cultural context",
      shortDescription: "Learn Languages",
      route: "/language",
      category: "Education"
    },
    {
      id: 5,
      name: "Correspondents",
      slug: "correspondents",
      description: "Community-driven content submission and cultural storytelling",
      shortDescription: "Share Stories",
      route: "/correspondents",
      category: "Community"
    },
    {
      id: 6,
      name: "True Identity",
      slug: "identity",
      description: "Discover your cultural heritage and ancestral journey",
      shortDescription: "Find Your Roots",
      route: "/identity",
      category: "Discovery"
    }
  ];

  // Use fallback data if API data isn't available
  const displayPlatforms = platforms || fallbackPlatforms;

  const platformIcons = {
    tv: Play,
    marketplace: ShoppingBag,
    research: BookOpen,
    language: Languages,
    correspondents: Users,
    identity: Search,
  };

  const platformColors = {
    tv: "bg-orange-500",
    marketplace: "bg-amber-500", 
    research: "bg-green-500",
    language: "bg-purple-500",
    correspondents: "bg-red-500",
    identity: "bg-blue-500",
  };

  // Platform preview images and unique visual content
  const platformPreviews = {
    tv: {
      image: heroImage1, // African documentary scene
      gradient: "from-orange-500/20 to-red-500/20",
      features: ["4K Streaming", "Live Events", "Cultural Docs"],
      stats: "12K+ Videos"
    },
    marketplace: {
      image: heroImage2, // African marketplace/crafts
      gradient: "from-amber-500/20 to-yellow-500/20", 
      features: ["Authentic Crafts", "Verified Vendors", "Global Shipping"],
      stats: "5K+ Products"
    },
    research: {
      image: heroImage3, // African scholars/books
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["Academic Papers", "Historical Archives", "Expert Insights"],
      stats: "2K+ Articles"
    },
    language: {
      image: heroImage1, // Can reuse with different treatment
      gradient: "from-purple-500/20 to-indigo-500/20",
      features: ["50+ Languages", "Interactive Lessons", "Cultural Context"],
      stats: "1K+ Lessons"
    },
    correspondents: {
      image: heroImage2, // Community/people focused
      gradient: "from-red-500/20 to-pink-500/20",
      features: ["Local Reports", "Community Stories", "Earn Rewards"],
      stats: "800+ Reports"
    },
    identity: {
      image: heroImage3, // Heritage/identity focused
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Heritage Discovery", "Cultural Journey", "Family Connections"],
      stats: "3K+ Profiles"
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
            <span className="font-bold text-xl text-amber-600">MyBlak</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/marketplace">
              <Button variant="ghost">Marketplace</Button>
            </Link>
            <Link href="/tv">
              <Button variant="ghost">TV</Button>
            </Link>
            <Link href="/research">
              <Button variant="ghost">Research</Button>
            </Link>
            <Link href="/language">
              <Button variant="ghost">Language Hub</Button>
            </Link>
            <Link href="/correspondents">
              <Button variant="ghost">Correspondents</Button>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-amber-600 hover:bg-amber-700">Join MyBlak</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.3),transparent_50%)]" />
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Connect Africa to the World
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Discover authentic African culture through commerce, content, and community. 
              Explore our comprehensive ecosystem of platforms celebrating African heritage.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/marketplace">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-lg px-8">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop African
                </Button>
              </Link>
              <Link href="/tv">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Stories
                </Button>
              </Link>
            </div>

            {/* Hero Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative group cursor-pointer"
              >
                <img
                  src={heroImage1}
                  alt="African Heritage"
                  className="w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Cultural Heritage</h3>
                  <p className="text-sm opacity-90">Authentic traditions</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative group cursor-pointer"
              >
                <img
                  src={heroImage2}
                  alt="African Unity"
                  className="w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Community Unity</h3>
                  <p className="text-sm opacity-90">Connected cultures</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="relative group cursor-pointer"
              >
                <img
                  src={heroImage3}
                  alt="African Innovation"
                  className="w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Modern Innovation</h3>
                  <p className="text-sm opacity-90">Digital heritage</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Platforms Menu Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-amber-400 rotate-45"></div>
          <div className="absolute top-32 right-20 w-24 h-24 border-2 border-orange-400 rotate-12"></div>
          <div className="absolute bottom-20 left-1/4 w-28 h-28 border-2 border-red-400 -rotate-12"></div>
          <div className="absolute bottom-32 right-16 w-20 h-20 border-2 border-yellow-400 rotate-45"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-amber-700 dark:text-amber-300 font-medium text-sm">6 INTERCONNECTED PLATFORMS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
              Platform Menu
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Choose your gateway to authentic African culture. Each platform offers unique experiences, 
              from streaming content to marketplace treasures.
            </p>
          </motion.div>

          {/* Enhanced Platform Grid with Menu-like Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {displayPlatforms.map((platform: any, index: number) => {
              const Icon = platformIcons[platform.slug as keyof typeof platformIcons];
              const colorClass = platformColors[platform.slug as keyof typeof platformColors];
              const preview = platformPreviews[platform.slug as keyof typeof platformPreviews];
              
              return (
                <motion.div
                  key={platform.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Link href={platform.route}>
                    <Card className="group relative overflow-hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-2 border-transparent hover:border-amber-200 dark:hover:border-amber-800 transition-all duration-500 cursor-pointer h-full shadow-xl hover:shadow-2xl">
                      {/* Preview Image Background */}
                      <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500">
                        <img 
                          src={preview?.image} 
                          alt={platform.name}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${preview?.gradient}`}></div>
                      </div>
                      
                      {/* Content Overlay */}
                      <div className="relative z-10 h-full flex flex-col">
                        {/* Preview Section */}
                        <div className="relative h-32 mb-4 rounded-t-lg overflow-hidden">
                          <img 
                            src={preview?.image} 
                            alt={`${platform.name} preview`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-t ${preview?.gradient} to-transparent`}></div>
                          
                          {/* Platform Icon Overlay */}
                          <div className="absolute top-3 left-3">
                            <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center shadow-lg backdrop-blur-sm bg-opacity-90`}>
                              <Icon className="h-6 w-6 text-white" />
                            </div>
                          </div>
                          
                          {/* Stats Badge */}
                          <div className="absolute top-3 right-3">
                            <div className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
                              {preview?.stats}
                            </div>
                          </div>

                          {/* Platform Category */}
                          <div className="absolute bottom-3 left-3">
                            <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm text-gray-900 text-xs">
                              {platform.category || 'Platform'}
                            </Badge>
                          </div>
                        </div>

                        <CardHeader className="text-center pb-2 flex-shrink-0">
                          <CardTitle className="text-xl font-bold mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
                            {platform.name}
                          </CardTitle>
                          <CardDescription className="text-sm font-medium text-gray-600 dark:text-gray-300">
                            {platform.shortDescription}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="pt-0 flex-grow flex flex-col justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                              {platform.description}
                            </p>

                            {/* Platform Features */}
                            <div className="mb-4">
                              <div className="flex flex-wrap gap-1 justify-center">
                                {preview?.features.map((feature, idx) => (
                                  <Badge 
                                    key={idx} 
                                    variant="outline" 
                                    className="text-xs px-2 py-1 opacity-70 group-hover:opacity-100 transition-opacity"
                                  >
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Enhanced Action Button */}
                          <div className="flex items-center justify-center mt-auto">
                            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium text-sm group-hover:from-amber-600 group-hover:to-orange-600 group-hover:shadow-lg transform group-hover:scale-105 transition-all duration-300">
                              <span>Enter Platform</span>
                              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </div>
                          </div>

                          {/* Platform Status */}
                          <div className="mt-3 flex justify-center items-center gap-4 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                            <div className="flex items-center gap-1">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                              <span>Live</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              <span>{Math.floor(Math.random() * 15 + 10)}K+ active</span>
                            </div>
                          </div>
                        </CardContent>
                      </div>

                      {/* Enhanced Hover Effects */}
                      <div className="absolute inset-0 border-2 border-amber-400/50 rounded-lg opacity-0 group-hover:opacity-100 scale-105 group-hover:scale-100 transition-all duration-500"></div>
                      
                      {/* Floating Elements */}
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-300 delay-200"></div>
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-300 delay-300"></div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Additional Menu Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-8 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-8 py-4 rounded-full border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>All platforms active</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="h-4 w-4" />
                <span>50+ countries served</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Heart className="h-4 w-4" />
                <span>Community driven</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Featured Stories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover featured content from our Research Portal, Language Hub, and MyBlak TV
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Research Portal Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer h-full border-green-200 hover:border-green-400">
                <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-200 rounded-t-lg overflow-hidden relative">
                  <img
                    src={heroImage3}
                    alt="Ancient Mali Empire Research"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      Research Portal
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm">
                      Academic Paper
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">
                      <MapPin className="h-3 w-3 mr-1" />
                      Mali
                    </Badge>
                    <Badge variant="outline">Historical Research</Badge>
                  </div>
                  <CardTitle className="group-hover:text-green-600 transition-colors">
                    The Great Libraries of Timbuktu: Ancient Centers of Learning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    Explore the rich intellectual heritage of medieval Timbuktu, home to some of the world's greatest centers of Islamic scholarship and learning.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="h-4 w-4 mr-1 fill-current text-amber-500" />
                      24,567 views
                    </div>
                    <a
                      href="/research"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('/research', '_blank', 'noopener,noreferrer');
                      }}
                    >
                      Read Research
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Language Hub Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer h-full border-purple-200 hover:border-purple-400">
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-indigo-200 rounded-t-lg overflow-hidden relative">
                  <img
                    src={heroImage1}
                    alt="Yoruba Language Learning"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Languages className="h-3 w-3" />
                      Language Hub
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm">
                      Interactive Course
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">
                      <MapPin className="h-3 w-3 mr-1" />
                      Nigeria
                    </Badge>
                    <Badge variant="outline">Yoruba Language</Badge>
                  </div>
                  <CardTitle className="group-hover:text-purple-600 transition-colors">
                    Master Yoruba: From Greetings to Cultural Expressions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    Learn authentic Yoruba through immersive lessons that connect language to culture, featuring native speakers and traditional contexts.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="h-4 w-4 mr-1 fill-current text-amber-500" />
                      18,943 learners
                    </div>
                    <a
                      href="/language"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('/language', '_blank', 'noopener,noreferrer');
                      }}
                    >
                      Start Learning
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* MyBlak TV Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer h-full border-orange-200 hover:border-orange-400">
                <div className="aspect-video bg-gradient-to-br from-orange-100 to-red-200 rounded-t-lg overflow-hidden relative">
                  <img
                    src={heroImage2}
                    alt="Ethiopian Coffee Ceremony Documentary"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/50 to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Play className="h-3 w-3" />
                      MyBlak TV
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm">
                      Documentary
                    </Badge>
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Play className="h-8 w-8 text-orange-600 ml-1" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">
                      <MapPin className="h-3 w-3 mr-1" />
                      Ethiopia
                    </Badge>
                    <Badge variant="outline">Cultural Tradition</Badge>
                  </div>
                  <CardTitle className="group-hover:text-orange-600 transition-colors">
                    Sacred Grounds: The Ethiopian Coffee Ceremony
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    Experience the spiritual and social significance of Ethiopia's ancient coffee ceremony, a ritual that brings communities together.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="h-4 w-4 mr-1 fill-current text-amber-500" />
                      156,780 views
                    </div>
                    <a
                      href="/tv"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('/tv', '_blank', 'noopener,noreferrer');
                      }}
                    >
                      Watch Now
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Call to Action for More Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 px-8 py-4 rounded-full border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Research Portal: 2,847+ articles</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span>Language Hub: 50+ languages</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span>MyBlak TV: 12,000+ videos</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Cultural Map Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-900/10 dark:to-orange-900/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4 text-amber-600" />
              <span className="text-amber-700 dark:text-amber-300 font-medium text-sm">CULTURAL EXPLORATION</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
              African Cultural Map
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore the rich tapestry of African cultures, tribes, ethnicities, and livelihoods across all regions of the continent. 
              Click on any region to discover their unique heritage, traditions, and way of life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-amber-200 dark:border-amber-800"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-muted-foreground">Interactive Cultural Explorer</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    1.3B+ People
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    54 Countries
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    2000+ Languages
                  </span>
                </div>
              </div>
            </div>
            
            <InteractiveCulturalMap />
            
            <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-orange-600">5</div>
                  <div className="text-xs text-muted-foreground">Major Regions</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-green-600">1000+</div>
                  <div className="text-xs text-muted-foreground">Ethnic Groups</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-blue-600">2000+</div>
                  <div className="text-xs text-muted-foreground">Languages</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-purple-600">100+</div>
                  <div className="text-xs text-muted-foreground">Traditional Crafts</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-red-600">∞</div>
                  <div className="text-xs text-muted-foreground">Cultural Practices</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Cultural Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-8 py-4 rounded-full border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span>Click regions to explore cultures</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Discover tribal heritage</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Learn traditional livelihoods</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MyBlak Community Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-full mb-6">
              <MessageSquare className="w-4 h-4 text-amber-600" />
              <span className="text-amber-700 dark:text-amber-300 font-medium text-sm">SOCIAL COMMUNITY</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
              MyBlak Community
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Connect with the global African diaspora. Share your cultural stories, traditions, and experiences. 
              {!isAuthenticated && " Sign in to join the conversation and interact with the community."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-amber-200 dark:border-amber-800"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-muted-foreground">
                    {isAuthenticated ? "Interactive Community Feed" : "Featured Community Highlights"}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    25K+ Members
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    5K+ Stories
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    50K+ Interactions
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <CommunityFeed isAuthenticated={isAuthenticated} user={user} />
            </div>

            {!isAuthenticated && (
              <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-amber-600">Share</div>
                    <div className="text-xs text-muted-foreground">Cultural Stories</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-orange-600">Connect</div>
                    <div className="text-xs text-muted-foreground">With Diaspora</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-red-600">Learn</div>
                    <div className="text-xs text-muted-foreground">Traditions</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-purple-600">Celebrate</div>
                    <div className="text-xs text-muted-foreground">Heritage</div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
          </div>

          {/* Community Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-8 py-4 rounded-full border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                <span>Share cultural experiences</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span>Connect with diaspora</span>
              </div>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>Celebrate heritage together</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-500">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join our newsletter for the latest stories, vendor highlights, and cultural celebrations
            </p>
            
            <div className="max-w-md mx-auto flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-black"
              />
              <Button variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100">
                Subscribe
              </Button>
            </div>
            
            <p className="text-sm mt-4 opacity-75">
              Join 50,000+ subscribers celebrating African culture worldwide
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-600">MyBlak</span>
              </div>
              <p className="text-muted-foreground">
                Connecting Africa to the world through authentic cultural experiences.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Platforms</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/marketplace">Marketplace</Link></li>
                <li><Link href="/tv">MyBlak TV</Link></li>
                <li><Link href="/research">Research Portal</Link></li>
                <li><Link href="/language">Language Hub</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/correspondents">Correspondents</Link></li>
                <li><Link href="/identity">True Identity</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/seller">Become a Seller</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MyBlak. All rights reserved. Celebrating African heritage worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}