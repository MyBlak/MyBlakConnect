import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Play, BookOpen, Store, Search, Users, Globe, Star, ArrowRight,
  Tv, GraduationCap, FileText, MessageCircle, Compass, Heart,
  TrendingUp, Clock, Eye, Zap, Map, Music, Crown, Shield,
  ChevronRight, ExternalLink, Mail, MapPin, Calendar, Award
} from "lucide-react";
import { cn } from "@/lib/utils";
import PlatformHighlights from '@/components/PlatformHighlights';
import InteractiveCulturalMap from '@/components/InteractiveCulturalMap';
import CommunitySection from '@/components/CommunitySection';

interface Platform {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  color: string;
  bgColor: string;
  stats?: {
    content: number;
    users: number;
  };
}

interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image?: string;
}

interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
  avatar?: string;
  role: string;
}

const platforms: Platform[] = [
  {
    id: "tv",
    name: "MyBlak TV",
    description: "Stream authentic African documentaries, cultural stories, and educational content",
    icon: <Tv className="h-8 w-8" />,
    route: "/tv",
    color: "text-red-600",
    bgColor: "bg-red-50 hover:bg-red-100",
    stats: { content: 500, users: 12000 }
  },
  {
    id: "marketplace",
    name: "Marketplace",
    description: "Discover and support African artisans, crafts, and heritage products",
    icon: <Store className="h-8 w-8" />,
    route: "/marketplace",
    color: "text-green-600",
    bgColor: "bg-green-50 hover:bg-green-100",
    stats: { content: 2500, users: 8500 }
  },
  {
    id: "research",
    name: "Research Portal",
    description: "Access academic papers, traditional knowledge, and cultural research",
    icon: <FileText className="h-8 w-8" />,
    route: "/research",
    color: "text-blue-600",
    bgColor: "bg-blue-50 hover:bg-blue-100",
    stats: { content: 750, users: 3200 }
  },
  {
    id: "language-hub",
    name: "Language Hub",
    description: "Learn African languages with cultural context and native speakers",
    icon: <GraduationCap className="h-8 w-8" />,
    route: "/language-hub",
    color: "text-purple-600",
    bgColor: "bg-purple-50 hover:bg-purple-100",
    stats: { content: 180, users: 5600 }
  },
  {
    id: "correspondents",
    name: "Correspondents",
    description: "Share stories from across Africa and earn through authentic storytelling",
    icon: <MessageCircle className="h-8 w-8" />,
    route: "/correspondents",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 hover:bg-indigo-100",
    stats: { content: 890, users: 4100 }
  },
  {
    id: "true-identity",
    name: "True Identity",
    description: "Discover your African heritage, connect with your roots and cultural journey",
    icon: <Compass className="h-8 w-8" />,
    route: "/true-identity",
    color: "text-orange-600",
    bgColor: "bg-orange-50 hover:bg-orange-100",
    stats: { content: 320, users: 7800 }
  }
];

