import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, 
  Search, 
  Filter, 
  Play, 
  Edit, 
  Trash2, 
  Upload, 
  Eye, 
  EyeOff, 
  Star,
  Clock,
  Users,
  TrendingUp,
  Video,
  FileVideo,
  Calendar,
  Settings,
  BarChart3,
  Save,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
// import { MediaUpload } from "@/components/MediaUpload";

interface TvContentItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: number;
  category: string;
  subcategory: string;
  culturalOrigin: string;
  language: string;
  isPublished: boolean;
  isFeatured: boolean;
  isPremium: boolean;
  tags: string[];
  cast: string[];
  crew: Record<string, string>;
  culturalContext: string;
  educationalValue: string;
  ageRating: string;
  views: number;
  likes: number;
  rating: number;
  ratingCount: number;
  releaseYear: number;
  createdAt: string;
  updatedAt: string;
}

export default function TvCms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [editingContent, setEditingContent] = useState<TvContentItem | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch TV content
  const { data: tvContent = [], isLoading } = useQuery({
    queryKey: ["/api/admin/tv/content"],
    enabled: true,
  });

  // Fetch analytics
  const { data: analytics } = useQuery({
    queryKey: ["/api/admin/tv/analytics"],
    enabled: true,
  });

  // Create content mutation
  const createContentMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/tv/content", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      toast({
        title: "Success",
        description: "TV content created successfully.",
      });
      setShowUploadForm(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create content.",
        variant: "destructive",
      });
    },
  });

  // Update content mutation
  const updateContentMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PUT", `/api/admin/tv/content/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      toast({
        title: "Success",
        description: "TV content updated successfully.",
      });
      setEditingContent(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update content.",
        variant: "destructive",
      });
    },
  });

  // Delete content mutation
  const deleteContentMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/tv/content/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      toast({
        title: "Success",
        description: "TV content deleted successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete content.",
        variant: "destructive",
      });
    },
  });

  const categories = [
    "Documentary",
    "Series",
    "Film",
    "Educational",
    "Cultural",
    "Historical",
    "Music & Arts",
    "Language Learning"
  ];

  const culturalOrigins = [
    "Yoruba", "Igbo", "Hausa", "Swahili", "Amharic", "Zulu", "Xhosa", 
    "Akan", "Mandinka", "Wolof", "Oromo", "Tigrinya", "Shona", "Kikuyu"
  ];

  const ageRatings = ["G", "PG", "PG-13", "R", "NC-17"];

  const filteredContent = Array.isArray(tvContent) ? tvContent.filter((item: TvContentItem) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || 
                         (selectedStatus === "published" && item.isPublished) ||
                         (selectedStatus === "draft" && !item.isPublished);
    
    return matchesSearch && matchesCategory && matchesStatus;
  }) : [];

  const ContentForm = ({ content, onSubmit, onCancel }: { 
    content?: TvContentItem | null; 
    onSubmit: (data: any) => void; 
    onCancel: () => void; 
  }) => {
    const [formData, setFormData] = useState({
      title: content?.title || "",
      description: content?.description || "",
      thumbnailUrl: content?.thumbnailUrl || "",
      videoUrl: content?.videoUrl || "",
      duration: content?.duration || 0,
      category: content?.category || "Documentary",
      subcategory: content?.subcategory || "",
      culturalOrigin: content?.culturalOrigin || "",
      language: content?.language || "English",
      isPublished: content?.isPublished || false,
      isFeatured: content?.isFeatured || false,
      isPremium: content?.isPremium || false,
      tags: content?.tags?.join(", ") || "",
      cast: content?.cast?.join(", ") || "",
      culturalContext: content?.culturalContext || "",
      educationalValue: content?.educationalValue || "",
      ageRating: content?.ageRating || "PG",
      releaseYear: content?.releaseYear || new Date().getFullYear(),
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      const submitData = {
        ...formData,
        slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        tags: formData.tags.split(",").map(tag => tag.trim()).filter(Boolean),
        cast: formData.cast.split(",").map(member => member.trim()).filter(Boolean),
        duration: parseInt(formData.duration.toString()) || 0,
        releaseYear: parseInt(formData.releaseYear.toString()) || new Date().getFullYear(),
      };

      onSubmit(submitData);
    };

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      >
        <div className="bg-white dark:bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {content ? "Edit TV Content" : "Add New TV Content"}
              </h2>
              <Button variant="ghost" size="sm" onClick={onCancel}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="subcategory">Subcategory</Label>
                  <Input
                    id="subcategory"
                    value={formData.subcategory}
                    onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="culturalOrigin">Cultural Origin</Label>
                  <Select value={formData.culturalOrigin} onValueChange={(value) => setFormData({ ...formData, culturalOrigin: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select cultural origin" />
                    </SelectTrigger>
                    <SelectContent>
                      {culturalOrigins.map((origin) => (
                        <SelectItem key={origin} value={origin}>
                          {origin}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="language">Language</Label>
                  <Input
                    id="language"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="duration">Duration (seconds)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div>
                  <Label htmlFor="releaseYear">Release Year</Label>
                  <Input
                    id="releaseYear"
                    type="number"
                    value={formData.releaseYear}
                    onChange={(e) => setFormData({ ...formData, releaseYear: parseInt(e.target.value) || new Date().getFullYear() })}
                  />
                </div>

                <div>
                  <Label htmlFor="ageRating">Age Rating</Label>
                  <Select value={formData.ageRating} onValueChange={(value) => setFormData({ ...formData, ageRating: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ageRatings.map((rating) => (
                        <SelectItem key={rating} value={rating}>
                          {rating}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                  <Input
                    id="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="videoUrl">Video URL</Label>
                  <Input
                    id="videoUrl"
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="African, Documentary, Culture"
                  />
                </div>

                <div>
                  <Label htmlFor="cast">Cast (comma-separated)</Label>
                  <Input
                    id="cast"
                    value={formData.cast}
                    onChange={(e) => setFormData({ ...formData, cast: e.target.value })}
                    placeholder="Actor 1, Actor 2, Narrator"
                  />
                </div>

                <div>
                  <Label htmlFor="culturalContext">Cultural Context</Label>
                  <Textarea
                    id="culturalContext"
                    rows={3}
                    value={formData.culturalContext}
                    onChange={(e) => setFormData({ ...formData, culturalContext: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="educationalValue">Educational Value</Label>
                  <Textarea
                    id="educationalValue"
                    rows={3}
                    value={formData.educationalValue}
                    onChange={(e) => setFormData({ ...formData, educationalValue: e.target.value })}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isPublished"
                      checked={formData.isPublished}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPublished: checked })}
                    />
                    <Label htmlFor="isPublished">Published</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                    />
                    <Label htmlFor="isFeatured">Featured</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isPremium"
                      checked={formData.isPremium}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPremium: checked })}
                    />
                    <Label htmlFor="isPremium">Premium Content</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" disabled={createContentMutation.isPending || updateContentMutation.isPending}>
                <Save className="w-4 h-4 mr-2" />
                {content ? "Update Content" : "Create Content"}
              </Button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">MyBlak TV CMS</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage TV content, videos, and streaming media
          </p>
        </div>
        <Button onClick={() => setShowUploadForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Content
        </Button>
      </div>

      {/* Analytics Overview */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Videos</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.totalVideos || 0}</p>
                </div>
                <Video className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.totalViews || 0}</p>
                </div>
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Published</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.publishedCount || 0}</p>
                </div>
                <FileVideo className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.avgRating || "0.0"}</p>
                </div>
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList>
          <TabsTrigger value="content">Content Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search content..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Content List */}
          <Card>
            <CardContent className="p-6">
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="w-32 h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredContent.length === 0 ? (
                <div className="text-center py-12">
                  <FileVideo className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No content found</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {searchQuery || selectedCategory !== "all" || selectedStatus !== "all"
                      ? "Try adjusting your filters"
                      : "Get started by adding your first video content"
                    }
                  </p>
                  <Button onClick={() => setShowUploadForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Content
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredContent.map((content: TvContentItem) => (
                    <div key={content.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="w-32 h-20 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
                        {content.thumbnailUrl ? (
                          <img 
                            src={content.thumbnailUrl} 
                            alt={content.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Video className="w-8 h-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">{content.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {content.description?.substring(0, 100)}
                              {content.description && content.description.length > 100 && "..."}
                            </p>
                            <div className="flex items-center gap-4 mt-2">
                              <Badge variant={content.isPublished ? "default" : "secondary"}>
                                {content.isPublished ? "Published" : "Draft"}
                              </Badge>
                              <Badge variant="outline">{content.category}</Badge>
                              {content.isFeatured && <Badge variant="destructive">Featured</Badge>}
                              {content.isPremium && <Badge className="bg-amber-500">Premium</Badge>}
                              <span className="text-xs text-gray-500">
                                <Clock className="w-3 h-3 inline mr-1" />
                                {Math.floor(content.duration / 60)}:{(content.duration % 60).toString().padStart(2, '0')}
                              </span>
                              <span className="text-xs text-gray-500">
                                <Eye className="w-3 h-3 inline mr-1" />
                                {content.views} views
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingContent(content)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this content?")) {
                                  deleteContentMutation.mutate(content.id);
                                }
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>TV Content Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Analytics Dashboard</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Detailed analytics and insights coming soon
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>TV Platform Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Platform Settings</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Configure TV platform settings and preferences
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Content Form Modal */}
      {(showUploadForm || editingContent) && (
        <ContentForm
          content={editingContent}
          onSubmit={(data) => {
            if (editingContent) {
              updateContentMutation.mutate({ id: editingContent.id, data });
            } else {
              createContentMutation.mutate(data);
            }
          }}
          onCancel={() => {
            setShowUploadForm(false);
            setEditingContent(null);
          }}
        />
      )}
    </div>
  );
}