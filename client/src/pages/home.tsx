import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ShoppingBag, 
  Play, 
  BookOpen, 
  Languages, 
  Camera, 
  MapPin,
  Globe,
  Star,
  ArrowRight,
  Heart,
  Users,
  Share2,
  Edit3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";

interface Platform {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  href: string;
  featured?: boolean;
}

interface Story {
  id: string;
  title: string;
  description: string;
  region: string;
  imageUrl: string;
  category: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  location: string;
  rating: number;
}

const platforms: Platform[] = [
  {
    id: "marketplace",
    name: "Marketplace",
    description: "Authentic African goods from verified vendors worldwide",
    icon: ShoppingBag,
    color: "from-burnt-orange to-amber-500",
    href: "/marketplace",
    featured: true
  },
  {
    id: "tv",
    name: "MyBlak TV",
    description: "Folktales, documentaries, and cultural stories",
    icon: Play,
    color: "from-emerald-600 to-teal-500",
    href: "/tv"
  },
  {
    id: "research",
    name: "Research & Archives",
    description: "Verified cultural history and oral traditions",
    icon: BookOpen,
    color: "from-indigo-600 to-purple-500",
    href: "/research"
  },
  {
    id: "language",
    name: "Language Hub",
    description: "Learn African languages with native speakers",
    icon: Languages,
    color: "from-rose-500 to-pink-500",
    href: "/language-hub"
  },
  {
    id: "correspondents",
    name: "Correspondents",
    description: "Field stories from across African communities",
    icon: Camera,
    color: "from-cyan-500 to-blue-500",
    href: "/correspondents"
  },
  {
    id: "true-identity",
    name: "True Identity",
    description: "Discover your cultural heritage and ancestral journey",
    icon: MapPin,
    color: "from-violet-500 to-purple-600",
    href: "/true-identity"
  }
];

const featuredStories: Story[] = [
  {
    id: "tech-lagos",
    title: "Tech Revolution in Lagos",
    description: "How young Nigerians are building Africa's Silicon Valley",
    region: "Nigeria",
    imageUrl: "/api/placeholder/400/250",
    category: "Innovation"
  },
  {
    id: "craft-ghana",
    title: "Master Kente Weavers of Ghana",
    description: "Preserving centuries-old textile traditions in modern times",
    region: "Ghana",
    imageUrl: "/api/placeholder/400/250",
    category: "Culture"
  },
  {
    id: "music-mali",
    title: "Griot Traditions of Mali",
    description: "Musical storytellers keeping history alive through song",
    region: "Mali",
    imageUrl: "/api/placeholder/400/250",
    category: "Music"
  }
];

const testimonials: Testimonial[] = [
  {
    id: "amara",
    name: "Amara Okafor",
    role: "Cultural Researcher",
    content: "MyBlak has become my go-to resource for authentic African cultural content. The research platform is incredibly comprehensive.",
    location: "London, UK",
    rating: 5
  },
  {
    id: "kwame",
    name: "Kwame Asante",
    role: "Marketplace Vendor",
    content: "I've connected with customers worldwide through MyBlak Marketplace. It's helped my family business reach new heights.",
    location: "Kumasi, Ghana",
    rating: 5
  },
  {
    id: "fatima",
    name: "Fatima Diallo",
    role: "Language Learner",
    content: "Learning Wolof through MyBlak has reconnected me with my roots. The native speaker interactions are invaluable.",
    location: "Paris, France",
    rating: 5
  }
];

// Sample media gallery data
const sampleMediaItems = [
  {
    id: "1",
    type: "video" as const,
    title: "Kente Weaving Traditions",
    description: "Master artisans demonstrate traditional Kente cloth weaving techniques",
    thumbnail: "/placeholder-video.jpg",
    duration: "4:32",
    category: "Traditional Crafts",
    culturalOrigin: "Ashanti, Ghana",
    likes: 1247,
    views: 8532
  },
  {
    id: "2",
    type: "audio" as const,
    title: "Griot Songs of Mali",
    description: "Traditional storytelling songs from Mali griots",
    thumbnail: "/placeholder-audio.jpg",
    duration: "6:18",
    category: "Music & Folklore",
    culturalOrigin: "Mandinka, Mali",
    likes: 892,
    views: 3421
  },
  {
    id: "3",
    type: "image" as const,
    title: "Maasai Cultural Ceremony",
    description: "Vibrant photos from traditional Maasai coming-of-age ceremonies",
    thumbnail: "/placeholder-image.jpg",
    category: "Cultural Events",
    culturalOrigin: "Maasai, Kenya",
    likes: 2156,
    views: 12847
  }
];

