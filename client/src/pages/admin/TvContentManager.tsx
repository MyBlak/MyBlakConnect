import { useState, useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  Search, Plus, Edit, Trash2, Eye, Upload, Play, Calendar, 
  Clock, Users, TrendingUp, Filter, MoreHorizontal, Star, 
  Settings, Download, AlertCircle, CheckCircle, XCircle,
  FileVideo, Image, Tag, Globe, Languages, Award, Shield,
  BarChart3, Activity, Zap, RefreshCw, Save, Send
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TvContent {
  id: string;
  title: string;
  description?: string;
  category: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration?: number;
  views: number;
  likes: number;
  rating: number;
  ratingCount: number;
  isPublished: boolean;
  isFeatured: boolean;
  isPremium: boolean;
  culturalOrigin?: string;
  language: string;
  educationalValue?: string;
  ageRating: string;
  releaseYear?: number;
  createdAt: string;
  updatedAt: string;
}

interface ContentFormData {
  title: string;
  description: string;
  category: string;
  culturalOrigin: string;
  language: string;
  educationalValue: string;
  ageRating: string;
  releaseYear: number;
  isFeatured: boolean;
  isPremium: boolean;
}

const CATEGORIES = [
  "History", "Folklore", "Documentaries", "Interviews", 
  "Culture & Rituals", "Music & Arts", "Educational", "Entertainment"
];

const CULTURAL_ORIGINS = [
  "Yoruba", "Igbo", "Hausa", "Akan", "Kikuyu", "Amhara", 
  "Zulu", "Xhosa", "Swahili", "Maasai", "Bantu", "Fulani", "Other"
];

const LANGUAGES = ["English", "Yoruba", "Igbo", "Hausa", "Swahili", "French", "Arabic", "Amharic"];
const AGE_RATINGS = ["G", "PG", "PG-13", "R", "TV-Y", "TV-G", "TV-PG", "TV-14"];

export default function TvContentManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<TvContent | null>(null);
  const [formData, setFormData] = useState<ContentFormData>({
    title: "",
    description: "",
    category: "",
    culturalOrigin: "",
    language: "English",
    educationalValue: "",
    ageRating: "PG",
    releaseYear: new Date().getFullYear(),
    isFeatured: false,
    isPremium: false,
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch TV content with enhanced error handling
  const { data: tvContent = [], isLoading, error, refetch } = useQuery({
    queryKey: ["/api/admin/tv/content"],
    queryFn: () => apiRequest("GET", "/api/admin/tv/content"),
    retry: 2,
    staleTime: 30000, // 30 seconds
  });

  // Create content mutation
  const createMutation = useMutation({
    mutationFn: (data: ContentFormData) => apiRequest("POST", "/api/admin/tv/content", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
      toast({
        title: "Content Created",
        description: "New TV content has been added successfully",
      });
      setIsCreateDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Creation Failed",
        description: error.message || "Failed to create content. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update content mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TvContent> }) =>
      apiRequest("PUT", `/api/admin/tv/content/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
      toast({
        title: "Content Updated",
        description: "TV content has been updated successfully",
      });
      setIsEditDialogOpen(false);
      setEditingContent(null);
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update content. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete content mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/admin/tv/content/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
      toast({
        title: "Content Deleted",
        description: "TV content has been removed successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Delete Failed",
        description: error.message || "Failed to delete content. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Publish/Unpublish mutation
  const publishMutation = useMutation({
    mutationFn: ({ id, isPublished }: { id: string; isPublished: boolean }) =>
      apiRequest("PUT", `/api/admin/tv/content/${id}`, { isPublished }),
    onSuccess: (_, { isPublished }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
      toast({
        title: isPublished ? "Content Published" : "Content Unpublished",
        description: isPublished 
          ? "Content is now live on MyBlak TV" 
          : "Content has been removed from public view",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Action Failed",
        description: error.message || "Failed to update content status",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      culturalOrigin: "",
      language: "English",
      educationalValue: "",
      ageRating: "PG",
      releaseYear: new Date().getFullYear(),
      isFeatured: false,
      isPremium: false,
    });
  };

  const handleEdit = (content: TvContent) => {
    setEditingContent(content);
    setFormData({
      title: content.title,
      description: content.description || "",
      category: content.category,
      culturalOrigin: content.culturalOrigin || "",
      language: content.language,
      educationalValue: content.educationalValue || "",
      ageRating: content.ageRating,
      releaseYear: content.releaseYear || new Date().getFullYear(),
      isFeatured: content.isFeatured,
      isPremium: content.isPremium,
    });
    setIsEditDialogOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      deleteMutation.mutate(id);
    }
  };

  const handlePublish = (id: string, isPublished: boolean) => {
    publishMutation.mutate({ id, isPublished });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.category) {
      toast({
        title: "Validation Error",
        description: "Title and category are required fields",
        variant: "destructive",
      });
      return;
    }

    if (editingContent) {
      updateMutation.mutate({ id: editingContent.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  // Filter content based on search and filters
  const filteredContent = tvContent.filter((content: TvContent) => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.culturalOrigin?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || 
      (selectedStatus === "published" && content.isPublished) ||
      (selectedStatus === "draft" && !content.isPublished) ||
      (selectedStatus === "featured" && content.isFeatured) ||
      (selectedStatus === "premium" && content.isPremium);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = {
    total: tvContent.length,
    published: tvContent.filter((c: TvContent) => c.isPublished).length,
    draft: tvContent.filter((c: TvContent) => !c.isPublished).length,
    featured: tvContent.filter((c: TvContent) => c.isFeatured).length,
    premium: tvContent.filter((c: TvContent) => c.isPremium).length,
    totalViews: tvContent.reduce((sum: number, c: TvContent) => sum + c.views, 0),
    totalLikes: tvContent.reduce((sum: number, c: TvContent) => sum + c.likes, 0),
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center max-w-md">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Connection Error</h3>
          <p className="text-gray-500 mb-6">Unable to load TV content. Please check your connection and try again.</p>
          <div className="space-x-3">
            <Button onClick={() => refetch()} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
            <Button onClick={() => window.location.reload()}>
              Reload Page
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                MyBlak TV Content Studio
              </h1>
              <p className="text-gray-600 mt-1">Create, manage, and publish African cultural content</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => refetch()}
                disabled={isLoading}
                className="border-orange-200 hover:bg-orange-50"
              >
                <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
                Refresh
              </Button>
              <Button 
                onClick={() => setIsCreateDialogOpen(true)} 
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Content
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Content</CardTitle>
              <FileVideo className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
              <p className="text-xs text-blue-600 mt-1">All videos</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Published</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">{stats.published}</div>
              <p className="text-xs text-green-600 mt-1">Live content</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">Drafts</CardTitle>
              <XCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{stats.draft}</div>
              <p className="text-xs text-orange-600 mt-1">Unpublished</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">Featured</CardTitle>
              <Star className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-900">{stats.featured}</div>
              <p className="text-xs text-yellow-600 mt-1">Highlighted</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Premium</CardTitle>
              <Shield className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">{stats.premium}</div>
              <p className="text-xs text-purple-600 mt-1">Exclusive</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-indigo-700">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-900">{stats.totalViews.toLocaleString()}</div>
              <p className="text-xs text-indigo-600 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-pink-700">Total Likes</CardTitle>
              <Activity className="h-4 w-4 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-pink-900">{stats.totalLikes.toLocaleString()}</div>
              <p className="text-xs text-pink-600 mt-1">Engagement</p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Filters & Search */}
        <Card className="bg-white/70 backdrop-blur-sm border border-orange-100">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search content by title, description, or cultural origin..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-orange-200 focus:border-orange-400 focus:ring-orange-200"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48 border-orange-200">
                    <Tag className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48 border-orange-200">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border border-orange-200 rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "rounded-r-none",
                      viewMode === "grid" && "bg-orange-600 hover:bg-orange-700"
                    )}
                  >
                    <BarChart3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "rounded-l-none border-l",
                      viewMode === "list" && "bg-orange-600 hover:bg-orange-700"
                    )}
                  >
                    <Activity className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Content Display */}
        <Card className="bg-white/70 backdrop-blur-sm border border-orange-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileVideo className="h-5 w-5 text-orange-600" />
              Content Library
              <Badge variant="outline" className="ml-auto">
                {filteredContent.length} of {stats.total}
              </Badge>
            </CardTitle>
            <CardDescription>
              Manage your African cultural video content collection
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-600 border-t-transparent mb-4"></div>
                <p className="text-gray-600">Loading content library...</p>
              </div>
            ) : filteredContent.length === 0 ? (
              <div className="text-center py-16">
                <FileVideo className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {searchQuery || selectedCategory !== "all" || selectedStatus !== "all"
                    ? "No matching content found"
                    : "No content yet"}
                </h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  {searchQuery || selectedCategory !== "all" || selectedStatus !== "all"
                    ? "Try adjusting your search terms or filters to find what you're looking for."
                    : "Start building your African cultural content library by creating your first video."}
                </p>
                {!searchQuery && selectedCategory === "all" && selectedStatus === "all" && (
                  <Button 
                    onClick={() => setIsCreateDialogOpen(true)} 
                    className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Content
                  </Button>
                )}
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredContent.map((content: TvContent) => (
                  <Card key={content.id} className="group hover:shadow-lg transition-all duration-200 border-orange-100 hover:border-orange-300">
                    <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg flex items-center justify-center relative overflow-hidden">
                      {content.thumbnailUrl ? (
                        <img 
                          src={content.thumbnailUrl} 
                          alt={content.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center text-gray-400">
                          <Play className="h-12 w-12 mb-2" />
                          <span className="text-sm">No Preview</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Button size="sm" variant="secondary" className="backdrop-blur-sm">
                          <Play className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight">{content.title}</h3>
                          {content.description && (
                            <p className="text-sm text-gray-500 line-clamp-2 mt-1">{content.description}</p>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">{content.category}</Badge>
                          <Badge variant={content.isPublished ? "default" : "secondary"} className="text-xs">
                            {content.isPublished ? "Published" : "Draft"}
                          </Badge>
                          {content.isFeatured && <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">Featured</Badge>}
                          {content.isPremium && <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800">Premium</Badge>}
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {content.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <Activity className="h-3 w-3" />
                              {content.likes}
                            </span>
                          </div>
                          <span>{new Date(content.createdAt).toLocaleDateString()}</span>
                        </div>

                        <Separator />

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(content)}
                              className="h-8 w-8 p-0 hover:bg-orange-50"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(content.id, content.title)}
                              disabled={deleteMutation.isPending}
                              className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <Button
                            variant={content.isPublished ? "secondary" : "default"}
                            size="sm"
                            onClick={() => handlePublish(content.id, !content.isPublished)}
                            disabled={publishMutation.isPending}
                            className={cn(
                              "text-xs",
                              !content.isPublished && "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                            )}
                          >
                            {content.isPublished ? (
                              <>
                                <XCircle className="h-3 w-3 mr-1" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Send className="h-3 w-3 mr-1" />
                                Publish
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredContent.map((content: TvContent) => (
                  <div
                    key={content.id}
                    className="flex items-center justify-between p-4 border border-orange-100 rounded-lg hover:bg-orange-50/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="h-16 w-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        {content.thumbnailUrl ? (
                          <img 
                            src={content.thumbnailUrl} 
                            alt={content.title}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <Play className="h-6 w-6 text-gray-400" />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{content.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-1">{content.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">{content.category}</Badge>
                          <Badge variant={content.isPublished ? "default" : "secondary"} className="text-xs">
                            {content.isPublished ? "Published" : "Draft"}
                          </Badge>
                          {content.isFeatured && <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">Featured</Badge>}
                          {content.isPremium && <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800">Premium</Badge>}
                        </div>
                      </div>

                      <div className="text-right text-sm text-gray-500 mr-4 flex-shrink-0">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {content.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Activity className="h-3 w-3" />
                            {content.likes}
                          </span>
                        </div>
                        <div className="text-xs mt-1">{new Date(content.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(content)}
                        className="border-orange-200 hover:bg-orange-50"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={content.isPublished ? "secondary" : "default"}
                        size="sm"
                        onClick={() => handlePublish(content.id, !content.isPublished)}
                        disabled={publishMutation.isPending}
                        className={cn(
                          !content.isPublished && "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        )}
                      >
                        {content.isPublished ? "Unpublish" : "Publish"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(content.id, content.title)}
                        disabled={deleteMutation.isPending}
                        className="border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enhanced Create/Edit Dialog */}
        <Dialog open={isCreateDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setIsEditDialogOpen(false);
            setEditingContent(null);
            resetForm();
          }
        }}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-orange-50">
            <DialogHeader className="border-b border-orange-100 pb-4">
              <DialogTitle className="text-xl font-bold text-gray-900">
                {editingContent ? "Edit Content" : "Create New Content"}
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                {editingContent ? "Update the content details and settings" : "Add new African cultural content to MyBlak TV"}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-orange-100">
                  <TabsTrigger value="basic" className="data-[state=active]:bg-white data-[state=active]:text-orange-600">
                    Basic Info
                  </TabsTrigger>
                  <TabsTrigger value="cultural" className="data-[state=active]:bg-white data-[state=active]:text-orange-600">
                    Cultural Details
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="data-[state=active]:bg-white data-[state=active]:text-orange-600">
                    Settings
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-sm font-medium text-gray-700">
                        Title *
                      </Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Enter content title..."
                        required
                        className="border-orange-200 focus:border-orange-400 focus:ring-orange-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-sm font-medium text-gray-700">
                        Category *
                      </Label>
                      <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                        <SelectTrigger className="border-orange-200 focus:border-orange-400">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium text-gray-700">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe the content, its significance, and cultural context..."
                      rows={4}
                      className="border-orange-200 focus:border-orange-400 focus:ring-orange-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="educationalValue" className="text-sm font-medium text-gray-700">
                      Educational Value
                    </Label>
                    <Textarea
                      id="educationalValue"
                      value={formData.educationalValue}
                      onChange={(e) => setFormData({ ...formData, educationalValue: e.target.value })}
                      placeholder="Explain what viewers will learn from this content..."
                      rows={3}
                      className="border-orange-200 focus:border-orange-400 focus:ring-orange-200"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="cultural" className="space-y-4 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="culturalOrigin" className="text-sm font-medium text-gray-700">
                        Cultural Origin
                      </Label>
                      <Select value={formData.culturalOrigin} onValueChange={(value) => setFormData({ ...formData, culturalOrigin: value })}>
                        <SelectTrigger className="border-orange-200 focus:border-orange-400">
                          <Globe className="h-4 w-4 mr-2" />
                          <SelectValue placeholder="Select cultural origin" />
                        </SelectTrigger>
                        <SelectContent>
                          {CULTURAL_ORIGINS.map((origin) => (
                            <SelectItem key={origin} value={origin}>
                              {origin}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language" className="text-sm font-medium text-gray-700">
                        Language
                      </Label>
                      <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
                        <SelectTrigger className="border-orange-200 focus:border-orange-400">
                          <Languages className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LANGUAGES.map((language) => (
                            <SelectItem key={language} value={language}>
                              {language}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ageRating" className="text-sm font-medium text-gray-700">
                        Age Rating
                      </Label>
                      <Select value={formData.ageRating} onValueChange={(value) => setFormData({ ...formData, ageRating: value })}>
                        <SelectTrigger className="border-orange-200 focus:border-orange-400">
                          <Shield className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {AGE_RATINGS.map((rating) => (
                            <SelectItem key={rating} value={rating}>
                              {rating}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="releaseYear" className="text-sm font-medium text-gray-700">
                        Release Year
                      </Label>
                      <Input
                        id="releaseYear"
                        type="number"
                        value={formData.releaseYear}
                        onChange={(e) => setFormData({ ...formData, releaseYear: parseInt(e.target.value) || new Date().getFullYear() })}
                        min="1900"
                        max={new Date().getFullYear() + 5}
                        className="border-orange-200 focus:border-orange-400 focus:ring-orange-200"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-yellow-800 flex items-center gap-2">
                            <Star className="h-4 w-4" />
                            Featured Content
                          </h4>
                          <p className="text-sm text-yellow-700 mt-1">
                            Display prominently on the homepage
                          </p>
                        </div>
                        <Switch
                          id="isFeatured"
                          checked={formData.isFeatured}
                          onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                        />
                      </div>
                    </Card>

                    <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-purple-800 flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Premium Content
                          </h4>
                          <p className="text-sm text-purple-700 mt-1">
                            Requires subscription to access
                          </p>
                        </div>
                        <Switch
                          id="isPremium"
                          checked={formData.isPremium}
                          onCheckedChange={(checked) => setFormData({ ...formData, isPremium: checked })}
                        />
                      </div>
                    </Card>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Publishing Guidelines</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Ensure content respects cultural authenticity and sensitivity</li>
                      <li>• Verify all historical and cultural information for accuracy</li>
                      <li>• Include proper attribution for cultural practices and origins</li>
                      <li>• Content will be reviewed before going live</li>
                    </ul>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end space-x-3 pt-6 border-t border-orange-100">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreateDialogOpen(false);
                    setIsEditDialogOpen(false);
                    setEditingContent(null);
                    resetForm();
                  }}
                  className="border-orange-200 hover:bg-orange-50"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg"
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      {editingContent ? "Updating..." : "Creating..."}
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      {editingContent ? "Update Content" : "Create Content"}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}