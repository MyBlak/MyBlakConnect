import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import MediaUpload from "@/components/MediaUpload";
import MediaManager from "@/components/MediaManager";
import CreateContentForm from "@/components/CreateContentForm";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Calendar,
  User,
  Globe,
  Video,
  Image,
  Music,
  Upload,
  Download,
  Settings,
  Clock,
  TrendingUp,
  BarChart3,
  Users,
  Heart,
  MessageSquare,
  Share2,
  PlayCircle,
  PauseCircle,
  MoreHorizontal
} from "lucide-react";

export default function AdminContent() {
  const [selectedContent, setSelectedContent] = useState(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const contentStats = [
    {
      title: "Total Content",
      value: "4,923",
      change: "+25%",
      icon: FileText,
      color: "text-blue-600",
      description: "All content items"
    },
    {
      title: "Media Files",
      value: "12,847",
      change: "+32%",
      icon: Video,
      color: "text-purple-600",
      description: "Videos, images, audio"
    },
    {
      title: "Published Today",
      value: "47",
      change: "+89%",
      icon: Calendar,
      color: "text-green-600",
      description: "New publications"
    },
    {
      title: "Total Engagement",
      value: "2.8M",
      change: "+41%",
      icon: TrendingUp,
      color: "text-amber-600",
      description: "Views, likes, shares"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content & Media Management</h1>
          <p className="text-muted-foreground">Create, manage, and publish content across all platforms</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload Media
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Content
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Content</DialogTitle>
                <DialogDescription>
                  Create and publish content across MyBlak platforms
                </DialogDescription>
              </DialogHeader>
              <CreateContentForm onClose={() => setShowCreateDialog(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contentStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800`}>
                  <IconComponent className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mb-2">{stat.description}</p>
                <Badge variant="secondary" className="mt-1">
                  {stat.change} from last month
                </Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Enhanced Content Management */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media">Media Library</TabsTrigger>
          <TabsTrigger value="upload">Upload</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Content Performance Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
                <CardDescription>Most viewed content across platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: "African Sunset Documentary", platform: "TV Platform", views: "145K", engagement: "94%" },
                    { title: "Traditional Kente Weaving", platform: "Marketplace", views: "89K", engagement: "87%" },
                    { title: "Yoruba Language Basics", platform: "Language Hub", views: "67K", engagement: "92%" },
                    { title: "Ancient Mali Empire", platform: "Research", views: "43K", engagement: "89%" },
                    { title: "Ethiopian Coffee Ceremony", platform: "TV Platform", views: "38K", engagement: "91%" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      <div>
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.platform}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">{item.views}</p>
                        <Badge variant="secondary" className="text-xs">{item.engagement}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest content updates and submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { user: "Amara Okonkwo", action: "Published documentary", content: "Senegal Music Heritage", time: "2 min ago", avatar: "/api/placeholder/32/32" },
                    { user: "Kwame Asante", action: "Updated product", content: "Handwoven Baskets", time: "15 min ago", avatar: "/api/placeholder/32/32" },
                    { user: "Dr. Zara Mwangi", action: "Submitted research", content: "Ancient Trade Routes", time: "1 hour ago", avatar: "/api/placeholder/32/32" },
                    { user: "Olu Fadipe", action: "Created lesson", content: "Igbo Conversations", time: "2 hours ago", avatar: "/api/placeholder/32/32" },
                    { user: "Nia Osei", action: "Posted report", content: "Ghana Fashion Week", time: "3 hours ago", avatar: "/api/placeholder/32/32" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={activity.avatar} />
                        <AvatarFallback>{activity.user.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.content}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>All Content</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search content..." className="pl-10 w-80" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: "African Cultural Heritage Documentary",
                    type: "Video",
                    platform: "TV Platform",
                    status: "Published",
                    views: "45.2K",
                    publishedAt: "2024-06-18",
                    author: "Amara Okonkwo"
                  },
                  {
                    id: 2,
                    title: "Traditional Kente Weaving Techniques",
                    type: "Article",
                    platform: "Marketplace",
                    status: "Published",
                    views: "23.8K",
                    publishedAt: "2024-06-17",
                    author: "Kwame Asante"
                  },
                  {
                    id: 3,
                    title: "Yoruba Language: Basic Greetings",
                    type: "Audio",
                    platform: "Language Hub",
                    status: "Published",
                    views: "18.5K",
                    publishedAt: "2024-06-16",
                    author: "Olu Fadipe"
                  },
                  {
                    id: 4,
                    title: "Ancient Mali Empire Research",
                    type: "Document",
                    platform: "Research Portal",
                    status: "Under Review",
                    views: "0",
                    publishedAt: "",
                    author: "Dr. Zara Mwangi"
                  }
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        {item.type === 'Video' && <Video className="h-6 w-6 text-gray-600" />}
                        {item.type === 'Article' && <FileText className="h-6 w-6 text-gray-600" />}
                        {item.type === 'Audio' && <Music className="h-6 w-6 text-gray-600" />}
                        {item.type === 'Document' && <FileText className="h-6 w-6 text-gray-600" />}
                      </div>
                      <div>
                        <h4 className="font-medium">{item.title}</h4>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <span>{item.author}</span>
                          <span>•</span>
                          <Badge variant="outline">{item.platform}</Badge>
                          <span>•</span>
                          <Badge variant={item.status === 'Published' ? 'default' : 'secondary'}>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium">{item.views} views</p>
                        <p className="text-sm text-muted-foreground">{item.publishedAt}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <MediaManager multiSelect={true} />
        </TabsContent>

        <TabsContent value="upload" className="space-y-4">
          <MediaUpload onUploadComplete={(files) => console.log('Files uploaded:', files)} />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Content Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Views</span>
                    <Badge>2.8M</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Engagement Rate</span>
                    <Badge variant="outline">8.7%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Average Watch Time</span>
                    <Badge variant="secondary">4:32</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">TV Platform</span>
                    <Badge>45%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Marketplace</span>
                    <Badge variant="outline">25%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Other Platforms</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Videos</span>
                    <Badge>1,234</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Articles</span>
                    <Badge variant="outline">2,567</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Audio</span>
                    <Badge variant="secondary">891</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Settings</CardTitle>
              <CardDescription>Configure content publishing and moderation settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                Content settings interface will be implemented here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}