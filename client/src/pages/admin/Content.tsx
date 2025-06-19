import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Video,
  Image,
  BookOpen,
  Globe,
  Plus,
  Edit,
  Trash2,
  Eye,
  Upload,
} from "lucide-react";

function AdminContent() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
          <p className="text-muted-foreground">
            Manage content across all MyBlak platforms
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Content
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Content</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,834</div>
            <p className="text-xs text-muted-foreground">
              All published content
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Videos</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">567</div>
            <p className="text-xs text-muted-foreground">
              TV & educational content
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Articles</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              Research & blog posts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Media Files</CardTitle>
            <Image className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,456</div>
            <p className="text-xs text-muted-foreground">
              Images & documents
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Content</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
          <TabsTrigger value="review">Pending Review</TabsTrigger>
          <TabsTrigger value="media">Media Library</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Content</CardTitle>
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
                      <p className="text-2xl font-bold text-orange-900">{contents.length + testimonials.length}</p>
                    </div>
                    <FileText className="h-8 w-8 text-orange-500" />
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-600">Published</p>
                      <p className="text-2xl font-bold text-green-900">
                        {contents.filter(c => c.status === 'published').length}
                      </p>
                    </div>
                    <Eye className="h-8 w-8 text-green-500" />
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">Total Views</p>
                      <p className="text-2xl font-bold text-blue-900">
                        {contents.reduce((sum, c) => sum + c.views, 0).toLocaleString()}
                      </p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-500" />
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-600">Featured</p>
                      <p className="text-2xl font-bold text-purple-900">
                        {contents.filter(c => c.featured).length}
                      </p>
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
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create New Content</DialogTitle>
                      <DialogDescription>
                        Add new content to be displayed on the frontend
                      </DialogDescription>
                    </DialogHeader>
                    <CreateContentForm 
                      onSuccess={() => {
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
                      onEdit={setEditingContent}
                      onDelete={(id) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Content has been removed successfully"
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
                      onEdit={setEditingContent}
                      onDelete={(id) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Published content has been removed"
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
                      onEdit={setEditingContent}
                      onDelete={(id) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Draft deleted",
                          description: "Draft content has been removed"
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
                      onEdit={setEditingContent}
                      onDelete={(id) => {
                        setContents(prev => prev.filter(c => c.id !== id));
                        toast({
                          title: "Content deleted",
                          description: "Content under review has been removed"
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
                        onEdit={(id) => console.log('Edit testimonial', id)}
                        onDelete={(id) => {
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
    </div>
  );
}

// Content Item Component
function ContentItem({ content, onEdit, onDelete }) {
  const getStatusColor = (status) => {
    switch(status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformColor = (platform) => {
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
function TestimonialItem({ testimonial, onEdit, onDelete }) {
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
function CreateContentForm({ onSuccess }) {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally make an API call to create the content
    console.log('Creating content:', formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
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
        <Button type="submit">Create Content</Button>
      </DialogFooter>
    </form>
  );
}

export default AdminContent;