// Sample map locations
const mapLocations = [
  {
    id: "lagos",
    name: "Lagos",
    country: "Nigeria",
    region: "West Africa",
    coordinates: { x: 45, y: 55 },
    stories: 23,
    population: "15.4M",
    languages: ["Yoruba", "English", "Igbo"],
    culturalHighlights: ["Afrobeats Music", "Nollywood", "Street Art"],
    mediaCount: { photos: 342, videos: 89, articles: 156 },
    featured: true
  },
  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa", 
    region: "Southern Africa",
    coordinates: { x: 52, y: 85 },
    stories: 18,
    population: "4.7M",
    languages: ["Afrikaans", "English", "Xhosa"],
    culturalHighlights: ["Wine Culture", "Township Art", "Jazz Heritage"],
    mediaCount: { photos: 267, videos: 54, articles: 98 }
  },
  {
    id: "nairobi",
    name: "Nairobi",
    country: "Kenya",
    region: "East Africa", 
    coordinates: { x: 65, y: 65 },
    stories: 31,
    population: "4.9M",
    languages: ["Swahili", "English", "Kikuyu"],
    culturalHighlights: ["Maasai Culture", "Safari Heritage", "Tech Innovation"],
    mediaCount: { photos: 428, videos: 76, articles: 203 },
    featured: true
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    region: "North Africa",
    coordinates: { x: 48, y: 25 },
    stories: 15,
    population: "1.0M", 
    languages: ["Arabic", "Berber", "French"],
    culturalHighlights: ["Islamic Architecture", "Traditional Crafts", "Storytelling"],
    mediaCount: { photos: 312, videos: 41, articles: 87 }
  },
  {
    id: "addis-ababa",
    name: "Addis Ababa",
    country: "Ethiopia",
    region: "East Africa",
    coordinates: { x: 62, y: 45 },
    stories: 12,
    population: "5.2M",
    languages: ["Amharic", "Oromo", "English"],
    culturalHighlights: ["Coffee Culture", "Orthodox Christianity", "Ancient History"],
    mediaCount: { photos: 198, videos: 33, articles: 74 }
  }
];

