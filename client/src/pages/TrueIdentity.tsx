import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  MapPin, 
  Users, 
  TreePine,
  Compass,
  Star,
  Heart,
  Clock,
  Globe,
  Book,
  Map
} from "lucide-react";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

export default function TrueIdentity() {
  const [searchTown, setSearchTown] = useState("");
  const [discoveryProgress, setDiscoveryProgress] = useState(65);

  const featuredCommunities = [
    {
      id: "1",
      name: "Ile-Ife",
      country: "Nigeria",
      population: "355,813",
      culturalGroup: "Yoruba",
      significance: "Cradle of Yoruba Civilization",
      image: "/communities/ile-ife.jpg",
      stories: 247,
      verified: true,
      description: "Ancient city considered the birthplace of the Yoruba people and their civilization.",
    },
    {
      id: "2", 
      name: "Lalibela",
      country: "Ethiopia",
      population: "20,000",
      culturalGroup: "Amhara",
      significance: "Rock-Hewn Churches",
      image: "/communities/lalibela.jpg",
      stories: 189,
      verified: true,
      description: "Holy city famous for its magnificent rock-cut monolithic churches.",
    },
    {
      id: "3",
      name: "Timbuktu",
      country: "Mali",
      population: "54,453",
      culturalGroup: "Tuareg/Songhai",
      significance: "Center of Learning",
      image: "/communities/timbuktu.jpg",
      stories: 156,
      verified: true,
      description: "Historic city that was a major center of Islamic learning and trade.",
    },
  ];

  const heritageJourney = [
    { step: 1, title: "Discover Your Town", completed: true, description: "Find your ancestral community" },
    { step: 2, title: "Learn the History", completed: true, description: "Explore cultural significance" },
    { step: 3, title: "Connect with People", completed: true, description: "Meet community members" },
    { step: 4, title: "Share Your Story", completed: false, description: "Add your family narrative" },
    { step: 5, title: "Plan Your Visit", completed: false, description: "Organize heritage trips" },
  ];

  const culturalGroups = [
    { name: "Yoruba", communities: 127, countries: ["Nigeria", "Benin", "Togo"] },
    { name: "Akan", communities: 89, countries: ["Ghana", "Côte d'Ivoire"] },
    { name: "Bantu", communities: 234, countries: ["Multiple Southern & Eastern Africa"] },
    { name: "Berber", communities: 76, countries: ["Morocco", "Algeria", "Tunisia"] },
    { name: "Maasai", communities: 42, countries: ["Kenya", "Tanzania"] },
    { name: "Hausa", communities: 95, countries: ["Nigeria", "Niger", "Chad"] },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
              <span className="font-bold text-xl text-amber-600">True Identity</span>
            </div>
          </Link>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="What's your town? Search ancestral communities..."
                value={searchTown}
                onChange={(e) => setSearchTown(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline">My Journey</Button>
            <Button>Start Discovery</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              What's Your <span className="text-blue-600">Town?</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover your ancestral roots, connect with your cultural heritage, and find your place in the 
              rich tapestry of African civilization. Trace your family history back to its origins.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <MapPin className="h-3 w-3 mr-1" />
                5,000+ Communities
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Users className="h-3 w-3 mr-1" />
                200+ Cultural Groups
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <TreePine className="h-3 w-3 mr-1" />
                Heritage Discovery
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Progress */}
      <section className="py-8 bg-muted/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Compass className="h-5 w-5" />
                Your Heritage Journey
              </CardTitle>
              <CardDescription>
                Track your progress in discovering your cultural roots
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span>Discovery Progress</span>
                  <span>{discoveryProgress}% Complete</span>
                </div>
                <Progress value={discoveryProgress} className="h-3" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {heritageJourney.map((step, index) => (
                  <div key={step.step} className="text-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                      step.completed ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
                    }`}>
                      {step.completed ? "✓" : step.step}
                    </div>
                    <h4 className="font-medium text-sm mb-1">{step.title}</h4>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="explore" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="explore">Explore Communities</TabsTrigger>
              <TabsTrigger value="cultural">Cultural Groups</TabsTrigger>
              <TabsTrigger value="map">Heritage Map</TabsTrigger>
              <TabsTrigger value="stories">Family Stories</TabsTrigger>
            </TabsList>

            <TabsContent value="explore" className="mt-8">
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Featured Communities</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Popular</Button>
                    <Button variant="outline" size="sm">Recent</Button>
                    <Button variant="outline" size="sm">Verified</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredCommunities.map((community, index) => (
                    <motion.div
                      key={community.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <div className="aspect-video bg-muted overflow-hidden relative">
                          <img
                            src={community.image || "/api/placeholder/400/225"}
                            alt={community.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-black/70 text-white">
                              <MapPin className="h-3 w-3 mr-1" />
                              {community.country}
                            </Badge>
                          </div>
                          {community.verified && (
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-green-600 text-white">
                                <Star className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold">{community.name}</h3>
                            <span className="text-sm text-muted-foreground">{community.population}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {community.description}
                          </p>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Cultural Group:</span>
                              <Badge variant="outline">{community.culturalGroup}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Significance:</span>
                              <span className="font-medium text-right text-xs">{community.significance}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Book className="h-4 w-4 mr-1" />
                              {community.stories} stories
                            </div>
                            <Button size="sm" variant="outline">
                              Explore
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="cultural" className="mt-8">
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-4">African Cultural Groups</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Explore the diverse cultural groups across Africa and discover your heritage connections
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {culturalGroups.map((group, index) => (
                    <motion.div
                      key={group.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardContent className="p-6">
                          <h3 className="text-xl font-bold mb-3">{group.name}</h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Communities:</span>
                              <span className="font-semibold">{group.communities}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Countries:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {group.countries.map((country) => (
                                  <Badge key={country} variant="secondary" className="text-xs">
                                    {country}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <Button className="w-full" variant="outline">
                            <Users className="mr-2 h-4 w-4" />
                            Explore {group.name}
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="map" className="mt-8">
              <div className="text-center py-12">
                <Map className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-4">Interactive Heritage Map</h3>
                <p className="text-muted-foreground mb-6">
                  Explore an interactive map showing migration patterns, cultural connections, and community locations
                </p>
                <Button size="lg">
                  <Globe className="mr-2 h-5 w-5" />
                  Launch Heritage Map
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="stories" className="mt-8">
              <div className="text-center py-12">
                <Book className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-4">Family Stories</h3>
                <p className="text-muted-foreground mb-6">
                  Share and discover family narratives that connect you to your ancestral communities
                </p>
                <div className="flex gap-4 justify-center">
                  <Button size="lg" variant="outline">
                    <Heart className="mr-2 h-5 w-5" />
                    Read Stories
                  </Button>
                  <Button size="lg">
                    <Clock className="mr-2 h-5 w-5" />
                    Share Your Story
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Heritage Discovery</h2>
          <p className="text-xl mb-8 text-blue-100">
            Begin your journey to uncover your ancestral roots and connect with your cultural identity
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
            <Compass className="mr-2 h-5 w-5" />
            Begin Discovery Journey
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-600">True Identity</span>
              </div>
              <p className="text-muted-foreground">
                Discover your roots and connect with your African heritage through community exploration.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Explore</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/identity/communities">Communities</Link></li>
                <li><Link href="/identity/cultures">Cultural Groups</Link></li>
                <li><Link href="/identity/map">Heritage Map</Link></li>
                <li><Link href="/identity/timeline">Historical Timeline</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/identity/family">Family Trees</Link></li>
                <li><Link href="/identity/stories">Family Stories</Link></li>
                <li><Link href="/identity/diaspora">Diaspora Network</Link></li>
                <li><Link href="/identity/reunions">Heritage Trips</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/identity/research">Research Tools</Link></li>
                <li><Link href="/identity/dna">DNA Analysis</Link></li>
                <li><Link href="/identity/genealogy">Genealogy</Link></li>
                <li><Link href="/identity/archive">Heritage Archive</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MyBlak True Identity. Connecting you to your African heritage.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}