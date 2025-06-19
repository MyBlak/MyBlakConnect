import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Camera, Video, FileText, MapPin, Award, DollarSign, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const uploadCategories = [
  { id: "festival", name: "Local Festival", icon: "🎭", description: "Traditional celebrations and ceremonies" },
  { id: "daily-life", name: "Daily Life", icon: "🏘️", description: "Everyday activities and community life" },
  { id: "ancestral", name: "Ancestral Story", icon: "👴", description: "Oral histories and family traditions" },
  { id: "craft", name: "Craft in Action", icon: "🎨", description: "Traditional arts and craftsmanship" },
  { id: "food", name: "Culinary Heritage", icon: "🍲", description: "Traditional cooking and food culture" },
  { id: "music", name: "Musical Heritage", icon: "🎵", description: "Traditional songs and instruments" }
];

const recentSubmissions = [
  {
    id: 1,
    title: "Yam Festival in Kwara State",
    type: "Video",
    category: "Local Festival",
    location: "Ilorin, Nigeria",
    status: "approved",
    earnings: "$85",
    views: 2340,
    date: "2024-02-15",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"
  },
  {
    id: 2,
    title: "Traditional Pottery Making",
    type: "Video",
    category: "Craft in Action",
    location: "Abuja, Nigeria",
    status: "pending",
    earnings: "Pending",
    views: 0,
    date: "2024-02-18",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Elder's Story: Migration Tales",
    type: "Audio",
    category: "Ancestral Story",
    location: "Lagos, Nigeria",
    status: "approved",
    earnings: "$45",
    views: 1567,
    date: "2024-02-10",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0c4d17a7215?w=300&h=200&fit=crop"
  }
];

const leaderboard = [
  { rank: 1, name: "Adunni Okafor", location: "Lagos, NG", submissions: 45, earnings: "$2,340", badge: "Gold" },
  { rank: 2, name: "Kwame Asante", location: "Accra, GH", submissions: 38, earnings: "$1,890", badge: "Silver" },
  { rank: 3, name: "Fatima Diallo", location: "Dakar, SN", submissions: 32, earnings: "$1,560", badge: "Bronze" },
  { rank: 4, name: "Hassan Musa", location: "Kano, NG", submissions: 28, earnings: "$1,340", badge: "Rising Star" },
  { rank: 5, name: "You", location: "Abuja, NG", submissions: 12, earnings: "$580", badge: "Explorer" }
];

