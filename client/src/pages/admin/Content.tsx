import { useState } from "react";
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
  FileText, 
  Image, 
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
  MapPin
} from "lucide-react";

function AdminContent() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState(null);
  const { toast } = useToast();

  // Mock content data - replace with real API calls
  const [contents, setContents] = useState([
    {
      id: "1",
      title: "Discovering Ancient Timbuktu Libraries",
      type: "story",
      platform: "research",
      status: "published",
      author: "Dr. Amara Diallo",
      createdAt: "2024-12-15",
      views: 2540,
      likes: 89,
      description: "Exploring the ancient manuscripts and libraries of Timbuktu that preserved African knowledge for centuries.",
      featured: true,
      location: "Timbuktu, Mali"
    },
    {
      id: "2", 
      title: "Learning Yoruba: Your First Words",
      type: "story",
      platform: "language",
      status: "published",
      author: "Kemi Adebayo",
      createdAt: "2024-12-14",
      views: 1890,
      likes: 67,
      description: "Begin your journey into Yoruba language with essential greetings and everyday expressions.",
      featured: false,
      location: "Nigeria"
    },
    {
      id: "3",
      title: "Ethiopian Coffee Ceremony Documentary",
      type: "story", 
      platform: "tv",
      status: "published",
      author: "Haben Tesfaye",
      createdAt: "2024-12-13",
      views: 3420,
      likes: 156,
      description: "Traditional Ethiopian coffee ceremony showcasing cultural heritage and community bonding.",
      featured: true,
      location: "Addis Ababa, Ethiopia"
    },
    {
      id: "4",
      title: "MyBlak Marketplace - Connect with African Heritage",
      type: "platform",
      platform: "marketplace",
      status: "published",
      author: "System",
      createdAt: "2024-12-10",
      views: 5670,
      likes: 234,
      description: "Discover authentic African crafts, art, and cultural products from verified artisans across the continent.",
      featured: true,
      location: "Global"
    }
  ]);

  const [testimonials, setTestimonials] = useState([
    {
      id: "1",
      name: "Fatima Al-Rashid",
      role: "Cultural Researcher",
      location: "Morocco",
      avatar: "/api/placeholder/40/40",
      content: "MyBlak has revolutionized how I connect with my African heritage. The research platform is incredible!",
      rating: 5,
      platform: "research",
      featured: true,
      createdAt: "2024-12-12"
    },
    {
      id: "2", 
      name: "Kwame Asante",
      role: "Language Enthusiast",
      location: "Ghana",
      avatar: "/api/placeholder/40/40", 
      content: "Learning my ancestral language through MyBlak's interactive platform has been life-changing.",
      rating: 5,
      platform: "language",
      featured: true,
      createdAt: "2024-12-11"
    },
    {
      id: "3",
      name: "Zuri Mwangi", 
      role: "Entrepreneur",
      location: "Kenya",
      avatar: "/api/placeholder/40/40",
      content: "The marketplace connected me with authentic African artisans. Quality and service are exceptional!",
      rating: 5,
      platform: "marketplace", 
      featured: true,
      createdAt: "2024-12-10"
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
          <p className="text-muted-foreground">
            Manage content across all MyBlak platforms
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
          <TabsTrigger value="review">Review</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Overview</CardTitle>
              <CardDescription>
                Overview of all content across platforms
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Content Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-orange-600">Total Content</p>
                      <p className="text-2xl font-bold text-orange-900">{contents.length}</p>
                    </div>
                    <FileText className="h-8 w-8 text-orange-500" />
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-600">Published</p>
                      <p className="text-2xl font-bold text-green-900">{contents.filter(c => c.status === 'published').length}</p>
                    </div>
                    <Eye className="h-8 w-8 text-green-500" />
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">Total Views</p>
                      <p className="text-2xl font-bold text-blue-900">{contents.reduce((sum, c) => sum + (c.views || 0), 0).toLocaleString()}</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-500" />
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-600">Featured</p>
                      <p className="text-2xl font-bold text-purple-900">{contents.filter(c => c.featured).length}</p>
                    </div>
                    <Star className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
              </div>

              {/* Content Management Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search content..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="tv">MyBlak TV</SelectItem>
                    <SelectItem value="marketplace">Marketplace</SelectItem>
                    <SelectItem value="research">Research Portal</SelectItem>
                    <SelectItem value="language">Language Hub</SelectItem>
                    <SelectItem value="correspondents">Correspondents</SelectItem>
                    <SelectItem value="identity">True Identity</SelectItem>
                  </SelectContent>
                </Select>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Create Content
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Create New Content</DialogTitle>
                      <DialogDescription>
                        Add new content to be displayed on the frontend
                      </DialogDescription>
                    </DialogHeader>
                    <CreateContentForm 
                      onSuccess={(newContent) => {
                        if (newContent) {
                          setContents(prev => [...prev, newContent]);
                        }
                        setIsCreateDialogOpen(false);
                        toast({
                          title: "Success",
                          description: "Content created successfully"
                        });
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Content List */}
              <div className="space-y-4">
                {contents
                  .filter(content => 
                    (selectedPlatform === "all" || content.platform === selectedPlatform) &&
                    (searchTerm === "" || content.title.toLowerCase().includes(searchTerm.toLowerCase()))
                  )
                  .map(content => (
                    <ContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Content has been removed successfully"
                        });
                      }}
                      onPublish={(updatedContent) => {
                        setContents(prev => prev.map(c => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content published",
                          description: "Content is now live and visible to users"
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
              <CardDescription>Live content visible to users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contents
                  .filter(content => content.status === 'published')
                  .map(content => (
                    <ContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Published content has been removed"
                        });
                      }}
                      onPublish={(updatedContent) => {
                        setContents(prev => prev.map(c => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content updated",
                          description: "Published content has been updated"
                        });
                      }}
                    />
                  ))}
                {contents.filter(content => content.status === 'published').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No published content found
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
                {contents
                  .filter(content => content.status === 'draft')
                  .map(content => (
                    <ContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Draft deleted",
                          description: "Draft content has been removed"
                        });
                      }}
                      onPublish={(updatedContent) => {
                        setContents(prev => prev.map(c => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content published",
                          description: "Draft content is now live and visible to users"
                        });
                      }}
                    />
                  ))}
                {contents.filter(content => content.status === 'draft').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No draft content found
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="review" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Review</CardTitle>
              <CardDescription>Content awaiting approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contents
                  .filter(content => content.status === 'review')
                  .map(content => (
                    <ContentItem 
                      key={content.id} 
                      content={content}
                      onEdit={(content) => {
                        setEditingContent(content);
                        setIsEditDialogOpen(true);
                      }}
                      onDelete={(id: string) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Content under review has been removed"
                        });
                      }}
                      onPublish={(updatedContent) => {
                        setContents(prev => prev.map(c => c.id === updatedContent.id ? updatedContent : c));
                        toast({
                          title: "Content published",
                          description: "Review content is now live and visible to users"
                        });
                      }}
                    />
                  ))}
                {contents.filter(content => content.status === 'review').length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No content pending review
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Media Library</CardTitle>
              <CardDescription>Manage uploaded media files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 transition-colors cursor-pointer">
                    <Image className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Upload Images</p>
                  </div>
                  <div className="text-center p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 transition-colors cursor-pointer">
                    <Video className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Upload Videos</p>
                  </div>
                  <div className="text-center p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 transition-colors cursor-pointer">
                    <FileText className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Upload Documents</p>
                  </div>
                  <div className="text-center p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 transition-colors cursor-pointer">
                    <PlusCircle className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Other Files</p>
                  </div>
                </div>
                
                {/* Testimonials Management */}
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">User Testimonials</h3>
                    <Button variant="outline" size="sm">
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Add Testimonial
                    </Button>
                  </div>
                  <div className="grid gap-4">
                    {testimonials.map(testimonial => (
                      <TestimonialItem 
                        key={testimonial.id} 
                        testimonial={testimonial}
                        onEdit={(id: string) => console.log('Edit testimonial', id)}
                        onDelete={(id: string) => {
                          setTestimonials(prev => prev.filter(t => t.id !== id));
                          toast({
                            title: "Testimonial deleted",
                            description: "Testimonial has been removed"
                          });
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Content Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Content</DialogTitle>
            <DialogDescription>
              Update content details and publish to frontend
            </DialogDescription>
          </DialogHeader>
          {editingContent && (
            <EditContentForm 
              content={editingContent}
              onSuccess={(updatedContent: any) => {
                setContents(prev => prev.map(c => c.id === updatedContent.id ? updatedContent : c));
                setIsEditDialogOpen(false);
                setEditingContent(null);
                toast({
                  title: "Content updated",
                  description: `Content has been ${updatedContent.status === 'published' ? 'published' : 'saved'} successfully`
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

// Content Item Component
interface ContentItemProps {
  content: any;
  onEdit: (content: any) => void;
  onDelete: (id: string) => void;
  onPublish?: (content: any) => void;
}

function ContentItem({ content, onEdit, onDelete, onPublish }: ContentItemProps) {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch(platform) {
      case 'tv': return 'bg-purple-100 text-purple-800';
      case 'marketplace': return 'bg-orange-100 text-orange-800';
      case 'research': return 'bg-blue-100 text-blue-800';
      case 'language': return 'bg-green-100 text-green-800';
      case 'correspondents': return 'bg-red-100 text-red-800';
      case 'identity': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-lg">{content.title}</h3>
            {content.featured && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
          </div>
          <p className="text-gray-600 text-sm mb-3">{content.description}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>{content.createdAt}</span>
            <span>•</span>
            <Users className="h-4 w-4" />
            <span>{content.author}</span>
            {content.location && (
              <>
                <span>•</span>
                <MapPin className="h-4 w-4" />
                <span>{content.location}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(content)}>
            <Edit className="h-4 w-4" />
          </Button>
          {content.status !== 'published' && (
            <Button 
              variant="outline" 
              size="sm" 
              className="text-green-600 hover:text-green-700 border-green-200"
              onClick={() => {
                // Quick publish functionality
                const updatedContent = { ...content, status: 'published' };
                if (onPublish) {
                  onPublish(updatedContent);
                }
              }}
            >
              <Eye className="h-4 w-4 mr-1" />
              Publish
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => onDelete(content.id)} className="text-red-600 hover:text-red-700">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge className={getStatusColor(content.status)}>{content.status}</Badge>
          <Badge variant="outline" className={getPlatformColor(content.platform)}>{content.platform}</Badge>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{content.views?.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span>{content.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Testimonial Item Component
interface TestimonialItemProps {
  testimonial: any;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function TestimonialItem({ testimonial, onEdit, onDelete }: TestimonialItemProps) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold">{testimonial.name}</h4>
              <p className="text-sm text-gray-600">{testimonial.role} • {testimonial.location}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <Button variant="ghost" size="sm" onClick={() => onEdit(testimonial.id)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(testimonial.id)} className="text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-gray-700 mb-2">{testimonial.content}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Badge variant="outline" className="bg-blue-50 text-blue-700">{testimonial.platform}</Badge>
            {testimonial.featured && <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>}
            <span>•</span>
            <span>{testimonial.createdAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Create Content Form Component
interface CreateContentFormProps {
  onSuccess: (content?: any) => void;
}

function CreateContentForm({ onSuccess }: CreateContentFormProps) {
  const [contentType, setContentType] = useState<'media' | 'article'>('media');
  const [mediaType, setMediaType] = useState<'video' | 'image' | 'slideshow'>('video');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [articleContent, setArticleContent] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'story',
    platform: 'research',
    status: 'draft',
    author: '',
    location: '',
    featured: false
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newContent = {
      id: Date.now().toString(),
      ...formData,
      contentType,
      mediaType: contentType === 'media' ? mediaType : undefined,
      files: uploadedFiles.map(f => f.name),
      articleContent: contentType === 'article' ? articleContent : undefined,
      createdAt: new Date().toLocaleDateString(),
      views: 0,
      likes: 0
    };
    
    // Add to parent component's content list
    if (typeof onSuccess === 'function') {
      onSuccess(newContent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Content Type Selection */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold">Content Type</Label>
        <div className="grid grid-cols-2 gap-4">
          <div 
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              contentType === 'media' 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setContentType('media')}
          >
            <div className="flex items-center gap-3">
              <Video className="h-6 w-6 text-orange-500" />
              <div>
                <h3 className="font-semibold">Media Content</h3>
                <p className="text-sm text-gray-600">Videos, images, or slideshows</p>
              </div>
            </div>
          </div>
          <div 
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              contentType === 'article' 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setContentType('article')}
          >
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-orange-500" />
              <div>
                <h3 className="font-semibold">Article Content</h3>
                <p className="text-sm text-gray-600">Rich text with embedded media</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Information */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Content title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
            placeholder="Author name"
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
          placeholder="Content description"
          rows={3}
          required
        />
      </div>

      {/* Media Type Selection (only for media content) */}
      {contentType === 'media' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">Media Type</Label>
          <div className="grid grid-cols-3 gap-3">
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'video' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('video')}
            >
              <div className="text-center">
                <Video className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Video</p>
                <p className="text-xs text-gray-600">Single video file</p>
              </div>
            </div>
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'image' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('image')}
            >
              <div className="text-center">
                <Image className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Image</p>
                <p className="text-xs text-gray-600">Single image</p>
              </div>
            </div>
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'slideshow' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('slideshow')}
            >
              <div className="text-center">
                <Image className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Slideshow</p>
                <p className="text-xs text-gray-600">Multiple images</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* File Upload Section */}
      {contentType === 'media' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">
            Upload {mediaType === 'video' ? 'Video' : mediaType === 'slideshow' ? 'Images' : 'Image'}
          </Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <PlusCircle className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <div className="mb-4">
                <label className="cursor-pointer text-orange-600 hover:text-orange-700 font-medium">
                  Choose files to upload
                  <input
                    type="file"
                    className="hidden"
                    multiple={mediaType === 'slideshow'}
                    accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                    onChange={handleFileUpload}
                  />
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  {mediaType === 'video' 
                    ? 'MP4, WebM, AVI files up to 100MB' 
                    : 'PNG, JPG, GIF files up to 10MB each'
                  }
                </p>
              </div>
            </div>
          </div>
          
          {/* Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="space-y-2">
              <Label>Uploaded Files</Label>
              <div className="grid grid-cols-2 gap-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                    <span className="text-sm truncate">{file.name}</span>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Media Testing Section */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <Label className="text-base font-semibold mb-2 block">Preview & Testing</Label>
            <div className="space-y-2">
              <Button type="button" variant="outline" size="sm" className="mr-2">
                <Eye className="h-4 w-4 mr-2" />
                Preview Media
              </Button>
              <Button type="button" variant="outline" size="sm">
                Test Playback
              </Button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Test your media files before publishing to ensure proper formatting and playback.
            </p>
          </div>
        </div>
      )}

      {/* Article Content Editor */}
      {contentType === 'article' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">Article Content</Label>
          <div className="border rounded-lg">
            {/* Rich Text Editor Toolbar */}
            <div className="border-b p-3 bg-gray-50 rounded-t-lg">
              <div className="flex items-center gap-2 flex-wrap">
                <Button type="button" variant="outline" size="sm">
                  <Image className="h-4 w-4 mr-1" />
                  Insert Image
                </Button>
                <Button type="button" variant="outline" size="sm">
                  <Video className="h-4 w-4 mr-1" />
                  Insert Video
                </Button>
                <div className="border-l h-6 mx-2"></div>
                <Button type="button" variant="outline" size="sm">Bold</Button>
                <Button type="button" variant="outline" size="sm">Italic</Button>
                <Button type="button" variant="outline" size="sm">Link</Button>
                <Button type="button" variant="outline" size="sm">Quote</Button>
                <Button type="button" variant="outline" size="sm">List</Button>
              </div>
            </div>
            <Textarea
              value={articleContent}
              onChange={(e) => setArticleContent(e.target.value)}
              placeholder="Write your article content here... You can insert images and videos using the toolbar above."
              rows={12}
              className="border-0 resize-none focus:ring-0"
            />
          </div>
          
          {/* Image Upload for Articles */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Image className="h-6 w-6 mx-auto text-gray-400 mb-2" />
                <label className="cursor-pointer text-sm text-orange-600 hover:text-orange-700">
                  Upload Images
                  <input
                    type="file"
                    className="hidden"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Video className="h-6 w-6 mx-auto text-gray-400 mb-2" />
                <label className="cursor-pointer text-sm text-orange-600 hover:text-orange-700">
                  Upload Videos
                  <input
                    type="file"
                    className="hidden"
                    accept="video/*"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type">Content Type</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="story">Story</SelectItem>
              <SelectItem value="platform">Platform</SelectItem>
              <SelectItem value="testimonial">Testimonial</SelectItem>
              <SelectItem value="announcement">Announcement</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="platform">Platform</Label>
          <Select value={formData.platform} onValueChange={(value) => setFormData(prev => ({ ...prev, platform: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tv">MyBlak TV</SelectItem>
              <SelectItem value="marketplace">Marketplace</SelectItem>
              <SelectItem value="research">Research Portal</SelectItem>
              <SelectItem value="language">Language Hub</SelectItem>
              <SelectItem value="correspondents">Correspondents</SelectItem>
              <SelectItem value="identity">True Identity</SelectItem>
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
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Location (optional)"
          />
        </div>
        <div className="flex items-center space-x-2 pt-6">
          <Switch
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
          />
          <Label htmlFor="featured">Featured content</Label>
        </div>
      </div>

      <DialogFooter>
        <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
          Create {contentType === 'media' ? 'Media' : 'Article'} Content
        </Button>
      </DialogFooter>
    </form>
  );
}

// Edit Content Form Component
interface EditContentFormProps {
  content: any;
  onSuccess: (updatedContent: any) => void;
  onCancel: () => void;
}

function EditContentForm({ content, onSuccess, onCancel }: EditContentFormProps) {
  const [contentType, setContentType] = useState<'media' | 'article'>(content.contentType || 'media');
  const [mediaType, setMediaType] = useState<'video' | 'image' | 'slideshow'>(content.mediaType || 'video');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [articleContent, setArticleContent] = useState(content.articleContent || '');
  const [formData, setFormData] = useState({
    title: content.title || '',
    description: content.description || '',
    type: content.type || 'story',
    platform: content.platform || 'research',
    status: content.status || 'draft',
    author: content.author || '',
    location: content.location || '',
    featured: content.featured || false
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent, publishNow = false) => {
    e.preventDefault();
    const updatedContent = {
      ...content,
      ...formData,
      status: publishNow ? 'published' : formData.status,
      contentType,
      mediaType: contentType === 'media' ? mediaType : undefined,
      files: uploadedFiles.length > 0 ? uploadedFiles.map(f => f.name) : content.files,
      articleContent: contentType === 'article' ? articleContent : undefined,
      updatedAt: new Date().toLocaleDateString()
    };
    
    onSuccess(updatedContent);
  };

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
      {/* Content Type Selection */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold">Content Type</Label>
        <div className="grid grid-cols-2 gap-4">
          <div 
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              contentType === 'media' 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setContentType('media')}
          >
            <div className="flex items-center gap-3">
              <Video className="h-6 w-6 text-orange-500" />
              <div>
                <h3 className="font-semibold">Media Content</h3>
                <p className="text-sm text-gray-600">Videos, images, or slideshows</p>
              </div>
            </div>
          </div>
          <div 
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              contentType === 'article' 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setContentType('article')}
          >
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-orange-500" />
              <div>
                <h3 className="font-semibold">Article Content</h3>
                <p className="text-sm text-gray-600">Rich text with embedded media</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Information */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Content title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
            placeholder="Author name"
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
          placeholder="Content description"
          rows={3}
          required
        />
      </div>

      {/* Media Type Selection (only for media content) */}
      {contentType === 'media' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">Media Type</Label>
          <div className="grid grid-cols-3 gap-3">
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'video' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('video')}
            >
              <div className="text-center">
                <Video className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Video</p>
                <p className="text-xs text-gray-600">Single video file</p>
              </div>
            </div>
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'image' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('image')}
            >
              <div className="text-center">
                <Image className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Image</p>
                <p className="text-xs text-gray-600">Single image</p>
              </div>
            </div>
            <div 
              className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                mediaType === 'slideshow' 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMediaType('slideshow')}
            >
              <div className="text-center">
                <Image className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="font-medium">Slideshow</p>
                <p className="text-xs text-gray-600">Multiple images</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Current Files Display */}
      {content.files && content.files.length > 0 && (
        <div className="space-y-2">
          <Label>Current Files</Label>
          <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 rounded-lg">
            {content.files.map((fileName: string, index: number) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="truncate">{fileName}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Replace Files Section */}
      {contentType === 'media' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">
            Replace {mediaType === 'video' ? 'Video' : mediaType === 'slideshow' ? 'Images' : 'Image'}
          </Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <PlusCircle className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <div className="mb-4">
                <label className="cursor-pointer text-orange-600 hover:text-orange-700 font-medium">
                  Choose new files to upload
                  <input
                    type="file"
                    className="hidden"
                    multiple={mediaType === 'slideshow'}
                    accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                    onChange={handleFileUpload}
                  />
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  Leave empty to keep existing files
                </p>
              </div>
            </div>
          </div>
          
          {/* New Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="space-y-2">
              <Label>New Files to Upload</Label>
              <div className="grid grid-cols-2 gap-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded-lg bg-green-50">
                    <span className="text-sm truncate">{file.name}</span>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Article Content Editor */}
      {contentType === 'article' && (
        <div className="space-y-4">
          <Label className="text-base font-semibold">Article Content</Label>
          <div className="border rounded-lg">
            {/* Rich Text Editor Toolbar */}
            <div className="border-b p-3 bg-gray-50 rounded-t-lg">
              <div className="flex items-center gap-2 flex-wrap">
                <Button type="button" variant="outline" size="sm">
                  <Image className="h-4 w-4 mr-1" />
                  Insert Image
                </Button>
                <Button type="button" variant="outline" size="sm">
                  <Video className="h-4 w-4 mr-1" />
                  Insert Video
                </Button>
                <div className="border-l h-6 mx-2"></div>
                <Button type="button" variant="outline" size="sm">Bold</Button>
                <Button type="button" variant="outline" size="sm">Italic</Button>
                <Button type="button" variant="outline" size="sm">Link</Button>
                <Button type="button" variant="outline" size="sm">Quote</Button>
                <Button type="button" variant="outline" size="sm">List</Button>
              </div>
            </div>
            <Textarea
              value={articleContent}
              onChange={(e) => setArticleContent(e.target.value)}
              placeholder="Edit your article content here..."
              rows={12}
              className="border-0 resize-none focus:ring-0"
            />
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type">Content Type</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="story">Story</SelectItem>
              <SelectItem value="platform">Platform</SelectItem>
              <SelectItem value="testimonial">Testimonial</SelectItem>
              <SelectItem value="announcement">Announcement</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="platform">Platform</Label>
          <Select value={formData.platform} onValueChange={(value) => setFormData(prev => ({ ...prev, platform: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tv">MyBlak TV</SelectItem>
              <SelectItem value="marketplace">Marketplace</SelectItem>
              <SelectItem value="research">Research Portal</SelectItem>
              <SelectItem value="language">Language Hub</SelectItem>
              <SelectItem value="correspondents">Correspondents</SelectItem>
              <SelectItem value="identity">True Identity</SelectItem>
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
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Location (optional)"
          />
        </div>
        <div className="flex items-center space-x-2 pt-6">
          <Switch
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
          />
          <Label htmlFor="featured">Featured content</Label>
        </div>
      </div>

      <DialogFooter className="gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="outline">
          Save Changes
        </Button>
        <Button 
          type="button" 
          className="bg-green-600 hover:bg-green-700"
          onClick={(e) => handleSubmit(e, true)}
        >
          <Eye className="h-4 w-4 mr-2" />
          Publish Now
        </Button>
      </DialogFooter>
    </form>
  );
}

export default AdminContent;