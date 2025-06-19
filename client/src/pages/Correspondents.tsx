import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, 
  Mic, 
  PenTool, 
  MapPin, 
  DollarSign,
  Users,
  Award,
  TrendingUp,
  Plus,
  Upload,
  Eye,
  Heart,
  Share
} from "lucide-react";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

export default function Correspondents() {
  const [selectedCategory, setSelectedCategory] = useState("featured");

  const submissionCategories = [
    { id: "photo", name: "Photo Stories", icon: Camera, reward: "$50-200", color: "bg-blue-500" },
    { id: "video", name: "Video Reports", icon: Mic, reward: "$100-500", color: "bg-red-500" },
    { id: "article", name: "Written Articles", icon: PenTool, reward: "$75-300", color: "bg-green-500" },
    { id: "cultural", name: "Cultural Events", icon: Users, reward: "$25-150", color: "bg-purple-500" },
  ];

  const featuredStories = [
    {
      id: "1",
      title: "Traditional Mask Carving in Benin",
      author: "Kwame Asante",
      location: "Cotonou, Benin",
      type: "Photo Story",
      date: "2024-01-15",
      views: 12500,
      likes: 1240,
      earnings: "$180",
      image: "/stories/benin-masks.jpg",
      verified: true,
      description: "An intimate look at the ancient art of mask carving in Benin City, following master craftsman Oba Ewuare as he creates ceremonial masks.",
    },
    {
      id: "2",
      title: "The Last Griots of Mali",
      author: "Aminata Traoré",
      location: "Bamako, Mali",
      type: "Video Report",
      date: "2024-01-12",
      views: 8700,
      likes: 890,
      earnings: "$350",
      image: "/stories/mali-griots.jpg",
      verified: true,
      description: "A documentary following traditional griots as they preserve oral history through music and storytelling in modern Mali.",
    },
    {
      id: "3",
      title: "Coffee Ceremony in Ethiopian Highlands",
      author: "Desta Kebede",
      location: "Lalibela, Ethiopia",
      type: "Cultural Event",
      date: "2024-01-10",
      views: 6200,
      likes: 654,
      earnings: "$95",
      image: "/stories/ethiopian-coffee.jpg",
      verified: false,
      description: "Capturing the sacred Ethiopian coffee ceremony that brings communities together in the highlands of Lalibela.",
    },
  ];

  const topCorrespondents = [
    { name: "Amara Okafor", location: "Lagos, Nigeria", stories: 47, earnings: "$3,240", verified: true },
    { name: "Kofi Mensah", location: "Accra, Ghana", stories: 52, earnings: "$2,980", verified: true },
    { name: "Fatima Al-Rashid", location: "Cairo, Egypt", stories: 38, earnings: "$2,650", verified: true },
    { name: "Thandiwe Mthembu", location: "Cape Town, South Africa", stories: 41, earnings: "$2,420", verified: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
              <span className="font-bold text-xl text-amber-600">MyBlak Correspondents</span>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Submit Story
            </Button>
            <Button>Join Network</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Share African <span className="text-red-600">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join our network of correspondents documenting life, culture, and traditions across Africa. 
              Get paid for sharing authentic stories from your community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                <Camera className="h-3 w-3 mr-1" />
                Photo & Video Stories
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <DollarSign className="h-3 w-3 mr-1" />
                Earn $25-500 per Story
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <Users className="h-3 w-3 mr-1" />
                Global Audience
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="featured">Featured Stories</TabsTrigger>
              <TabsTrigger value="submit">Submit Content</TabsTrigger>
              <TabsTrigger value="network">Correspondent Network</TabsTrigger>
              <TabsTrigger value="earnings">Earnings</TabsTrigger>
            </TabsList>

            <TabsContent value="featured" className="mt-8">
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Featured Stories</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Recent</Button>
                    <Button variant="outline" size="sm">Popular</Button>
                    <Button variant="outline" size="sm">Top Earning</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {featuredStories.map((story, index) => (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <div className="aspect-video bg-muted overflow-hidden relative">
                          <img
                            src={story.image || "/api/placeholder/400/225"}
                            alt={story.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-black/70 text-white">{story.type}</Badge>
                          </div>
                          {story.verified && (
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-green-600 text-white">
                                <Award className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            </div>
                          )}
                          <div className="absolute bottom-2 right-2">
                            <Badge variant="secondary" className="bg-green-600 text-white">
                              {story.earnings}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold line-clamp-2 text-sm">{story.title}</h3>
                          </div>
                          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                            {story.description}
                          </p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                            <div className="flex items-center">
                              <MapPin className="h-3 w-3 mr-1" />
                              {story.location}
                            </div>
                            <span>{story.date}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium">{story.author}</span>
                            <div className="flex items-center gap-3">
                              <div className="flex items-center">
                                <Eye className="h-3 w-3 mr-1" />
                                {story.views.toLocaleString()}
                              </div>
                              <div className="flex items-center">
                                <Heart className="h-3 w-3 mr-1" />
                                {story.likes.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="submit" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-4">Submit Your Story</h2>
                  <p className="text-muted-foreground">
                    Share authentic stories from your community and earn money for quality content
                  </p>
                </div>

                {/* Submission Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {submissionCategories.map((category) => {
                    const IconComponent = category.icon;
                    return (
                      <Card key={category.id} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                        <CardContent className="p-6">
                          <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                            <IconComponent className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="font-semibold mb-2">{category.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">Earn {category.reward}</p>
                          <Button size="sm" variant="outline">Submit</Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Submission Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Submit New Story</CardTitle>
                    <CardDescription>
                      Fill out the form below to submit your story for review
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Story Title</label>
                        <Input placeholder="Enter a compelling title" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Category</label>
                        <select className="w-full p-2 border rounded-md">
                          <option>Select category</option>
                          <option>Photo Story</option>
                          <option>Video Report</option>
                          <option>Written Article</option>
                          <option>Cultural Event</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Location</label>
                        <Input placeholder="City, Country" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Cultural Context</label>
                        <Input placeholder="Tribe, tradition, or cultural group" />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Story Description</label>
                      <Textarea 
                        placeholder="Provide a detailed description of your story, including cultural significance and context..."
                        rows={4}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Upload Media</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Drop your files here or click to browse
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Supports: JPG, PNG, MP4, MOV (Max 100MB)
                        </p>
                        <Button variant="outline" className="mt-4">
                          Choose Files
                        </Button>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button size="lg" className="bg-red-600 hover:bg-red-700">
                        Submit for Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="network" className="mt-8">
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-4">Correspondent Network</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Connect with our global network of correspondents sharing stories from across Africa
                  </p>
                </div>

                {/* Top Correspondents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Top Correspondents This Month
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topCorrespondents.map((correspondent, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{correspondent.name}</h3>
                                {correspondent.verified && (
                                  <Badge className="bg-green-100 text-green-800">
                                    <Award className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{correspondent.location}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-green-600">{correspondent.earnings}</p>
                            <p className="text-sm text-muted-foreground">{correspondent.stories} stories</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Join Network CTA */}
                <Card className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">Join Our Correspondent Network</h3>
                    <p className="mb-6 text-red-100">
                      Become part of our global community and start earning money by sharing authentic African stories
                    </p>
                    <Button size="lg" variant="secondary">
                      <Plus className="mr-2 h-5 w-5" />
                      Apply to Join
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="earnings" className="mt-8">
              <div className="text-center py-12">
                <DollarSign className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-4">Earnings Dashboard</h3>
                <p className="text-muted-foreground mb-6">
                  Track your earnings, payments, and performance metrics
                </p>
                <Button size="lg">Sign In to View Earnings</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Simple steps to start earning from your stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Create Content</h3>
              <p className="text-muted-foreground">
                Capture authentic stories from your community through photos, videos, or articles
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Submit for Review</h3>
              <p className="text-muted-foreground">
                Upload your content with cultural context and detailed descriptions
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Get Approved</h3>
              <p className="text-muted-foreground">
                Our editorial team reviews content for quality and authenticity
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Earn Money</h3>
              <p className="text-muted-foreground">
                Receive payment based on content quality, views, and engagement
              </p>
            </div>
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
                <span className="font-bold text-xl text-amber-600">MyBlak Correspondents</span>
              </div>
              <p className="text-muted-foreground">
                Empowering African voices through community-driven storytelling.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Correspondents</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/correspondents/submit">Submit Content</Link></li>
                <li><Link href="/correspondents/guidelines">Guidelines</Link></li>
                <li><Link href="/correspondents/payments">Payment Info</Link></li>
                <li><Link href="/correspondents/training">Training</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Content Types</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/correspondents/photo">Photo Stories</Link></li>
                <li><Link href="/correspondents/video">Video Reports</Link></li>
                <li><Link href="/correspondents/articles">Articles</Link></li>
                <li><Link href="/correspondents/events">Cultural Events</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/correspondents/faq">FAQ</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/correspondents/ethics">Editorial Ethics</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MyBlak Correspondents. Amplifying African voices worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}