export default function CorrespondentsPortal() {
  const [uploadType, setUploadType] = useState("video");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <div className="text-2xl font-bold text-burnt-orange">Correspondents Portal</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm font-medium">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  💰 $580 earned
                </div>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  📊 12 submissions
                </div>
                <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                  🏆 Explorer Badge
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-burnt-orange to-deep-gold bg-clip-text text-transparent">
            Share Your Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Become a cultural correspondent and share authentic stories from your community. 
            From local festivals to ancestral wisdom, help preserve African heritage for the world.
          </p>
        </div>

        <Tabs defaultValue="upload" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="upload">Upload Content</TabsTrigger>
            <TabsTrigger value="submissions">My Submissions</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="p-8 bg-white shadow-lg">
                  <h2 className="text-2xl font-bold mb-6">Upload New Content</h2>
                  
                  {/* Upload Type Selection */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">Content Type</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { type: "video", icon: Video, label: "Video", description: "Stories, festivals, crafts" },
                        { type: "photo", icon: Camera, label: "Photo", description: "Cultural moments, people" },
                        { type: "article", icon: FileText, label: "Article", description: "Written stories, history" }
                      ].map(({ type, icon: Icon, label, description }) => (
                        <motion.div
                          key={type}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setUploadType(type)}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            uploadType === type 
                              ? "border-burnt-orange bg-burnt-orange/5" 
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <Icon className={`w-8 h-8 mb-2 ${uploadType === type ? "text-burnt-orange" : "text-gray-600"}`} />
                          <div className="font-semibold">{label}</div>
                          <div className="text-xs text-gray-600">{description}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">Story Category</label>
                    <div className="grid grid-cols-2 gap-3">
                      {uploadCategories.map((category) => (
                        <motion.div
                          key={category.id}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            selectedCategory === category.id 
                              ? "border-burnt-orange bg-burnt-orange/5" 
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">{category.icon}</div>
                            <div>
                              <div className="font-semibold">{category.name}</div>
                              <div className="text-xs text-gray-600">{category.description}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Title</label>
                      <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter a compelling title for your story"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe your story, its cultural significance, and context"
                        rows={4}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Location</label>
                      <div className="flex space-x-2">
                        <Input
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="City, State, Country"
                          className="flex-1"
                        />
                        <Button variant="outline" size="sm">
                          <MapPin className="w-4 h-4 mr-2" />
                          Use GPS
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Upload Area */}
                  <div className="mt-6 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-burnt-orange transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Drop your files here</h3>
                    <p className="text-gray-600 mb-4">or click to browse from your device</p>
                    <Button className="bg-burnt-orange hover:bg-burnt-orange/90">
                      Choose Files
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      Max file size: 2GB. Supported formats: MP4, MOV, JPG, PNG, PDF
                    </p>
                  </div>

                  <Button className="w-full mt-6 bg-burnt-orange hover:bg-burnt-orange/90 text-white" size="lg">
                    Submit for Review
                  </Button>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Submission Guidelines</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                      <span>Ensure content is culturally authentic and respectful</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                      <span>Get permission from people featured in your content</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                      <span>Provide accurate location and cultural context</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                      <span>High-quality audio and video preferred</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Earnings Potential</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Video Content</span>
                      <span className="font-semibold text-green-600">$50-150</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Photo Series</span>
                      <span className="font-semibold text-green-600">$20-80</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Written Article</span>
                      <span className="font-semibold text-green-600">$30-100</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bonus for Featured</span>
                      <span className="font-semibold text-green-600">+$100</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-3">
                    Earnings depend on quality, uniqueness, and engagement
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Quick Tips</h3>
                  <div className="space-y-2 text-sm">
                    <div>💡 Film during golden hour for better lighting</div>
                    <div>🎤 Use external mic for clearer audio</div>
                    <div>📱 Vertical videos work great for mobile</div>
                    <div>🌍 Tag your exact location for discovery</div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Submissions Tab */}
          <TabsContent value="submissions">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">My Submissions</h2>
                <div className="flex space-x-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentSubmissions.map((submission) => (
                  <motion.div
                    key={submission.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: submission.id * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img 
                          src={submission.thumbnail}
                          alt={submission.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-3 left-3 flex space-x-2">
                          <Badge variant="secondary" className="bg-white/90">
                            {submission.type}
                          </Badge>
                          <Badge 
                            className={`${
                              submission.status === 'approved' 
                                ? 'bg-green-100 text-green-800' 
                                : submission.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {submission.status}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2">{submission.title}</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{submission.location}</span>
                          </div>
                          <div>Category: {submission.category}</div>
                          <div>Submitted: {submission.date}</div>
                        </div>
                        <div className="flex justify-between items-center mt-4 pt-3 border-t">
                          <div className="text-sm">
                            <div className="font-semibold text-green-600">{submission.earnings}</div>
                            <div className="text-gray-600">{submission.views} views</div>
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="p-6 text-center bg-gradient-to-br from-green-50 to-emerald-50">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">$580</div>
                    <div className="text-sm text-gray-600">Total Earnings</div>
                  </Card>
                  <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-cyan-50">
                    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">$125</div>
                    <div className="text-sm text-gray-600">This Month</div>
                  </Card>
                  <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-pink-50">
                    <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-600">$85</div>
                    <div className="text-sm text-gray-600">Best Month</div>
                  </Card>
                </div>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Earnings History</h3>
                  <div className="space-y-4">
                    {[
                      { month: "February 2024", amount: "$125", submissions: 3, status: "paid" },
                      { month: "January 2024", amount: "$85", submissions: 2, status: "paid" },
                      { month: "December 2023", amount: "$200", submissions: 4, status: "paid" },
                      { month: "November 2023", amount: "$170", submissions: 3, status: "paid" }
                    ].map((period, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">{period.month}</div>
                          <div className="text-sm text-gray-600">{period.submissions} submissions</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-600">{period.amount}</div>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            {period.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Payment Information</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Payment Method</div>
                      <div className="font-medium">Bank Transfer</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Next Payment</div>
                      <div className="font-medium">March 1, 2024</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Pending</div>
                      <div className="font-medium text-yellow-600">$45</div>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Update Payment Info
                  </Button>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Performance Metrics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Approval Rate</span>
                      <span className="font-semibold text-green-600">92%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Earnings/Video</span>
                      <span className="font-semibold">$65</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Views</span>
                      <span className="font-semibold">15.2K</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Response Time</span>
                      <span className="font-semibold">3 days</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Top Contributors Leaderboard</h3>
                  <div className="space-y-4">
                    {leaderboard.map((contributor, index) => (
                      <div 
                        key={index} 
                        className={`flex items-center justify-between p-4 rounded-lg ${
                          contributor.name === "You" ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                            index === 0 ? 'bg-yellow-500' : 
                            index === 1 ? 'bg-gray-400' : 
                            index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                          }`}>
                            {contributor.rank}
                          </div>
                          <div>
                            <div className="font-medium">{contributor.name}</div>
                            <div className="text-sm text-gray-600">{contributor.location}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-600">{contributor.earnings}</div>
                          <div className="text-sm text-gray-600">{contributor.submissions} submissions</div>
                        </div>
                        <Badge variant="secondary" className={`${
                          contributor.badge === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                          contributor.badge === 'Silver' ? 'bg-gray-100 text-gray-800' :
                          contributor.badge === 'Bronze' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {contributor.badge}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Community Challenges</h3>
                  <div className="space-y-4">
                    {[
                      { title: "Festival Season", description: "Share videos of local festivals", reward: "$200 bonus", deadline: "March 31" },
                      { title: "Culinary Heritage", description: "Document traditional cooking methods", reward: "$150 bonus", deadline: "April 15" },
                      { title: "Craft Masters", description: "Feature local artisans at work", reward: "$100 bonus", deadline: "April 30" }
                    ].map((challenge, index) => (
                      <div key={index} className="p-4 border border-burnt-orange/20 rounded-lg bg-burnt-orange/5">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold">{challenge.title}</h4>
                          <Badge className="bg-burnt-orange text-white">{challenge.reward}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                        <div className="text-xs text-gray-500">Deadline: {challenge.deadline}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Your Rank</h3>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-burnt-orange mb-2">#5</div>
                    <div className="text-sm text-gray-600 mb-4">out of 1,247 contributors</div>
                    <Badge className="bg-blue-100 text-blue-800">Explorer</Badge>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-sm text-gray-600">Next Badge: Rising Star</div>
                    <Progress value={60} className="mt-2" />
                    <div className="text-xs text-gray-500 mt-1">8 more submissions needed</div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Training Resources</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      📹 Video Production Tips
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      📝 Storytelling Workshop
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      🎨 Cultural Sensitivity Guide
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      💰 Maximizing Earnings
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Community Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Active Contributors</span>
                      <span className="font-semibold">1,247</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stories Shared</span>
                      <span className="font-semibold">5,432</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Countries Covered</span>
                      <span className="font-semibold">34</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Earnings Paid</span>
                      <span className="font-semibold text-green-600">$234K</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default CorrespondentsPortal;