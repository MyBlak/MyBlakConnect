import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Filter, 
  BarChart3,
  Users,
  Globe,
  Clock,
  TrendingUp,
  Eye,
  Edit3,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RealTimeContentManager } from "@/components/RealTimeContentManager";
import { LiveContentFeed } from "@/components/LiveContentFeed";
import { useAuth } from "@/hooks/useAuth";

export default function ContentManagement() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('editor');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const dashboardStats = {
    totalContent: 2847,
    liveContent: 12,
    weeklyViews: 45672,
    engagement: 89.3,
    activeCollaborators: 156,
    scheduledPosts: 23
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-cream">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-dark-brown">Content Management</h1>
                <p className="text-gray-600">Real-time collaborative content system</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="hidden sm:flex">
                {user?.role || 'Content Creator'}
              </Badge>
              <Button className="bg-burnt-orange hover:bg-burnt-orange/90">
                <Plus className="w-4 h-4 mr-2" />
                New Content
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Total Content</p>
                    <p className="text-xl font-bold text-dark-brown">{dashboardStats.totalContent.toLocaleString()}</p>
                  </div>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Live Now</p>
                    <p className="text-xl font-bold text-dark-brown flex items-center">
                      {dashboardStats.liveContent}
                      <div className="w-2 h-2 bg-red-500 rounded-full ml-2 animate-pulse"></div>
                    </p>
                  </div>
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-4 h-4 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Weekly Views</p>
                    <p className="text-xl font-bold text-dark-brown">{dashboardStats.weeklyViews.toLocaleString()}</p>
                  </div>
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Engagement</p>
                    <p className="text-xl font-bold text-dark-brown">{dashboardStats.engagement}%</p>
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Collaborators</p>
                    <p className="text-xl font-bold text-dark-brown">{dashboardStats.activeCollaborators}</p>
                  </div>
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Scheduled</p>
                    <p className="text-xl font-bold text-dark-brown">{dashboardStats.scheduledPosts}</p>
                  </div>
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-dark-brown">Content Management System</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Real-time Active
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-5 mb-6">
                  <TabsTrigger value="editor">Content Editor</TabsTrigger>
                  <TabsTrigger value="feed">Live Feed</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
                  <TabsTrigger value="scheduling">Scheduling</TabsTrigger>
                </TabsList>

                <TabsContent value="editor" className="mt-0">
                  <div className="border rounded-lg overflow-hidden">
                    <RealTimeContentManager />
                  </div>
                </TabsContent>

                <TabsContent value="feed" className="mt-0">
                  <div className="space-y-6">
                    {/* Feed Controls */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            placeholder="Search live content..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Content</SelectItem>
                          <SelectItem value="live">Live Now</SelectItem>
                          <SelectItem value="trending">Trending</SelectItem>
                          <SelectItem value="featured">Featured</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <LiveContentFeed filter={filter as any} />
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="mt-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Content Performance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span>Most Viewed Content</span>
                            <Badge variant="outline">1.2K views</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Highest Engagement</span>
                            <Badge variant="outline">94% rate</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Best Performing Tag</span>
                            <Badge variant="outline">#tradition</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Average Read Time</span>
                            <Badge variant="outline">4:32 min</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Real-time Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span>Active Readers</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="font-semibold">342</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Live Streams</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                              <span className="font-semibold">12</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Comments/min</span>
                            <span className="font-semibold">23</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Shares/hour</span>
                            <span className="font-semibold">156</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">Cultural Impact Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-burnt-orange">54</div>
                            <div className="text-sm text-gray-600">Countries Reached</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-burnt-orange">1,247</div>
                            <div className="text-sm text-gray-600">Cultural Stories</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-burnt-orange">89</div>
                            <div className="text-sm text-gray-600">Languages Featured</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-burnt-orange">2.1M</div>
                            <div className="text-sm text-gray-600">Global Audience</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="collaboration" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Active Collaborations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                KA
                              </div>
                              <div>
                                <div className="font-medium">Kwame Asante</div>
                                <div className="text-sm text-gray-600">Editing: Kente Weaving Guide</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                              Online
                            </Badge>
                          </div>

                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                FD
                              </div>
                              <div>
                                <div className="font-medium">Fatima Diallo</div>
                                <div className="text-sm text-gray-600">Reviewing: Griot Traditions</div>
                              </div>
                            </div>
                            <Badge className="bg-yellow-100 text-yellow-800">
                              <Clock className="w-3 h-3 mr-1" />
                              Away
                            </Badge>
                          </div>

                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                                JK
                              </div>
                              <div>
                                <div className="font-medium">John Kiplagat</div>
                                <div className="text-sm text-gray-600">Creating: Maasai Ceremony Guide</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                              Online
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Team Permissions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span>Content Creation</span>
                            <Badge variant="outline">All Members</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Publishing Rights</span>
                            <Badge variant="outline">Editors & Admins</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Live Broadcasting</span>
                            <Badge variant="outline">Verified Members</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Analytics Access</span>
                            <Badge variant="outline">Team Leads</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="scheduling" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Scheduled Publications</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <div className="font-medium">Ethiopian Coffee Ceremony Guide</div>
                              <div className="text-sm text-gray-600">Scheduled for Dec 20, 2024 at 2:00 PM</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">Ready</Badge>
                              <Button size="sm" variant="ghost">
                                <Edit3 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <div className="font-medium">Yoruba Festival Live Stream</div>
                              <div className="text-sm text-gray-600">Scheduled for Dec 22, 2024 at 6:00 PM</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className="bg-red-100 text-red-800">Live Event</Badge>
                              <Button size="sm" variant="ghost">
                                <Edit3 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <div className="font-medium">Ndebele Art Workshop</div>
                              <div className="text-sm text-gray-600">Scheduled for Dec 25, 2024 at 10:00 AM</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">Draft</Badge>
                              <Button size="sm" variant="ghost">
                                <Edit3 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Publishing Calendar</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-8 text-gray-500">
                          <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p>Interactive calendar view coming soon</p>
                          <p className="text-sm">Manage your content schedule visually</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}