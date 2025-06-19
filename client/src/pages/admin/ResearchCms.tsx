import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Globe,
  BookOpen,
  Users,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  FileText,
  Search,
  Award,
} from "lucide-react";

const researchSchema = z.object({
  title: z.string().min(1, "Title is required"),
  abstract: z.string().min(50, "Abstract must be at least 50 characters"),
  category: z.string().min(1, "Category is required"),
  authors: z.string().min(1, "Authors are required"),
  keywords: z.string().min(1, "Keywords are required"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  sourceType: z.string().min(1, "Source type is required"),
  culturalRegion: z.string().optional(),
  verificationStatus: z.string().min(1, "Verification status is required"),
});

type ResearchForm = z.infer<typeof researchSchema>;

const categories = [
  { value: "history", label: "African History" },
  { value: "anthropology", label: "Cultural Anthropology" },
  { value: "linguistics", label: "African Linguistics" },
  { value: "archaeology", label: "Archaeology" },
  { value: "oral-traditions", label: "Oral Traditions" },
  { value: "ethnography", label: "Ethnography" },
  { value: "political-science", label: "Political Science" },
  { value: "economics", label: "Economic Studies" },
  { value: "religion", label: "Religious Studies" },
  { value: "art-culture", label: "Art & Culture" },
];

const sourceTypes = [
  { value: "academic-paper", label: "Academic Paper" },
  { value: "book", label: "Book" },
  { value: "oral-history", label: "Oral History" },
  { value: "documentary", label: "Documentary" },
  { value: "manuscript", label: "Historical Manuscript" },
  { value: "artifact", label: "Cultural Artifact" },
  { value: "fieldwork", label: "Field Research" },
];

const verificationStatuses = [
  { value: "verified", label: "Verified", color: "default" },
  { value: "peer-reviewed", label: "Peer Reviewed", color: "secondary" },
  { value: "pending", label: "Pending Review", color: "outline" },
  { value: "unverified", label: "Unverified", color: "destructive" },
];

function ResearchCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedResearch, setSelectedResearch] = useState<any>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const researchItems = [
    {
      id: 1,
      title: "The Great Libraries of Timbuktu: Preserving African Intellectual Heritage",
      authors: "Dr. Amina Hassan, Prof. Bakari Diallo",
      category: "history",
      sourceType: "academic-paper",
      verificationStatus: "verified",
      culturalRegion: "Mali",
      views: 1247,
      downloads: 89,
      citations: 23,
      publishedAt: "2024-01-15",
      isPublished: true,
    },
    {
      id: 2,
      title: "Oral Traditions of the Maasai: Preserving Cultural Memory",
      authors: "Dr. Sarah Kimani, Elder Joseph Sankale",
      category: "oral-traditions",
      sourceType: "oral-history",
      verificationStatus: "peer-reviewed",
      culturalRegion: "Kenya/Tanzania",
      views: 892,
      downloads: 67,
      citations: 15,
      publishedAt: "2024-02-03",
      isPublished: true,
    },
    {
      id: 3,
      title: "Ancient Trade Routes of the Ethiopian Highlands",
      authors: "Prof. Tekle Mariam, Dr. Ruth Abeya",
      category: "archaeology",
      sourceType: "fieldwork",
      verificationStatus: "pending",
      culturalRegion: "Ethiopia",
      views: 543,
      downloads: 34,
      citations: 8,
      publishedAt: "2024-02-20",
      isPublished: false,
    },
  ];

  const stats = {
    totalResearch: researchItems.length,
    totalViews: researchItems.reduce((sum, item) => sum + item.views, 0),
    totalDownloads: researchItems.reduce((sum, item) => sum + item.downloads, 0),
    verifiedItems: researchItems.filter(item => item.verificationStatus === 'verified').length,
  };

  // Create research mutation
  const createResearchMutation = useMutation({
    mutationFn: async (data: ResearchForm) => {
      return apiRequest("POST", "/api/admin/research", {
        ...data,
        authors: data.authors.split(',').map(author => author.trim()),
        keywords: data.keywords.split(',').map(keyword => keyword.trim()),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Research item created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/research'] });
      setCreateDialogOpen(false);
      createForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create research item",
        variant: "destructive",
      });
    },
  });

  // Update research mutation
  const updateResearchMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: ResearchForm }) => {
      return apiRequest("PUT", `/api/admin/research/${id}`, {
        ...data,
        authors: data.authors.split(',').map(author => author.trim()),
        keywords: data.keywords.split(',').map(keyword => keyword.trim()),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Research item updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/research'] });
      setEditDialogOpen(false);
      setSelectedResearch(null);
      updateForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update research item",
        variant: "destructive",
      });
    },
  });

  // Forms
  const createForm = useForm<ResearchForm>({
    resolver: zodResolver(researchSchema),
    defaultValues: {
      title: "",
      abstract: "",
      category: "",
      authors: "",
      keywords: "",
      content: "",
      sourceType: "",
      culturalRegion: "",
      verificationStatus: "pending",
    },
  });

  const updateForm = useForm<ResearchForm>({
    resolver: zodResolver(researchSchema),
    defaultValues: {
      title: "",
      abstract: "",
      category: "",
      authors: "",
      keywords: "",
      content: "",
      sourceType: "",
      culturalRegion: "",
      verificationStatus: "pending",
    },
  });

  // Handle edit research
  const handleEditResearch = (research: any) => {
    setSelectedResearch(research);
    updateForm.reset({
      title: research.title,
      abstract: research.abstract || "",
      category: research.category,
      authors: Array.isArray(research.authors) ? research.authors.join(', ') : research.authors,
      keywords: Array.isArray(research.keywords) ? research.keywords.join(', ') : "",
      content: research.content || "",
      sourceType: research.sourceType,
      culturalRegion: research.culturalRegion || "",
      verificationStatus: research.verificationStatus,
    });
    setEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Research Portal CMS</h1>
          <p className="text-muted-foreground">
            Manage research content, papers, and knowledge base
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Research
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Research Item</DialogTitle>
              <DialogDescription>
                Create a new research entry for the portal
              </DialogDescription>
            </DialogHeader>
            <Form {...createForm}>
              <form onSubmit={createForm.handleSubmit((data) => createResearchMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={createForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Research Title</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={createForm.control}
                  name="abstract"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Abstract</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} placeholder="Brief summary of the research..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category.value} value={category.value}>
                                {category.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="sourceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Source Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {sourceTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={createForm.control}
                  name="authors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Authors</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Dr. John Doe, Prof. Jane Smith (comma-separated)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="culturalRegion"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cultural Region (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="e.g., West Africa, Ethiopia, etc." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="verificationStatus"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Verification Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {verificationStatuses.map((status) => (
                              <SelectItem key={status.value} value={status.value}>
                                {status.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={createForm.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="African history, oral traditions, cultural heritage (comma-separated)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={createForm.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Research Content</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={8} placeholder="Full research content..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createResearchMutation.isPending}>
                    {createResearchMutation.isPending ? "Creating..." : "Create Research"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Research</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalResearch}</div>
            <p className="text-xs text-muted-foreground">
              Research items
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Research views
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Downloads</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDownloads}</div>
            <p className="text-xs text-muted-foreground">
              Total downloads
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified Items</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.verifiedItems}</div>
            <p className="text-xs text-muted-foreground">
              Verified research
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="research" className="w-full">
        <TabsList>
          <TabsTrigger value="research">Research Items</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="research" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Management</CardTitle>
              <CardDescription>
                Manage research papers, articles, and academic content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Research</TableHead>
                    <TableHead>Authors</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Engagement</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {researchItems.map((research) => (
                    <TableRow key={research.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{research.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {research.culturalRegion && (
                              <Badge variant="outline" className="mr-2">
                                {research.culturalRegion}
                              </Badge>
                            )}
                            <Badge variant="secondary">
                              {sourceTypes.find(t => t.value === research.sourceType)?.label}
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{research.authors}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {categories.find(c => c.value === research.category)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          verificationStatuses.find(s => s.value === research.verificationStatus)?.color as any
                        }>
                          {verificationStatuses.find(s => s.value === research.verificationStatus)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{research.views} views</div>
                          <div className="text-muted-foreground">{research.downloads} downloads</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditResearch(research)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.value}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{category.label}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Items:</span>
                      <span>{researchItems.filter(r => r.category === category.value).length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Views:</span>
                      <span>
                        {researchItems
                          .filter(r => r.category === category.value)
                          .reduce((sum, r) => sum + r.views, 0)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verification Management</CardTitle>
              <CardDescription>
                Review and verify research content for quality assurance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {researchItems
                  .filter(item => item.verificationStatus === 'pending')
                  .map((item) => (
                    <div key={item.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">By {item.authors}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Review
                          </Button>
                          <Button size="sm">
                            Verify
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>Category: {categories.find(c => c.value === item.category)?.label}</span>
                        <span>Type: {sourceTypes.find(t => t.value === item.sourceType)?.label}</span>
                        <span>Submitted: {new Date(item.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Popular Categories</CardTitle>
                <CardDescription>Most viewed research categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    researchItems.reduce((acc: any, item) => {
                      const cat = categories.find(c => c.value === item.category)?.label || item.category;
                      acc[cat] = (acc[cat] || 0) + item.views;
                      return acc;
                    }, {})
                  )
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .map(([category, views]) => (
                      <div key={category} className="flex justify-between items-center">
                        <span className="font-medium">{category}</span>
                        <Badge variant="secondary">{views} views</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Source Types</CardTitle>
                <CardDescription>Distribution by source type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sourceTypes.map((type) => {
                    const count = researchItems.filter(r => r.sourceType === type.value).length;
                    return (
                      <div key={type.value} className="flex justify-between items-center">
                        <span className="font-medium">{type.label}</span>
                        <Badge variant="outline">{count} items</Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Research Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Research Item</DialogTitle>
            <DialogDescription>
              Update research information and content
            </DialogDescription>
          </DialogHeader>
          <Form {...updateForm}>
            <form onSubmit={updateForm.handleSubmit((data) => 
              updateResearchMutation.mutate({ id: selectedResearch?.id, data })
            )} className="space-y-4">
              <FormField
                control={updateForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Research Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={updateForm.control}
                name="abstract"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Abstract</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} placeholder="Brief summary of the research..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={updateForm.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={updateForm.control}
                  name="sourceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Source Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select source type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sourceTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={updateForm.control}
                name="authors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Authors</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Dr. John Doe, Prof. Jane Smith (comma-separated)" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={updateForm.control}
                  name="culturalRegion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cultural Region (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., West Africa, Ethiopia, etc." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={updateForm.control}
                  name="verificationStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Verification Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {verificationStatuses.map((status) => (
                            <SelectItem key={status.value} value={status.value}>
                              {status.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={updateForm.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="African history, oral traditions, cultural heritage (comma-separated)" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={updateForm.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Research Content</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={8} placeholder="Full research content..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={updateResearchMutation.isPending}>
                  {updateResearchMutation.isPending ? "Updating..." : "Update Research"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ResearchCms;