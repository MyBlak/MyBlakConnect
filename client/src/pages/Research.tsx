import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  BookOpen, 
  MapPin, 
  Calendar,
  Users,
  Award,
  Filter,
  Eye,
  Clock
} from "lucide-react";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

export default function Research() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Research", count: 234 },
    { id: "kingdoms", name: "Ancient Kingdoms", count: 45 },
    { id: "traditions", name: "Cultural Traditions", count: 67 },
    { id: "languages", name: "Languages", count: 32 },
    { id: "migrations", name: "Migration Patterns", count: 28 },
    { id: "rituals", name: "Rituals & Ceremonies", count: 41 },
    { id: "art", name: "Art & Symbols", count: 21 },
  ];

  const featuredResearch = [
    {
      id: "1",
      title: "The Mali Empire: Gold, Salt, and Trade Routes",
      excerpt: "Comprehensive analysis of the economic foundations that made Mali one of the wealthiest empires in medieval history.",
      author: "Dr. Aminata Traoré",
      institution: "University of Bamako",
      publishedDate: "2024-01-15",
      readTime: "12 min",
      category: "Ancient Kingdoms",
      tags: ["Mali", "Trade", "Economics", "Medieval Africa"],
      citations: 47,
      isVerified: true,
    },
    {
      id: "2",
      title: "Oral Traditions of the Akan People: Preserving History Through Storytelling",
      excerpt: "An in-depth study of how the Akan people of Ghana have maintained their historical narratives through oral tradition.",
      author: "Prof. Kwame Asante",
      institution: "University of Ghana",
      publishedDate: "2024-01-10",
      readTime: "18 min",
      category: "Cultural Traditions",
      tags: ["Akan", "Oral History", "Ghana", "Storytelling"],
      citations: 32,
      isVerified: true,
    },
    {
      id: "3",
      title: "The Kingdom of Kush: Nubian Pharaohs and Egyptian Influence",
      excerpt: "Exploring the complex relationship between Kush and Egypt during the 25th Dynasty period.",
      author: "Dr. Sarah Mahmoud",
      institution: "Cairo University",
      publishedDate: "2024-01-08",
      readTime: "15 min",
      category: "Ancient Kingdoms",
      tags: ["Kush", "Nubia", "Egypt", "Pharaohs"],
      citations: 63,
      isVerified: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
              <span className="font-bold text-xl text-amber-600">MyBlak Research</span>
            </div>
          </Link>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search research papers, topics, or authors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline">Contribute</Button>
            <Link href="/login">
              <Button>Access Portal</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              African Heritage <span className="text-blue-600">Research Portal</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Explore verified academic research on African history, culture, languages, and traditions. 
              Discover peer-reviewed studies and contribute to the preservation of African knowledge.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <BookOpen className="h-3 w-3 mr-1" />
                500+ Research Papers
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Users className="h-3 w-3 mr-1" />
                150+ Verified Researchers
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <Award className="h-3 w-3 mr-1" />
                Peer-Reviewed Content
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Research Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className="w-full justify-between"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <span>{category.name}</span>
                      <Badge variant="secondary">{category.count}</Badge>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Filter by</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Time Period</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Periods</option>
                      <option>Ancient (Before 500 CE)</option>
                      <option>Medieval (500-1500 CE)</option>
                      <option>Colonial (1500-1960)</option>
                      <option>Modern (1960-Present)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Region</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Regions</option>
                      <option>West Africa</option>
                      <option>East Africa</option>
                      <option>Central Africa</option>
                      <option>Southern Africa</option>
                      <option>North Africa</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Language</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Languages</option>
                      <option>English</option>
                      <option>French</option>
                      <option>Arabic</option>
                      <option>Portuguese</option>
                      <option>Swahili</option>
                    </select>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <main className="lg:col-span-3">
              <Tabs defaultValue="featured" className="mb-8">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="featured">Featured</TabsTrigger>
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="popular">Most Cited</TabsTrigger>
                  <TabsTrigger value="browse">Browse All</TabsTrigger>
                </TabsList>

                <TabsContent value="featured" className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Featured Research</h2>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Sort
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {featuredResearch.map((paper, index) => (
                      <motion.div
                        key={paper.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge>{paper.category}</Badge>
                                  {paper.isVerified && (
                                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                                      <Award className="h-3 w-3 mr-1" />
                                      Verified
                                    </Badge>
                                  )}
                                </div>
                                <h3 className="text-xl font-semibold mb-2 hover:text-blue-600 transition-colors">
                                  {paper.title}
                                </h3>
                                <p className="text-muted-foreground mb-4 line-clamp-2">
                                  {paper.excerpt}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                              <div className="flex items-center gap-4">
                                <span className="font-medium">{paper.author}</span>
                                <span>{paper.institution}</span>
                                <div className="flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {paper.publishedDate}
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {paper.readTime}
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center">
                                  <Eye className="h-3 w-3 mr-1" />
                                  {paper.citations} citations
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {paper.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="recent">
                  <div className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Recent Research</h3>
                    <p className="text-muted-foreground">
                      Latest publications and research updates will appear here.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="popular">
                  <div className="text-center py-12">
                    <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Most Cited Research</h3>
                    <p className="text-muted-foreground">
                      Highly cited and influential research papers.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="browse">
                  <div className="text-center py-12">
                    <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Browse All Research</h3>
                    <p className="text-muted-foreground">
                      Complete research database with advanced search capabilities.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </main>
          </div>
        </div>
      </section>

      {/* Research Highlights */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Research Highlights</h2>
            <p className="text-xl text-muted-foreground">
              Discover groundbreaking research in African studies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Geographic Studies</h3>
                <p className="text-muted-foreground">
                  Mapping ancient trade routes, migration patterns, and settlement locations
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cultural Anthropology</h3>
                <p className="text-muted-foreground">
                  Understanding social structures, customs, and belief systems
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Linguistic Research</h3>
                <p className="text-muted-foreground">
                  Documenting languages, dialects, and oral traditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-600">MyBlak Research</span>
              </div>
              <p className="text-muted-foreground">
                Advancing African studies through collaborative research and knowledge sharing.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Research Areas</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/research/history">History</Link></li>
                <li><Link href="/research/culture">Culture</Link></li>
                <li><Link href="/research/languages">Languages</Link></li>
                <li><Link href="/research/archaeology">Archaeology</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Researchers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/research/submit">Submit Research</Link></li>
                <li><Link href="/research/peer-review">Peer Review</Link></li>
                <li><Link href="/research/guidelines">Guidelines</Link></li>
                <li><Link href="/research/ethics">Research Ethics</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/research/database">Database</Link></li>
                <li><Link href="/research/citations">Citations</Link></li>
                <li><Link href="/research/methodology">Methodology</Link></li>
                <li><Link href="/research/funding">Funding</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MyBlak Research Portal. Advancing African knowledge worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}