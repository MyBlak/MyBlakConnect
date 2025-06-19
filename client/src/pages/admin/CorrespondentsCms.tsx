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
  Users,
  FileText,
  Eye,
  Plus,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Camera,
  DollarSign,
} from "lucide-react";

const correspondentSchema = z.object({
  name: z.string().min(1, "Correspondent name is required"),
  email: z.string().email("Valid email is required"),
  location: z.string().min(1, "Location is required"),
  expertise: z.string().min(1, "Area of expertise is required"),
  bio: z.string().min(50, "Bio must be at least 50 characters"),
  isVerified: z.boolean().default(false),
  paymentRate: z.string().min(1, "Payment rate is required"),
});

const storySchema = z.object({
  title: z.string().min(1, "Story title is required"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  correspondentId: z.string().min(1, "Correspondent selection is required"),
  category: z.string().min(1, "Category is required"),
  location: z.string().min(1, "Location is required"),
  culturalTag: z.string().min(1, "Cultural tag is required"),
  status: z.string().min(1, "Status is required"),
  paymentStatus: z.string().min(1, "Payment status is required"),
});

type CorrespondentForm = z.infer<typeof correspondentSchema>;
type StoryForm = z.infer<typeof storySchema>;

function CorrespondentsCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCorrespondent, setSelectedCorrespondent] = useState<any>(null);
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [createCorrespondentDialogOpen, setCreateCorrespondentDialogOpen] = useState(false);
  const [createStoryDialogOpen, setCreateStoryDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const correspondents = [
    {
      id: 1,
      name: "Amara Okonkwo",
      email: "amara@myblak.com",
      location: "Lagos, Nigeria",
      expertise: "Yoruba Culture & Traditions",
      isVerified: true,
      totalStories: 15,
      earnings: "$1,250",
      rating: 4.9,
      joinedDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Kwame Asante",
      email: "kwame@myblak.com", 
      location: "Accra, Ghana",
      expertise: "Akan Heritage & Arts",
      isVerified: true,
      totalStories: 22,
      earnings: "$1,890",
      rating: 4.8,
      joinedDate: "2023-11-20",
    },
    {
      id: 3,
      name: "Fatima Al-Rashid",
      email: "fatima@myblak.com",
      location: "Cairo, Egypt",
      expertise: "North African History",
      isVerified: false,
      totalStories: 8,
      earnings: "$680",
      rating: 4.6,
      joinedDate: "2024-02-28",
    },
    {
      id: 4,
      name: "Jelani Mkwawa",
      email: "jelani@myblak.com",
      location: "Dar es Salaam, Tanzania",
      expertise: "Swahili Culture & Coast",
      isVerified: true,
      totalStories: 18,
      earnings: "$1,540",
      rating: 4.7,
      joinedDate: "2023-12-10",
    },
  ];

  const stories = [
    {
      id: 1,
      title: "The Sacred Groves of Osun",
      correspondent: "Amara Okonkwo",
      category: "Culture",
      location: "Osogbo, Nigeria",
      culturalTag: "Yoruba",
      status: "published",
      paymentStatus: "paid",
      views: 2450,
      earnings: "$85",
      submittedDate: "2024-03-10",
      rating: 4.8,
    },
    {
      id: 2,
      title: "Kente Weaving: Threads of Heritage",
      correspondent: "Kwame Asante",
      category: "Arts & Crafts",
      location: "Bonwire, Ghana",
      culturalTag: "Akan",
      status: "published",
      paymentStatus: "paid",
      views: 1890,
      earnings: "$95",
      submittedDate: "2024-03-08",
      rating: 4.9,
    },
    {
      id: 3,
      title: "Ancient Wisdom of the Pyramids",
      correspondent: "Fatima Al-Rashid",
      category: "History",
      location: "Giza, Egypt",
      culturalTag: "Egyptian",
      status: "review",
      paymentStatus: "pending",
      views: 0,
      earnings: "$0",
      submittedDate: "2024-03-15",
      rating: 0,
    },
    {
      id: 4,
      title: "Swahili Maritime Traditions",
      correspondent: "Jelani Mkwawa",
      category: "Culture",
      location: "Stone Town, Zanzibar",
      culturalTag: "Swahili",
      status: "draft",
      paymentStatus: "pending",
      views: 0,
      earnings: "$0",
      submittedDate: "2024-03-12",
      rating: 0,
    },
  ];

  const stats = {
    totalCorrespondents: correspondents.length,
    verifiedCorrespondents: correspondents.filter(c => c.isVerified).length,
    totalStories: stories.length,
    publishedStories: stories.filter(s => s.status === 'published').length,
    totalEarnings: correspondents.reduce((sum, c) => sum + parseFloat(c.earnings.replace('$', '').replace(',', '')), 0),
  };

  // Create correspondent mutation
  const createCorrespondentMutation = useMutation({
    mutationFn: async (data: CorrespondentForm) => {
      return apiRequest("POST", "/api/admin/correspondents", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Correspondent created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/correspondents'] });
      setCreateCorrespondentDialogOpen(false);
      correspondentForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create correspondent",
        variant: "destructive",
      });
    },
  });

  // Create story mutation
  const createStoryMutation = useMutation({
    mutationFn: async (data: StoryForm) => {
      return apiRequest("POST", "/api/admin/stories", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Story created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stories'] });
      setCreateStoryDialogOpen(false);
      storyForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create story",
        variant: "destructive",
      });
    },
  });

  // Forms
  const correspondentForm = useForm<CorrespondentForm>({
    resolver: zodResolver(correspondentSchema),
    defaultValues: {
      name: "",
      email: "",
      location: "",
      expertise: "",
      bio: "",
      isVerified: false,
      paymentRate: "",
    },
  });

  const storyForm = useForm<StoryForm>({
    resolver: zodResolver(storySchema),
    defaultValues: {
      title: "",
      content: "",
      correspondentId: "",
      category: "",
      location: "",
      culturalTag: "",
      status: "draft",
      paymentStatus: "pending",
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Correspondents CMS</h1>
          <p className="text-muted-foreground">
            Manage community correspondents and their stories
          </p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={createCorrespondentDialogOpen} onOpenChange={setCreateCorrespondentDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Add Correspondent
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Correspondent</DialogTitle>
                <DialogDescription>
                  Add a new community correspondent to the platform
                </DialogDescription>
              </DialogHeader>
              <Form {...correspondentForm}>
                <form onSubmit={correspondentForm.handleSubmit((data) => createCorrespondentMutation.mutate(data))} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={correspondentForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Correspondent Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter full name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={correspondentForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="email@example.com" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={correspondentForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="City, Country" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={correspondentForm.control}
                      name="expertise"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Area of Expertise</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Yoruba Culture & Traditions" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={correspondentForm.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} placeholder="Brief biography and background..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={correspondentForm.control}
                    name="paymentRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Payment Rate (per story)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="$50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={correspondentForm.control}
                    name="isVerified"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="rounded border border-input"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Verified Correspondent</FormLabel>
                          <p className="text-xs text-muted-foreground">
                            Mark as verified correspondent
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateCorrespondentDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createCorrespondentMutation.isPending}>
                      {createCorrespondentMutation.isPending ? "Creating..." : "Create Correspondent"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          <Dialog open={createStoryDialogOpen} onOpenChange={setCreateStoryDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Story
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Story</DialogTitle>
                <DialogDescription>
                  Add a new story assignment for correspondents
                </DialogDescription>
              </DialogHeader>
              <Form {...storyForm}>
                <form onSubmit={storyForm.handleSubmit((data) => createStoryMutation.mutate(data))} className="space-y-4">
                  <FormField
                    control={storyForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Story Title</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter story title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={storyForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Story Content</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={6} placeholder="Enter the full story content..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={storyForm.control}
                      name="correspondentId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Correspondent</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select correspondent" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {correspondents.map((correspondent) => (
                                <SelectItem key={correspondent.id} value={correspondent.id.toString()}>
                                  {correspondent.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={storyForm.control}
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
                              <SelectItem value="culture">Culture</SelectItem>
                              <SelectItem value="history">History</SelectItem>
                              <SelectItem value="arts-crafts">Arts & Crafts</SelectItem>
                              <SelectItem value="food">Food & Cuisine</SelectItem>
                              <SelectItem value="music">Music & Dance</SelectItem>
                              <SelectItem value="religion">Religion & Spirituality</SelectItem>
                              <SelectItem value="community">Community Life</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={storyForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Story location" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={storyForm.control}
                      name="culturalTag"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cultural Tag</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Yoruba, Akan, Maasai" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={storyForm.control}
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
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={storyForm.control}
                      name="paymentStatus"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select payment status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="paid">Paid</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateStoryDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createStoryMutation.isPending}>
                      {createStoryMutation.isPending ? "Creating..." : "Create Story"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Correspondents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCorrespondents}</div>
            <p className="text-xs text-muted-foreground">
              {stats.verifiedCorrespondents} verified
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stories</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStories}</div>
            <p className="text-xs text-muted-foreground">
              {stats.publishedStories} published
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Paid to correspondents
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.1K</div>
            <p className="text-xs text-muted-foreground">
              Per published story
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stories.filter(s => s.status === 'review').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Stories awaiting review
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="correspondents" className="w-full">
        <TabsList>
          <TabsTrigger value="correspondents">Correspondents</TabsTrigger>
          <TabsTrigger value="stories">Stories</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="correspondents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Correspondent Management</CardTitle>
              <CardDescription>
                Manage community correspondents and their profiles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Correspondent</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Expertise</TableHead>
                    <TableHead>Stories</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {correspondents.map((correspondent) => (
                    <TableRow key={correspondent.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{correspondent.name}</div>
                          <div className="text-sm text-muted-foreground">{correspondent.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="mr-1 h-3 w-3" />
                          {correspondent.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{correspondent.expertise}</Badge>
                      </TableCell>
                      <TableCell>{correspondent.totalStories}</TableCell>
                      <TableCell className="font-medium">{correspondent.earnings}</TableCell>
                      <TableCell>{correspondent.rating}</TableCell>
                      <TableCell>
                        <Badge variant={correspondent.isVerified ? "default" : "secondary"}>
                          {correspondent.isVerified ? "Verified" : "Pending"}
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

        <TabsContent value="stories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Story Management</CardTitle>
              <CardDescription>
                Manage correspondent stories and submissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Story</TableHead>
                    <TableHead>Correspondent</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stories.map((story) => (
                    <TableRow key={story.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{story.title}</div>
                          <div className="text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">{story.culturalTag}</Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{story.correspondent}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{story.category}</Badge>
                      </TableCell>
                      <TableCell>{story.location}</TableCell>
                      <TableCell>{story.views.toLocaleString()}</TableCell>
                      <TableCell className="font-medium">{story.earnings}</TableCell>
                      <TableCell>
                        <Badge variant={
                          story.status === 'published' ? 'default' :
                          story.status === 'review' ? 'secondary' :
                          story.status === 'draft' ? 'outline' : 'destructive'
                        }>
                          {story.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          story.paymentStatus === 'paid' ? 'default' :
                          story.paymentStatus === 'processing' ? 'secondary' : 'outline'
                        }>
                          {story.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {story.status === 'review' && (
                            <>
                              <Button variant="outline" size="sm">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </>
                          )}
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

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Management</CardTitle>
              <CardDescription>
                Track correspondent payments and earnings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Payment management dashboard coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Correspondents Analytics</CardTitle>
              <CardDescription>
                Performance metrics and engagement insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Analytics dashboard coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default CorrespondentsCms;