export default function Home() {
  const { user, isLoading } = useAuth();
  const isAuthenticated = !!user;
  const [currentStory, setCurrentStory] = useState(0);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % featuredStories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    try {
      // Newsletter signup logic would go here
      setIsSubscribed(true);
      setEmail("");
    } catch (error) {
      console.error("Newsletter signup failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-warm-beige">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/90 to-burnt-orange/80"></div>
        <div className="relative container mx-auto px-4 py-20 text-center text-white">
          {/* Hero Video Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="aspect-video w-full h-full bg-gradient-to-br from-orange-600 via-red-500 to-purple-600 opacity-20">
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
                  <Play className="w-16 h-16 text-white/80" />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            {/* Interactive Hero Content */}
            <div className="mb-8">
              <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center backdrop-blur-sm border border-white/30 hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-12 h-12 text-white" />
              </div>
              <Badge className="mb-4 bg-golden-yellow/20 text-golden-yellow border-golden-yellow/30">
                Platform Introduction Video • 2:45
              </Badge>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              Welcome to <span className="text-golden-yellow">MyBlak</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Your digital gateway to authentic African culture, commerce, and community. 
              Discover your heritage, shop from local artisans, and connect with stories from across the continent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Button 
                  size="lg" 
                  className="bg-golden-yellow text-dark-brown hover:bg-amber-400 font-semibold"
                >
                  <Globe className="mr-2 h-5 w-5" />
                  Explore Platforms
                </Button>
              ) : (
                <Link href="/auth">
                  <Button 
                    size="lg" 
                    className="bg-golden-yellow text-dark-brown hover:bg-amber-400 font-semibold"
                  >
                    <Globe className="mr-2 h-5 w-5" />
                    Start Your Journey
                  </Button>
                </Link>
              )}
              <div className="flex space-x-3">
                <Link href="/content-management">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white hover:text-dark-brown"
                  >
                    <Edit3 className="mr-2 h-5 w-5" />
                    Content Studio
                  </Button>
                </Link>
                <Link href="/media-management">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white hover:text-dark-brown"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Media Gallery
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Gateway */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-brown mb-4">
              Explore Our Platforms
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Six interconnected platforms designed to celebrate and preserve African culture while connecting communities worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={platform.href}>
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
                    {/* Platform Preview Image */}
                    <div className="relative h-48 overflow-hidden">
                      <div className={`w-full h-full bg-gradient-to-br ${platform.color} relative`}>
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <platform.icon className="h-16 w-16 text-white mx-auto mb-2 group-hover:scale-110 transition-transform" />
                            <div className="text-white text-sm opacity-80">{platform.name}</div>
                          </div>
                        </div>
                        {/* Interactive overlay elements */}
                        <div className="absolute top-4 right-4">
                          {platform.featured && (
                            <Badge className="bg-golden-yellow text-dark-brown">Featured</Badge>
                          )}
                        </div>
                        <div className="absolute bottom-4 left-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Heart className="w-4 h-4 text-white" />
                          </div>
                          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Users className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-8">
                      <h3 className="font-display text-2xl font-bold text-dark-brown mb-3 group-hover:text-burnt-orange transition-colors">
                        {platform.name}
                      </h3>
                      <p className="text-gray-600 mb-4">{platform.description}</p>
                      <div className="flex items-center text-burnt-orange font-semibold group-hover:translate-x-2 transition-transform">
                        Explore Platform
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories Carousel */}
      <section className="py-20 bg-gradient-to-r from-dark-brown to-burnt-orange">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Featured Stories
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover the latest stories, innovations, and cultural movements from across Africa.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                key={currentStory}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative bg-white rounded-2xl p-8 md:p-12"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <Badge className="bg-burnt-orange text-white mb-4">
                      {featuredStories[currentStory].category}
                    </Badge>
                    <h3 className="font-display text-3xl font-bold text-dark-brown mb-4">
                      {featuredStories[currentStory].title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      {featuredStories[currentStory].description}
                    </p>
                    <div className="flex items-center text-burnt-orange">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span className="font-semibold">{featuredStories[currentStory].region}</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-burnt-orange to-golden-yellow rounded-xl flex items-center justify-center">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Story indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {featuredStories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStory(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentStory ? 'bg-golden-yellow' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Map */}
      <section className="py-20 bg-gradient-to-br from-cream to-warm-beige">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-brown mb-4">
            What's Your Town?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Discover your cultural heritage and connect with your ancestral roots through our True Identity platform.
          </p>
          
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
            <div className="aspect-video bg-gradient-to-br from-burnt-orange/10 to-golden-yellow/10 rounded-xl mb-6 flex items-center justify-center">
              <MapPin className="h-16 w-16 text-burnt-orange" />
            </div>
            <Link href="/true-identity">
              <Button size="lg" className="bg-burnt-orange hover:bg-firebrick text-white">
                <Globe className="mr-2 h-5 w-5" />
                Start Your Cultural Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-brown mb-4">
              Our Global Community
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from users worldwide who have connected with their heritage through MyBlak.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-golden-yellow text-golden-yellow" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                    <div>
                      <h4 className="font-semibold text-dark-brown">{testimonial.name}</h4>
                      <p className="text-sm text-burnt-orange">{testimonial.role}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-dark-brown to-burnt-orange">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Stay Connected
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
            Get the latest stories, product launches, and cultural celebrations delivered to your inbox.
          </p>

          {isSubscribed ? (
            <div className="max-w-md mx-auto bg-green-500 text-white p-6 rounded-xl">
              <Heart className="h-8 w-8 mx-auto mb-2" />
              <p className="font-semibold">Thank you for joining our community!</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSignup} className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-golden-yellow"
                  required
                />
                <Button 
                  type="submit" 
                  className="bg-golden-yellow text-dark-brown hover:bg-amber-400 font-semibold px-8"
                >
                  Subscribe
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-golden-yellow">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-brown mb-6">
            Ready to Explore Africa?
          </h2>
          <p className="text-xl text-dark-brown/80 max-w-2xl mx-auto mb-8">
            Join thousands of users discovering authentic African culture, commerce, and community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/marketplace">
              <Button 
                size="lg" 
                className="bg-burnt-orange text-white hover:bg-firebrick font-semibold"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop African
              </Button>
            </Link>
            <Link href="/tv">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-dark-brown text-dark-brown hover:bg-dark-brown hover:text-white"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}