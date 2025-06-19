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
  Globe
} from "lucide-react";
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

      {/* Platforms Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Our Platforms</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Six interconnected platforms offering diverse ways to experience African culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {!platformsLoading && platforms?.map((platform: any, index: number) => {
              const Icon = platformIcons[platform.slug as keyof typeof platformIcons];
              const colorClass = platformColors[platform.slug as keyof typeof platformColors];
              
              return (
                <motion.div
                  key={platform.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={platform.route}>
                    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-lg ${colorClass} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="group-hover:text-amber-600 transition-colors">
                          {platform.name}
                        </CardTitle>
                        <CardDescription>{platform.shortDescription}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          {platform.description}
                        </p>
                        <div className="flex items-center text-amber-600 group-hover:translate-x-1 transition-transform">
                          <span className="text-sm font-medium">Explore</span>
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Stories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Stories</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the rich tapestry of African culture through our curated stories
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {!storiesLoading && stories?.slice(0, 2).map((story: any, index: number) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                  <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                    <img
                      src={story.imageUrl || "/api/placeholder/400/225"}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">
                        <MapPin className="h-3 w-3 mr-1" />
                        {story.country}
                      </Badge>
                      <Badge variant="outline">{story.culturalGroup}</Badge>
                    </div>
                    <CardTitle className="group-hover:text-amber-600 transition-colors">
                      {story.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{story.summary}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Star className="h-4 w-4 mr-1 fill-current text-amber-500" />
                        {story.views.toLocaleString()} views
                      </div>
                      <Button variant="ghost" size="sm" className="text-amber-600 hover:text-amber-700">
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Region</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover content and vendors from across the African continent
            </p>
          </motion.div>

          <div className="bg-background rounded-lg p-8 shadow-lg">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Globe className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                <p className="text-muted-foreground">
                  Explore African cultures by region, country, and community
                </p>
                <Button className="mt-4 bg-amber-600 hover:bg-amber-700">
                  Launch Map
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Community Voices</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from our community members across the African diaspora
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {!testimonialsLoading && testimonials?.map((testimonial: any, index: number) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current text-amber-500" />
                      ))}
                    </div>
                    <blockquote className="text-lg mb-4">
                      "{testimonial.content}"
                    </blockquote>
                    <div className="flex items-center">
                      <img
                        src={testimonial.imageUrl || "/api/placeholder/40/40"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.title} • {testimonial.country}
                        </div>
                      </div>
                      {testimonial.isVerified && (
                        <Badge variant="secondary" className="ml-auto">
                          Verified
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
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