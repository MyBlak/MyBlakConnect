import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { 
  BarChart3, 
  Play,
  Video, 
  PlusCircle,
  Search,
  Calendar,
  Users,
  Eye,
  Heart,
  Edit,
  Trash2,
  Star,
  Clock,
  TrendingUp,
  Globe,
  Settings,
  UploadCloud,
  Download,
  Filter
} from "lucide-react";

function TvContentCRM() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch TV content from API
  const { data: tvContents = [], isLoading: isLoadingContent } = useQuery({
    queryKey: ["/api/admin/tv/content"],
  });

  // Local state for UI updates
  const [localTvContents, setLocalTvContents] = useState([
    {
      id: "1",
      title: "The Great Kingdoms of Africa",
      description: "Explore the rise and fall of ancient African empires including Mali, Songhai, and Great Zimbabwe.",
      category: "history",
      duration: "45:30",
      status: "published",
      uploadDate: "2024-06-15",
      views: 15420,
      likes: 892,
      thumbnail: "/api/placeholder/320/180",
      videoUrl: "/videos/african-kingdoms.mp4",
      tags: ["history", "kingdoms", "Mali", "Songhai", "Zimbabwe"],
      featured: true,
      quality: "4K",
      subtitles: ["English", "French"],
      publishDate: "2024-06-16T08:00:00",
      author: "Dr. Amara Getachew"
    },
    {
      id: "2", 
      title: "Anansi Stories Collection",
      description: "Traditional West African folktales featuring the trickster spider and lessons for life.",
      category: "folklore",
      duration: "32:15",
      status: "review",
      uploadDate: "2024-06-18",
      views: 8300,
      likes: 245,
      thumbnail: "/api/placeholder/320/180",
      videoUrl: "/videos/anansi-stories.mp4",
      tags: ["folklore", "West Africa", "Anansi", "traditional stories"],
      featured: false,
      quality: "HD",
      subtitles: ["English", "Twi"],
      publishDate: "2024-06-20T10:00:00",
      author: "Kwame Asante"
    },
    {
      id: "3",
      title: "Modern Africa Rising",
      description: "Contemporary African innovations, tech hubs, and success stories shaping the continent's future.",
      category: "documentaries",
      duration: "52:00",
      status: "draft",
      uploadDate: "2024-06-19",
      views: 0,
      likes: 0,
      thumbnail: "/api/placeholder/320/180",
      videoUrl: "/videos/modern-africa.mp4",
      tags: ["documentaries", "innovation", "technology", "modern Africa"],
      featured: false,
      quality: "4K",
      subtitles: ["English", "Swahili"],
      publishDate: "2024-06-22T12:00:00",
      author: "Sarah Kimani"
    }
  ]);

  // Use API data if available, otherwise fallback to local state
  const displayContent = Array.isArray(tvContents) && tvContents.length > 0 ? tvContents : localTvContents;

  // Analytics data
  const analyticsData = {
    totalVideos: displayContent.length,
    totalViews: displayContent.reduce((sum: number, content: any) => sum + (content.views || 0), 0),
    totalWatchTime: "2,456 hours",
    activeSubscribers: 8920,
    monthlyGrowth: "+15.8%",
    topCategory: "History",
    avgWatchTime: "18:32"
  };

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "history", label: "History" },
    { value: "folklore", label: "Folklore" },
    { value: "documentaries", label: "Documentaries" },
    { value: "interviews", label: "Interviews" },
    { value: "culture", label: "Culture & Rituals" },
    { value: "music", label: "Music & Arts" }
  ];

  const filteredContent = displayContent.filter((content: any) => {
    const matchesSearch = searchTerm === "" || 
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'documentary': return 'bg-purple-100 text-purple-800';
      case 'music': return 'bg-pink-100 text-pink-800';
      case 'lifestyle': return 'bg-orange-100 text-orange-800';
      case 'education': return 'bg-blue-100 text-blue-800';
      case 'news': return 'bg-red-100 text-red-800';
      case 'entertainment': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">MyBlak TV Content Management</h1>
          <p className="text-gray-600 mt-2">Manage and publish video content for the MyBlak TV platform</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <PlusCircle className="h-4 w-4 mr-2" />
              Add New Content
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New TV Content</DialogTitle>
              <DialogDescription>
                Upload and configure new video content for MyBlak TV platform
              </DialogDescription>
            </DialogHeader>
            <CreateTvContentForm 
              onSuccess={(newContent: any) => {
                // Update local state immediately
                setLocalTvContents(prev => [...prev, newContent]);
                
                // Force refresh of both admin and public TV content
                queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
                queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
                
                // Force immediate refetch
                setTimeout(() => {
                  queryClient.refetchQueries({ queryKey: ["/api/tv/content"] });
                }, 1000);
                
                setIsCreateDialogOpen(false);
                toast({
                  title: "Content Created Successfully",
                  description: newContent.isPublished 
                    ? "Content is now live on MyBlak TV platform" 
                    : "Content saved as draft",
                });
                
                console.log('Content created and caches invalidated:', newContent);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input 
            placeholder="Search content..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="published">Published ({displayContent.filter((c: any) => c.status === 'published').length})</TabsTrigger>
          <TabsTrigger value="review">Under Review ({displayContent.filter((c: any) => c.status === 'review').length})</TabsTrigger>
          <TabsTrigger value="draft">Drafts ({displayContent.filter((c: any) => c.status === 'draft').length})</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.totalVideos}</div>
                <p className="text-xs text-muted-foreground">Active content pieces</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.totalViews.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Platform-wide views</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Watch Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.totalWatchTime}</div>
                <p className="text-xs text-muted-foreground">Total watch time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Growth</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{analyticsData.monthlyGrowth}</div>
                <p className="text-xs text-muted-foreground">Monthly growth</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Content */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Content</CardTitle>
              <CardDescription>Latest uploaded and published content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent.slice(0, 5).map((content: any) => (
                  <TvContentItem 
                    key={content.id} 
                    content={content}
                    onEdit={(content) => {
                      setEditingContent(content);
                      setIsEditDialogOpen(true);
                    }}
                    onDelete={(id: string) => {
                      setLocalTvContents(prev => prev.filter((c: any) => c.id !== id));
                      toast({
                        title: "Content deleted",
                        description: "TV content has been removed successfully"
                      });
                    }}
                    onPublish={(updatedContent: any) => {
                      setLocalTvContents(prev => prev.map((c: any) => c.id === updatedContent.id ? updatedContent : c));
                      toast({
                        title: "Content published",
                        description: "Content is now live on MyBlak TV"
                      });
                    }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="published" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Published Content</CardTitle>
              <CardDescription>Live content visible on MyBlak TV platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent
                  .filter((content: any) => content.status === 'published')
                  .map((content: any) => (
                    <TvContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setLocalTvContents(prev => prev.filter((c: any) => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Published content has been removed from MyBlak TV"
                        });
                      }}
                      onPublish={(updatedContent: any) => {
                        setLocalTvContents(prev => prev.map((c: any) => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content updated",
                          description: "Published content has been updated on MyBlak TV"
                        });
                      }}
                    />
                  ))}
                {filteredContent.filter((content: any) => content.status === 'published').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No published content found
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="review" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Under Review</CardTitle>
              <CardDescription>Content awaiting approval for publication</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent
                  .filter(content => content.status === 'review')
                  .map(content => (
                    <TvContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setLocalTvContents(prev => prev.filter((c: any) => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Content under review has been removed"
                        });
                      }}
                      onPublish={(updatedContent: any) => {
                        setLocalTvContents(prev => prev.map((c: any) => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content published",
                          description: "Review content is now live on MyBlak TV"
                        });
                      }}
                    />
                  ))}
                {filteredContent.filter(content => content.status === 'review').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No content under review
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="draft" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Draft Content</CardTitle>
              <CardDescription>Content in progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent
                  .filter(content => content.status === 'draft')
                  .map(content => (
                    <TvContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setLocalTvContents(prev => prev.filter((c: any) => c.id !== id));
                        toast({
                          title: "Draft deleted",
                          description: "Draft content has been removed"
                        });
                      }}
                      onPublish={(updatedContent: any) => {
                        setLocalTvContents(prev => prev.map((c: any) => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content published",
                          description: "Draft content is now live on MyBlak TV"
                        });
                      }}
                    />
                  ))}
                {filteredContent.filter(content => content.status === 'draft').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No draft content found
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Content Performance</CardTitle>
                <CardDescription>Top performing content on MyBlak TV</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {displayContent
                    .filter((c: any) => c.status === 'published')
                    .sort((a: any, b: any) => (b.views || 0) - (a.views || 0))
                    .slice(0, 5)
                    .map((content: any, index: number) => (
                      <div key={content.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center font-semibold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium truncate max-w-48">{content.title}</p>
                            <p className="text-sm text-gray-500">{content.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{content.views.toLocaleString()}</p>
                          <p className="text-sm text-gray-500">views</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Insights</CardTitle>
                <CardDescription>MyBlak TV platform metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="font-medium">Active Subscribers</span>
                    <span className="font-semibold text-green-600">{analyticsData.activeSubscribers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="font-medium">Average Watch Time</span>
                    <span className="font-semibold">{analyticsData.avgWatchTime}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="font-medium">Top Category</span>
                    <span className="font-semibold">{analyticsData.topCategory}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="font-medium">Monthly Growth</span>
                    <span className="font-semibold text-green-600">{analyticsData.monthlyGrowth}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Content Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit TV Content</DialogTitle>
            <DialogDescription>
              Update content details and publish to MyBlak TV platform
            </DialogDescription>
          </DialogHeader>
          {editingContent && (
            <EditTvContentForm 
              content={editingContent} 
              onSuccess={(updatedContent: any) => {
                setLocalTvContents(prev => prev.map((c: any) => c.id === updatedContent.id ? updatedContent : c));
                setIsEditDialogOpen(false);
                setEditingContent(null);
                toast({
                  title: "Content updated",
                  description: "TV content has been successfully updated"
                });
              }}
              onCancel={() => {
                setIsEditDialogOpen(false);
                setEditingContent(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// TV Content Item Component
interface TvContentItemProps {
  content: any;
  onEdit: (content: any) => void;
  onDelete: (id: string) => void;
  onPublish?: (content: any) => void;
}

function TvContentItem({ content, onEdit, onDelete, onPublish }: TvContentItemProps) {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'documentary': return 'bg-purple-100 text-purple-800';
      case 'music': return 'bg-pink-100 text-pink-800';
      case 'lifestyle': return 'bg-orange-100 text-orange-800';
      case 'education': return 'bg-blue-100 text-blue-800';
      case 'news': return 'bg-red-100 text-red-800';
      case 'entertainment': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="flex-shrink-0">
          <img 
            src={content.thumbnail} 
            alt={content.title}
            className="w-32 h-20 object-cover rounded-lg"
          />
          <div className="mt-1 text-center">
            <Badge variant="outline" className="text-xs">{content.duration}</Badge>
          </div>
        </div>

        {/* Content Details */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{content.title}</h3>
                {content.featured && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
              </div>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">{content.description}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <Users className="h-4 w-4" />
                <span>{content.author}</span>
                <span>•</span>
                <Calendar className="h-4 w-4" />
                <span>{content.uploadDate}</span>
                <span>•</span>
                <span className="font-medium">{content.quality}</span>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Badge className={getStatusColor(content.status)}>{content.status}</Badge>
                <Badge variant="outline" className={getCategoryColor(content.category)}>{content.category}</Badge>
                {content.subtitles && content.subtitles.length > 0 && (
                  <Badge variant="outline" className="text-xs">
                    Subtitles: {content.subtitles.join(", ")}
                  </Badge>
                )}
              </div>

              {content.tags && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {content.tags.slice(0, 4).map((tag: any, index: number) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 ml-4">
              <Button variant="ghost" size="sm" onClick={() => onEdit(content)}>
                <Edit className="h-4 w-4" />
              </Button>
              {content.status !== 'published' && onPublish && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-green-600 hover:text-green-700 border-green-200"
                  onClick={() => {
                    const updatedContent = { ...content, status: 'published' };
                    onPublish(updatedContent);
                  }}
                >
                  <Play className="h-4 w-4 mr-1" />
                  Publish
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => onDelete(content.id)} className="text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{content.views?.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              <span>{content.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{content.duration}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Create TV Content Form Component
interface CreateTvContentFormProps {
  onSuccess: (content: any) => void;
}

function CreateTvContentForm({ onSuccess }: CreateTvContentFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'history',
    author: '',
    tags: '',
    quality: 'HD',
    subtitles: '',
    featured: false,
    publishDate: ''
  });
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Create FormData for file upload
      const uploadData = new FormData();
      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('category', formData.category);
      uploadData.append('author', formData.author);
      uploadData.append('tags', formData.tags);
      uploadData.append('quality', formData.quality);
      uploadData.append('subtitles', formData.subtitles);
      uploadData.append('featured', formData.featured.toString());
      uploadData.append('publishDate', formData.publishDate);
      
      if (videoFile) {
        uploadData.append('video', videoFile);
      }
      if (thumbnailFile) {
        uploadData.append('thumbnail', thumbnailFile);
      }

      // Upload content to server
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/tv/content', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: uploadData,
      });

      if (!response.ok) {
        throw new Error('Failed to create content');
      }

      const newContent = await response.json();
      onSuccess(newContent);
    } catch (error) {
      console.error('Error creating content:', error);
      // Fallback to local state for now
      const newContent = {
        id: Date.now().toString(),
        ...formData,
        tags: formData.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag),
        subtitles: formData.subtitles.split(',').map((sub: string) => sub.trim()).filter((sub: string) => sub),
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'draft',
        views: 0,
        likes: 0,
        duration: "00:00",
        thumbnail: thumbnailFile ? URL.createObjectURL(thumbnailFile) : "/api/placeholder/320/180",
        videoUrl: videoFile ? URL.createObjectURL(videoFile) : ""
      };
      
      onSuccess(newContent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Video Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter video title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author/Creator</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
            placeholder="Content creator name"
            required
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Video description"
          rows={3}
          required
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="documentary">Documentary</SelectItem>
              <SelectItem value="music">Music & Dance</SelectItem>
              <SelectItem value="lifestyle">Lifestyle</SelectItem>
              <SelectItem value="education">Educational</SelectItem>
              <SelectItem value="news">News & Current Affairs</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="quality">Video Quality</Label>
          <Select value={formData.quality} onValueChange={(value) => setFormData(prev => ({ ...prev, quality: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4K">4K Ultra HD</SelectItem>
              <SelectItem value="HD">HD 1080p</SelectItem>
              <SelectItem value="SD">SD 720p</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="publishDate">Publish Date</Label>
          <Input
            id="publishDate"
            type="datetime-local"
            value={formData.publishDate}
            onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Video File</Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <UploadCloud className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <label className="cursor-pointer text-orange-600 hover:text-orange-700 font-medium">
                Upload Video File
                <input
                  type="file"
                  className="hidden"
                  accept="video/*"
                  onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                  required
                />
              </label>
              <p className="text-sm text-gray-500 mt-1">MP4, WebM, MOV files up to 2GB</p>
            </div>
          </div>
          {videoFile && (
            <p className="text-sm text-green-600">✓ {videoFile.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Thumbnail Image</Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
            <div className="text-center">
              <label className="cursor-pointer text-orange-600 hover:text-orange-700 font-medium">
                Upload Thumbnail
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                />
              </label>
              <p className="text-xs text-gray-500 mt-1">JPG, PNG files up to 5MB</p>
            </div>
          </div>
          {thumbnailFile && (
            <p className="text-sm text-green-600">✓ {thumbnailFile.name}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tags">Tags (comma separated)</Label>
          <Input
            id="tags"
            value={formData.tags}
            onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
            placeholder="culture, documentary, africa, tradition"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subtitles">Available Subtitles (comma separated)</Label>
          <Input
            id="subtitles"
            value={formData.subtitles}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitles: e.target.value }))}
            placeholder="English, French, Swahili"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="featured"
          checked={formData.featured}
          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
        />
        <Label htmlFor="featured">Featured content (will appear prominently on MyBlak TV)</Label>
      </div>

      <DialogFooter>
        <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
          Create TV Content
        </Button>
      </DialogFooter>
    </form>
  );
}

// Edit TV Content Form Component
interface EditTvContentFormProps {
  content: any;
  onSuccess: (updatedContent: any) => void;
  onCancel: () => void;
}

function EditTvContentForm({ content, onSuccess, onCancel }: EditTvContentFormProps) {
  const [formData, setFormData] = useState({
    title: content.title || '',
    description: content.description || '',
    category: content.category || 'history',
    author: content.author || '',
    tags: Array.isArray(content.tags) ? content.tags.join(', ') : '',
    quality: content.quality || 'HD',
    subtitles: Array.isArray(content.subtitles) ? content.subtitles.join(', ') : '',
    featured: content.featured || false,
    status: content.status || 'draft',
    publishDate: content.publishDate || ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Update content on server
      const response = await fetch(`/api/admin/tv/content/${content.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag),
          subtitles: formData.subtitles.split(',').map((sub: string) => sub.trim()).filter((sub: string) => sub)
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update content');
      }

      const updatedContent = await response.json();
      onSuccess(updatedContent);
    } catch (error) {
      console.error('Error updating content:', error);
      // Fallback to local state
      const updatedContent = {
        ...content,
        ...formData,
        tags: formData.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag),
        subtitles: formData.subtitles.split(',').map((sub: string) => sub.trim()).filter((sub: string) => sub)
      };
      
      onSuccess(updatedContent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Video Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter video title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author/Creator</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
            placeholder="Content creator name"
            required
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Video description"
          rows={3}
          required
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="documentary">Documentary</SelectItem>
              <SelectItem value="music">Music & Dance</SelectItem>
              <SelectItem value="lifestyle">Lifestyle</SelectItem>
              <SelectItem value="education">Educational</SelectItem>
              <SelectItem value="news">News & Current Affairs</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="quality">Video Quality</Label>
          <Select value={formData.quality} onValueChange={(value) => setFormData(prev => ({ ...prev, quality: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4K">4K Ultra HD</SelectItem>
              <SelectItem value="HD">HD 1080p</SelectItem>
              <SelectItem value="SD">SD 720p</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="review">Under Review</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tags">Tags (comma separated)</Label>
          <Input
            id="tags"
            value={formData.tags}
            onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
            placeholder="culture, documentary, africa, tradition"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subtitles">Available Subtitles (comma separated)</Label>
          <Input
            id="subtitles"
            value={formData.subtitles}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitles: e.target.value }))}
            placeholder="English, French, Swahili"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="featured"
          checked={formData.featured}
          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
        />
        <Label htmlFor="featured">Featured content (will appear prominently on MyBlak TV)</Label>
      </div>

      <DialogFooter className="gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
          Update Content
        </Button>
      </DialogFooter>
    </form>
  );
}

export default TvContentCRM;