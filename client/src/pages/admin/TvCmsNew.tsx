import { useState, useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Search, Plus, Edit, Trash2, Eye, Upload, Play, Calendar, 
  Clock, Users, TrendingUp, Filter, MoreHorizontal, Star, 
  Settings, Download, AlertCircle, CheckCircle, XCircle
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
  "Zulu", "Xhosa", "Swahili", "Maasai", "Other"
];

const LANGUAGES = ["English", "Yoruba", "Igbo", "Hausa", "Swahili", "French", "Arabic"];
const AGE_RATINGS = ["G", "PG", "PG-13", "R", "TV-Y", "TV-G", "TV-PG"];

export default function TvCmsNew() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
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

  // Fetch TV content
  const { data: tvContent = [], isLoading, error } = useQuery({
    queryKey: ["/api/admin/tv/content"],
    queryFn: () => apiRequest("GET", "/api/admin/tv/content"),
  });

  // Create content mutation
  const createMutation = useMutation({
    mutationFn: (data: ContentFormData) => apiRequest("POST", "/api/admin/tv/content", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tv/content"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tv/content"] });
      toast({
        title: "Content created",
        description: "TV content has been created successfully",
      });
      setIsCreateDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description: error.message || "Failed to create content",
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
        title: "Content updated",
        description: "TV content has been updated successfully",
      });
      setIsEditDialogOpen(false);
      setEditingContent(null);
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.message || "Failed to update content",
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
        title: "Content deleted",
        description: "TV content has been deleted successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Delete failed",
        description: error.message || "Failed to delete content",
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
        title: isPublished ? "Content published" : "Content unpublished",
        description: isPublished 
          ? "Content is now live on MyBlak TV" 
          : "Content has been removed from MyBlak TV",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Publish failed",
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

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this content?")) {
      deleteMutation.mutate(id);
    }
  };

  const handlePublish = (id: string, isPublished: boolean) => {
    publishMutation.mutate({ id, isPublished });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingContent) {
      updateMutation.mutate({ id: editingContent.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  // Filter content based on search and filters
  const filteredContent = tvContent.filter((content: TvContent) => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || 
      (selectedStatus === "published" && content.isPublished) ||
      (selectedStatus === "draft" && !content.isPublished);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = {
    total: tvContent.length,
    published: tvContent.filter((c: TvContent) => c.isPublished).length,
    draft: tvContent.filter((c: TvContent) => !c.isPublished).length,
    featured: tvContent.filter((c: TvContent) => c.isFeatured).length,
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load content</h3>
          <p className="text-gray-500 mb-4">Please check your authentication and try again.</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">MyBlak TV Content Management</h1>
          <p className="text-gray-500">Manage video content for the MyBlak TV platform</p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-orange-600 hover:bg-orange-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Content
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Content</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.published}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drafts</CardTitle>
            <XCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.draft}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Featured</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.featured}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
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
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Status" />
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
        <CardHeader>
          <CardTitle>Content Library</CardTitle>
          <CardDescription>
            {filteredContent.length} of {stats.total} content items
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              <span className="ml-2">Loading content...</span>
            </div>
          ) : filteredContent.length === 0 ? (
            <div className="text-center py-12">
              <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No content found</h3>
              <p className="text-gray-500 mb-4">
                {searchQuery || selectedCategory !== "all" || selectedStatus !== "all"
                  ? "Try adjusting your filters"
                  : "Get started by adding your first content"}
              </p>
              {!searchQuery && selectedCategory === "all" && selectedStatus === "all" && (
                <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-orange-600 hover:bg-orange-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Content
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredContent.map((content: TvContent) => (
                <div
                  key={content.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Play className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{content.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{content.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge variant="outline">{content.category}</Badge>
                        <Badge variant={content.isPublished ? "default" : "secondary"}>
                          {content.isPublished ? "Published" : "Draft"}
                        </Badge>
                        {content.isFeatured && <Badge variant="secondary">Featured</Badge>}
                        {content.isPremium && <Badge variant="secondary">Premium</Badge>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-500 mr-4">
                      <div>{content.views} views</div>
                      <div>{content.likes} likes</div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(content)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={content.isPublished ? "secondary" : "default"}
                      size="sm"
                      onClick={() => handlePublish(content.id, !content.isPublished)}
                      disabled={publishMutation.isPending}
                    >
                      {content.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(content.id)}
                      disabled={deleteMutation.isPending}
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

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsCreateDialogOpen(false);
          setIsEditDialogOpen(false);
          setEditingContent(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingContent ? "Edit Content" : "Create New Content"}
            </DialogTitle>
            <DialogDescription>
              {editingContent ? "Update the content details" : "Add new content to MyBlak TV"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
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
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="culturalOrigin">Cultural Origin</Label>
                <Select value={formData.culturalOrigin} onValueChange={(value) => setFormData({ ...formData, culturalOrigin: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select origin" />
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
                <Label htmlFor="language">Language</Label>
                <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
                  <SelectTrigger>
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
                <Label htmlFor="ageRating">Age Rating</Label>
                <Select value={formData.ageRating} onValueChange={(value) => setFormData({ ...formData, ageRating: value })}>
                  <SelectTrigger>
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
                <Label htmlFor="releaseYear">Release Year</Label>
                <Input
                  id="releaseYear"
                  type="number"
                  value={formData.releaseYear}
                  onChange={(e) => setFormData({ ...formData, releaseYear: parseInt(e.target.value) || new Date().getFullYear() })}
                  min="1900"
                  max={new Date().getFullYear() + 5}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="educationalValue">Educational Value</Label>
              <Textarea
                id="educationalValue"
                value={formData.educationalValue}
                onChange={(e) => setFormData({ ...formData, educationalValue: e.target.value })}
                rows={2}
              />
            </div>

            <div className="flex items-center space-x-6">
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
                <Label htmlFor="isPremium">Premium</Label>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreateDialogOpen(false);
                  setIsEditDialogOpen(false);
                  setEditingContent(null);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-orange-600 hover:bg-orange-700"
              >
                {createMutation.isPending || updateMutation.isPending ? "Saving..." : editingContent ? "Update" : "Create"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}