const featuredStories: Story[] = [
  {
    id: "1",
    title: "Ancient Libraries of Timbuktu: Preserving African Knowledge",
    excerpt: "Discover how centuries-old manuscripts in Timbuktu continue to inspire modern African scholarship and education.",
    category: "Research",
    author: "Dr. Amina Kone",
    readTime: "8 min read",
    image: "/api/placeholder/400/200"
  },
  {
    id: "2",
    title: "Learning Yoruba: A Journey Through Language and Culture",
    excerpt: "Follow Maria's experience learning Yoruba and connecting with her Nigerian heritage through language.",
    category: "Language Hub",
    author: "Maria Santos",
    readTime: "5 min read",
    image: "/api/placeholder/400/200"
  },
  {
    id: "3",
    title: "Ethiopian Coffee Ceremony: Sacred Traditions",
    excerpt: "Experience the spiritual and social significance of Ethiopia's traditional coffee ceremony in this documentary.",
    category: "MyBlak TV",
    author: "Habtamu Desta",
    readTime: "12 min read",
    image: "/api/placeholder/400/200"
  }
];

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Kwame Asante",
    location: "Accra, Ghana",
    content: "MyBlak has reconnected me with my roots. The cultural content is authentic and deeply moving.",
    rating: 5,
    role: "Cultural Researcher",
    avatar: "/api/placeholder/60/60"
  },
  {
    id: "2",
    name: "Amara Johnson",
    location: "Lagos, Nigeria",
    content: "As a vendor on the marketplace, I've been able to share my family's traditional crafts with the world.",
    rating: 5,
    role: "Artisan & Vendor",
    avatar: "/api/placeholder/60/60"
  },
  {
    id: "3",
    name: "Zuri Mwangi",
    location: "Nairobi, Kenya",
    content: "The language courses helped me reconnect with my grandmother's stories in Kikuyu.",
    rating: 5,
    role: "Student",
    avatar: "/api/placeholder/60/60"
  }
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Fetch platform stats
  const { data: stats } = useQuery({
    queryKey: ["/api/platform-stats"],
    queryFn: () => apiRequest("GET", "/api/platform-stats"),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Auto-rotate featured stories
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % featuredStories.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      await apiRequest("POST", "/api/newsletter/subscribe", { email });
      setIsSubscribed(true);
      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription failed:", error);
    }
  };

  const totalUsers = stats?.totalUsers || 42000;
  const totalContent = stats?.totalContent || 6200;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-lg flex items-center justify-center">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                MyBlak
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/tv" className="text-gray-600 hover:text-orange-600 transition-colors">TV</Link>
              <Link href="/marketplace" className="text-gray-600 hover:text-orange-600 transition-colors">Marketplace</Link>
              <Link href="/research" className="text-gray-600 hover:text-orange-600 transition-colors">Research</Link>
              <Link href="/language-hub" className="text-gray-600 hover:text-orange-600 transition-colors">Languages</Link>
              <Link href="/auth" className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all">
                Join MyBlak
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-amber-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Celebrate
              <span className="block bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                African Heritage
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Connect with authentic African culture through streaming, marketplace, research, 
              language learning, storytelling, and heritage discovery all in one unified platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button asChild size="lg" className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-xl">
                <Link href="/tv">
                  <Play className="h-5 w-5 mr-2" />
                  Start Watching
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-orange-200 hover:bg-orange-50">
                <Link href="/marketplace">
                  <Store className="h-5 w-5 mr-2" />
                  Explore Marketplace
                </Link>
              </Button>
            </div>

            {/* Platform Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{totalUsers.toLocaleString()}+</div>
                <div className="text-gray-600 text-sm">Community Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{totalContent.toLocaleString()}+</div>
                <div className="text-gray-600 text-sm">Cultural Content</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">50+</div>
                <div className="text-gray-600 text-sm">African Languages</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">54</div>
                <div className="text-gray-600 text-sm">Countries Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Explore Our Platforms
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Six integrated platforms that celebrate African culture, heritage, and knowledge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform) => (
              <Link key={platform.id} href={platform.route}>
                <Card className={cn(
                  "group h-full cursor-pointer transition-all duration-300 hover:shadow-xl border-2",
                  platform.bgColor,
                  "hover:scale-105"
                )}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className={cn("p-3 rounded-xl", platform.bgColor, platform.color)}>
                        {platform.icon}
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-orange-600 transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {platform.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {platform.description}
                    </CardDescription>
                  </CardHeader>
                  {platform.stats && (
                    <CardContent>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {platform.stats.content.toLocaleString()} items
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {platform.stats.users.toLocaleString()} users
                        </span>
                      </div>
                    </CardContent>
                  )}
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover authentic stories, research, and cultural insights from across our platforms
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {featuredStories.map((story, index) => (
              <Card key={story.id} className={cn(
                "group cursor-pointer transition-all duration-300 hover:shadow-xl",
                index === activeStoryIndex && "ring-2 ring-orange-400 shadow-xl"
              )}>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-orange-600 border-orange-200">
                      {story.category}
                    </Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {story.readTime}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {story.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 line-clamp-3">
                    {story.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">By {story.author}</span>
                    <Button variant="ghost" size="sm" className="text-orange-600 hover:bg-orange-50">
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Highlights Section */}
      <PlatformHighlights />
      
      {/* African Cultural Map Section */}
      <InteractiveCulturalMap />
      
      {/* Community Section */}
      <CommunitySection />

      {/* Community Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Community Voices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our global community of users, creators, and cultural ambassadors
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 italic mb-4">"{testimonial.content}"</p>
                  <Badge variant="outline" className="text-orange-600 border-orange-200">
                    {testimonial.role}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Stay Connected with MyBlak
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Get the latest updates on African culture, new content releases, and community highlights
            </p>

            {isSubscribed ? (
              <div className="bg-green-500/20 text-white p-6 rounded-lg">
                <Award className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Welcome to the MyBlak Community!</h3>
                <p>Thank you for subscribing. You'll receive our latest updates soon.</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/90 border-white/20 focus:border-white text-gray-900"
                    required
                  />
                  <Button type="submit" variant="secondary" className="bg-white text-orange-600 hover:bg-orange-50">
                    <Mail className="h-4 w-4 mr-2" />
                    Subscribe
                  </Button>
                </div>
                <p className="text-orange-100 text-sm mt-4">
                  Join 25,000+ subscribers celebrating African heritage
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-10 w-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-lg flex items-center justify-center">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">MyBlak</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Celebrating African heritage through authentic content, community, and cultural connection.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platforms</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/tv" className="hover:text-orange-400 transition-colors">MyBlak TV</Link></li>
                <li><Link href="/marketplace" className="hover:text-orange-400 transition-colors">Marketplace</Link></li>
                <li><Link href="/research" className="hover:text-orange-400 transition-colors">Research Portal</Link></li>
                <li><Link href="/language-hub" className="hover:text-orange-400 transition-colors">Language Hub</Link></li>
                <li><Link href="/correspondents" className="hover:text-orange-400 transition-colors">Correspondents</Link></li>
                <li><Link href="/true-identity" className="hover:text-orange-400 transition-colors">True Identity</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/auth" className="hover:text-orange-400 transition-colors">Join MyBlak</Link></li>
                <li><Link href="/seller" className="hover:text-orange-400 transition-colors">Become a Vendor</Link></li>
                <li><Link href="/correspondents" className="hover:text-orange-400 transition-colors">Become a Correspondent</Link></li>
                <li><Link href="/profile" className="hover:text-orange-400 transition-colors">User Profile</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8 bg-gray-700" />
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2025 MyBlak. Celebrating African heritage worldwide.
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span className="text-gray-400 text-sm">for the African diaspora</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}