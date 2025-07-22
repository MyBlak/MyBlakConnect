import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  BookOpen,
  Users,
  TrendingUp,
  Eye,
  Plus,
  Edit,
  Trash2,
  Search,
  FileText,
  Award,
  Clock,
} from "lucide-react";

const researchSchema = z.object({
  title: z.string().min(1, "Title is required"),
  abstract: z.string().min(100, "Abstract must be at least 100 characters"),
  category: z.string().min(1, "Category is required"),
  culturalRegion: z.string().min(1, "Cultural region is required"),
  methodology: z.string().min(1, "Methodology is required"),
  keywords: z.string().min(1, "Keywords are required"),
  content: z.string().min(500, "Content must be at least 500 characters"),
  authors: z.string().min(1, "Authors are required"),
  status: z.string().min(1, "Status is required"),
  isPeerReviewed: z.boolean().default(false),
});

type ResearchForm = z.infer<typeof researchSchema>;

const researchCategories = [
  "Anthropology",
  "Archaeology",
  "Cultural Studies",
  "History",
  "Linguistics",
  "Literature",
  "Music & Arts",
  "Political Science",
  "Religious Studies",
  "Sociology",
];

const culturalRegions = [
  "West Africa",
  "East Africa",
  "Central Africa",
  "Southern Africa",
  "North Africa",
  "Horn of Africa",
  "Sahel Region",
  "Great Lakes",
  "Congo Basin",
  "Nile Valley",
];

const methodologies = [
  "Ethnographic Study",
  "Archaeological Survey",
  "Oral History",
  "Document Analysis",
  "Comparative Analysis",
  "Field Research",
  "Archival Research",
  "Linguistic Analysis",
  "Digital Humanities",
  "Mixed Methods",
];

function ResearchCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedResearch, setSelectedResearch] = useState<any>(null);
  const [createResearchDialogOpen, setCreateResearchDialogOpen] = useState(false);
  const [editResearchDialogOpen, setEditResearchDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const researchPapers = [
    {
      id: 1,
      title: "The Role of Griots in West African Cultural Preservation",
      authors: "Dr. Aminata Sow, Prof. Mamadou Diallo",
      category: "Cultural Studies",
      culturalRegion: "West Africa",
      methodology: "Ethnographic Study",
      views: 1247,
      citations: 23,
      status: "published",
      isPeerReviewed: true,
      publishedAt: "2024-02-15",
      rating: 4.8,
    },
    {
      id: 2,
      title: "Ancient Trade Routes of the Swahili Coast",
      authors: "Dr. Jelani Mkwawa, Dr. Sarah Hassan",
      category: "Archaeology",
      culturalRegion: "East Africa",
      methodology: "Archaeological Survey",
      views: 892,
      citations: 15,
      status: "review",
      isPeerReviewed: false,
      submittedAt: "2024-03-01",
      rating: 4.5,
    },
    {
      id: 3,
      title: "Yoruba Philosophical Concepts in Modern Literature",
      authors: "Prof. Adebayo Ogundipe",
      category: "Literature",
      culturalRegion: "West Africa",
      methodology: "Document Analysis",
      views: 675,
      citations: 8,
      status: "draft",
      isPeerReviewed: false,
      createdAt: "2024-03-05",
      rating: 4.2,
    },
    {
      id: 4,
      title: "Ethiopian Orthodox Church Architecture Evolution",
      authors: "Dr. Tekle Mariam, Arch. Hana Wolde",
      category: "History",
      culturalRegion: "Horn of Africa",
      methodology: "Archival Research",
      views: 1156,
      citations: 31,
      status: "published",
      isPeerReviewed: true,
      publishedAt: "2024-01-20",
      rating: 4.9,
    },
  ];

  const researchers = [
    {
      id: 1,
      name: "Dr. Aminata Sow",
      affiliation: "University of Dakar",
      specialization: "West African Oral Traditions",
      publications: 15,
      citations: 245,
      hIndex: 8,
      isVerified: true,
    },
    {
      id: 2,
      name: "Prof. Mamadou Diallo",
      affiliation: "Institute of African Studies",
      specialization: "Cultural Anthropology",
      publications: 23,
      citations: 456,
      hIndex: 12,
      isVerified: true,
    },
    {
      id: 3,
      name: "Dr. Jelani Mkwawa",
      affiliation: "University of Dar es Salaam",
      specialization: "Coastal Archaeology",
      publications: 18,
      citations: 332,
      hIndex: 10,
      isVerified: true,
    },
  ];

  const stats = {
    totalPapers: researchPapers.length,
    publishedPapers: researchPapers.filter(p => p.status === 'published').length,
    totalViews: researchPapers.reduce((sum, p) => sum + p.views, 0),
    totalCitations: researchPapers.reduce((sum, p) => sum + p.citations, 0),
  };

  // Create research mutation
  const createResearchMutation = useMutation({
    mutationFn: async (data: ResearchForm) => {
      return apiRequest("POST", "/api/admin/research", {
        ...data,
        keywords: data.keywords.split(',').map(k => k.trim()),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Research paper created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/research'] });
      setCreateResearchDialogOpen(false);
      researchForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create research paper",
        variant: "destructive",
      });
    },
  });

  // Edit research mutation
  const editResearchMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: ResearchForm }) => {
      return apiRequest("PUT", `/api/admin/research/${id}`, {
        ...data,
        keywords: data.keywords.split(',').map(k => k.trim()),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Research paper updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/research'] });
      setEditResearchDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update research paper",
        variant: "destructive",
      });
    },
  });

  // Forms
  const researchForm = useForm<ResearchForm>({
    resolver: zodResolver(researchSchema),
    defaultValues: {
      title: "",
      abstract: "",
      category: "",
      culturalRegion: "",
      methodology: "",
      keywords: "",
      content: "",
      authors: "",
      status: "draft",
      isPeerReviewed: false,
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Research Portal CMS</h1>
          <p className="text-muted-foreground">
            Manage research papers, publications, and scholarly content
          </p>
        </div>
        <Dialog open={createResearchDialogOpen} onOpenChange={setCreateResearchDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Research Paper
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Research Paper</DialogTitle>
              <DialogDescription>
                Add a new research paper to the knowledge base
              </DialogDescription>
            </DialogHeader>
            <Form {...researchForm}>
              <form onSubmit={researchForm.handleSubmit((data) => createResearchMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={researchForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paper Title</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter research paper title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={researchForm.control}
                  name="authors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Authors</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Dr. Name, Prof. Name (comma-separated)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={researchForm.control}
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
                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={researchForm.control}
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
                            {researchCategories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={researchForm.control}
                    name="culturalRegion"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cultural Region</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select region" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {culturalRegions.map((region) => (
                              <SelectItem key={region} value={region}>
                                {region}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={researchForm.control}
                    name="methodology"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Methodology</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select methodology" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {methodologies.map((method) => (
                              <SelectItem key={method} value={method}>
                                {method}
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
                  control={researchForm.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="keyword1, keyword2, keyword3 (comma-separated)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={researchForm.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Content</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={10} placeholder="Enter the full research paper content..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={researchForm.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="review">Under Review</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={researchForm.control}
                    name="isPeerReviewed"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-3 space-y-0 pt-6">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="rounded border border-input"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Peer Reviewed</FormLabel>
                          <p className="text-xs text-muted-foreground">
                            Mark if this paper has undergone peer review
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setCreateResearchDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createResearchMutation.isPending}>
                    {createResearchMutation.isPending ? "Creating..." : "Create Paper"}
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
            <CardTitle className="text-sm font-medium">Total Papers</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPapers}</div>
            <p className="text-xs text-muted-foreground">
              {stats.publishedPapers} published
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
              Research readership
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Citations</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCitations}</div>
            <p className="text-xs text-muted-foreground">
              Academic impact
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Researchers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{researchers.length}</div>
            <p className="text-xs text-muted-foreground">
              Contributing scholars
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="papers" className="w-full">
        <TabsList>
          <TabsTrigger value="papers">Research Papers</TabsTrigger>
          <TabsTrigger value="researchers">Researchers</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="papers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Papers Management</CardTitle>
              <CardDescription>
                Manage research papers and publications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Paper</TableHead>
                    <TableHead>Authors</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Citations</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {researchPapers.map((paper) => (
                    <TableRow key={paper.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{paper.title}</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {paper.publishedAt || paper.submittedAt || paper.createdAt}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{paper.authors}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{paper.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{paper.culturalRegion}</Badge>
                      </TableCell>
                      <TableCell>{paper.views.toLocaleString()}</TableCell>
                      <TableCell>{paper.citations}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant={
                            paper.status === 'published' ? 'default' :
                            paper.status === 'review' ? 'secondary' : 'outline'
                          }>
                            {paper.status}
                          </Badge>
                          {paper.isPeerReviewed && (
                            <Badge variant="default" className="text-xs">
                              <Award className="mr-1 h-2 w-2" />
                              Peer Reviewed
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Search className="h-4 w-4" />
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

        <TabsContent value="researchers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Researcher Management</CardTitle>
              <CardDescription>
                Manage researcher profiles and credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Researcher</TableHead>
                    <TableHead>Affiliation</TableHead>
                    <TableHead>Specialization</TableHead>
                    <TableHead>Publications</TableHead>
                    <TableHead>Citations</TableHead>
                    <TableHead>H-Index</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {researchers.map((researcher) => (
                    <TableRow key={researcher.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{researcher.name}</div>
                          <div className="text-sm text-muted-foreground">{researcher.affiliation}</div>
                        </div>
                      </TableCell>
                      <TableCell>{researcher.affiliation}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{researcher.specialization}</Badge>
                      </TableCell>
                      <TableCell>{researcher.publications}</TableCell>
                      <TableCell>{researcher.citations}</TableCell>
                      <TableCell>{researcher.hIndex}</TableCell>
                      <TableCell>
                        <Badge variant={researcher.isVerified ? 'default' : 'secondary'}>
                          {researcher.isVerified ? 'Verified' : 'Pending'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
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
          <Card>
            <CardHeader>
              <CardTitle>Research Categories</CardTitle>
              <CardDescription>
                Manage research categories and topics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {researchCategories.map((category) => (
                  <Card key={category}>
                    <CardHeader>
                      <CardTitle className="text-lg">{category}</CardTitle>
                      <CardDescription>
                        {researchPapers.filter(p => p.category === category).length} papers
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <Badge variant="secondary">
                          {researchPapers.filter(p => p.category === category).length} items
                        </Badge>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Most Cited Papers</CardTitle>
                <CardDescription>Research with highest academic impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {researchPapers
                    .sort((a, b) => b.citations - a.citations)
                    .map((paper) => (
                      <div key={paper.id} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{paper.title.slice(0, 40)}...</span>
                          <div className="text-sm text-muted-foreground">{paper.authors.split(',')[0]}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{paper.citations} citations</Badge>
                          <div className="text-sm text-muted-foreground">{paper.views} views</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Regional Research Distribution</CardTitle>
                <CardDescription>Papers by cultural region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    researchPapers.reduce((acc: any, paper) => {
                      acc[paper.culturalRegion] = (acc[paper.culturalRegion] || 0) + 1;
                      return acc;
                    }, {})
                  )
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .map(([region, count]) => (
                      <div key={region} className="flex justify-between items-center">
                        <span className="font-medium">{region}</span>
                        <Badge variant="outline">{count} papers</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ResearchCms;