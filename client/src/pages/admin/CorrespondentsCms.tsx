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
  MessageSquare,
  Users,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  CheckCircle,
  MapPin,
  Calendar,
} from "lucide-react";

const correspondentSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  location: z.string().min(1, "Location is required"),
  expertise: z.string().min(1, "Expertise area is required"),
  biography: z.string().min(50, "Biography must be at least 50 characters"),
  paymentRate: z.string().min(1, "Payment rate is required"),
  status: z.string().min(1, "Status is required"),
});

const reportSchema = z.object({
  title: z.string().min(1, "Title is required"),
  location: z.string().min(1, "Location is required"),
  category: z.string().min(1, "Category is required"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  correspondentId: z.string().min(1, "Correspondent is required"),
  priority: z.string().min(1, "Priority is required"),
});

type CorrespondentForm = z.infer<typeof correspondentSchema>;
type ReportForm = z.infer<typeof reportSchema>;

const expertiseAreas = [
  "Political Affairs",
  "Economic Development",
  "Cultural Events",
  "Social Issues",
  "Environmental",
  "Technology",
  "Education",
  "Healthcare",
  "Agriculture",
  "Tourism",
];

const reportCategories = [
  "Breaking News",
  "Feature Story",
  "Cultural Report",
  "Economic Analysis",
  "Community Update",
  "Event Coverage",
  "Interview",
  "Investigation",
];

const priorities = [
  { value: "urgent", label: "Urgent", color: "destructive" },
  { value: "high", label: "High", color: "default" },
  { value: "medium", label: "Medium", color: "secondary" },
  { value: "low", label: "Low", color: "outline" },
];

function CorrespondentsCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCorrespondent, setSelectedCorrespondent] = useState<any>(null);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [createCorrespondentDialogOpen, setCreateCorrespondentDialogOpen] = useState(false);
  const [createReportDialogOpen, setCreateReportDialogOpen] = useState(false);
  const [editCorrespondentDialogOpen, setEditCorrespondentDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const correspondents = [
    {
      id: 1,
      name: "Amara Okafor",
      email: "amara.okafor@myblak.com",
      location: "Lagos, Nigeria",
      expertise: "Political Affairs",
      status: "active",
      paymentRate: 150,
      totalReports: 23,
      totalEarnings: 3450,
      joinedAt: "2024-01-15",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Kwame Asante",
      email: "kwame.asante@myblak.com",
      location: "Accra, Ghana",
      expertise: "Economic Development",
      status: "active",
      paymentRate: 130,
      totalReports: 18,
      totalEarnings: 2340,
      joinedAt: "2024-02-03",
      rating: 4.6,
    },
    {
      id: 3,
      name: "Fatima Hassan",
      email: "fatima.hassan@myblak.com",
      location: "Cairo, Egypt",
      expertise: "Cultural Events",
      status: "pending",
      paymentRate: 120,
      totalReports: 8,
      totalEarnings: 960,
      joinedAt: "2024-02-20",
      rating: 4.4,
    },
  ];

  const reports = [
    {
      id: 1,
      title: "Lagos Tech Innovation Hub Opens",
      location: "Lagos, Nigeria",
      category: "Breaking News",
      correspondentId: 1,
      correspondentName: "Amara Okafor",
      priority: "high",
      status: "published",
      publishedAt: "2024-03-01",
      views: 1247,
      earnings: 150,
    },
    {
      id: 2,
      title: "Ghana's New Economic Policy Impact",
      location: "Accra, Ghana",
      category: "Economic Analysis",
      correspondentId: 2,
      correspondentName: "Kwame Asante",
      priority: "medium",
      status: "review",
      submittedAt: "2024-03-02",
      views: 0,
      earnings: 0,
    },
    {
      id: 3,
      title: "Traditional Festival Celebration",
      location: "Cairo, Egypt",
      category: "Cultural Report",
      correspondentId: 3,
      correspondentName: "Fatima Hassan",
      priority: "low",
      status: "draft",
      submittedAt: "2024-03-03",
      views: 0,
      earnings: 0,
    },
  ];

  const stats = {
    totalCorrespondents: correspondents.length,
    activeCorrespondents: correspondents.filter(c => c.status === 'active').length,
    totalReports: reports.length,
    totalEarnings: correspondents.reduce((sum, c) => sum + c.totalEarnings, 0),
  };

  // Create correspondent mutation
  const createCorrespondentMutation = useMutation({
    mutationFn: async (data: CorrespondentForm) => {
      return apiRequest("POST", "/api/admin/correspondents", {
        ...data,
        paymentRate: parseFloat(data.paymentRate),
      });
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

  // Create report mutation
  const createReportMutation = useMutation({
    mutationFn: async (data: ReportForm) => {
      return apiRequest("POST", "/api/admin/reports", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Report created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/reports'] });
      setCreateReportDialogOpen(false);
      reportForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create report",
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
      biography: "",
      paymentRate: "",
      status: "pending",
    },
  });

  const reportForm = useForm<ReportForm>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      title: "",
      location: "",
      category: "",
      content: "",
      correspondentId: "",
      priority: "medium",
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Correspondents CMS</h1>
          <p className="text-muted-foreground">
            Manage correspondents, reports, and community content
          </p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={createReportDialogOpen} onOpenChange={setCreateReportDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Report
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Report</DialogTitle>
                <DialogDescription>
                  Add a new report from correspondents
                </DialogDescription>
              </DialogHeader>
              <Form {...reportForm}>
                <form onSubmit={reportForm.handleSubmit((data) => createReportMutation.mutate(data))} className="space-y-4">
                  <FormField
                    control={reportForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Report Title</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={reportForm.control}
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
                      control={reportForm.control}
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
                              {reportCategories.map((category) => (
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
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={reportForm.control}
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
                                  {correspondent.name} - {correspondent.location}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={reportForm.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Priority</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select priority" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {priorities.map((priority) => (
                                <SelectItem key={priority.value} value={priority.value}>
                                  {priority.label}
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
                    control={reportForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Report Content</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={6} placeholder="Enter report content..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateReportDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createReportMutation.isPending}>
                      {createReportMutation.isPending ? "Creating..." : "Create Report"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          <Dialog open={createCorrespondentDialogOpen} onOpenChange={setCreateCorrespondentDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Correspondent
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Correspondent</DialogTitle>
                <DialogDescription>
                  Register a new correspondent for the platform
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
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input {...field} />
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
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} />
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
                          <FormLabel>Expertise Area</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select expertise" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {expertiseAreas.map((area) => (
                                <SelectItem key={area} value={area}>
                                  {area}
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
                    control={correspondentForm.control}
                    name="biography"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Biography</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} placeholder="Brief professional background..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={correspondentForm.control}
                      name="paymentRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Rate (USD per report)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} placeholder="150" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={correspondentForm.control}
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
                              <SelectItem value="active">Active</SelectItem>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateCorrespondentDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createCorrespondentMutation.isPending}>
                      {createCorrespondentMutation.isPending ? "Creating..." : "Add Correspondent"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Correspondents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCorrespondents}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeCorrespondents} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReports}</div>
            <p className="text-xs text-muted-foreground">
              Published content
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
              Correspondent payments
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(correspondents.reduce((sum, c) => sum + c.rating, 0) / correspondents.length).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">
              Quality score
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="correspondents" className="w-full">
        <TabsList>
          <TabsTrigger value="correspondents">Correspondents</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="correspondents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Correspondent Management</CardTitle>
              <CardDescription>
                Manage correspondents and their performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Correspondent</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Expertise</TableHead>
                    <TableHead>Reports</TableHead>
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
                      <TableCell>{correspondent.totalReports}</TableCell>
                      <TableCell>${correspondent.totalEarnings}</TableCell>
                      <TableCell>{correspondent.rating}</TableCell>
                      <TableCell>
                        <Badge variant={
                          correspondent.status === 'active' ? 'default' :
                          correspondent.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {correspondent.status}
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

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Management</CardTitle>
              <CardDescription>
                Review and manage correspondent reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Correspondent</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{report.title}</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <MapPin className="mr-1 h-3 w-3" />
                            {report.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{report.correspondentName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          priorities.find(p => p.value === report.priority)?.color as any
                        }>
                          {priorities.find(p => p.value === report.priority)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          report.status === 'published' ? 'default' :
                          report.status === 'review' ? 'secondary' : 'outline'
                        }>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{report.views}</TableCell>
                      <TableCell>${report.earnings}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <CheckCircle className="h-4 w-4" />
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
              <div className="space-y-4">
                {correspondents.map((correspondent) => (
                  <div key={correspondent.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">{correspondent.name}</h4>
                        <p className="text-sm text-muted-foreground">{correspondent.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${correspondent.totalEarnings}</div>
                        <div className="text-sm text-muted-foreground">
                          {correspondent.totalReports} reports @ ${correspondent.paymentRate}/report
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex justify-between items-center">
                      <Badge variant="outline">Rate: ${correspondent.paymentRate}/report</Badge>
                      <Button variant="outline" size="sm">
                        <DollarSign className="mr-1 h-3 w-3" />
                        Process Payment
                      </Button>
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
                <CardTitle>Top Performing Correspondents</CardTitle>
                <CardDescription>Based on reports and ratings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {correspondents
                    .sort((a, b) => b.totalReports - a.totalReports)
                    .map((correspondent) => (
                      <div key={correspondent.id} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{correspondent.name}</span>
                          <div className="text-sm text-muted-foreground">{correspondent.location}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{correspondent.totalReports} reports</Badge>
                          <div className="text-sm text-muted-foreground">Rating: {correspondent.rating}</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Report Categories</CardTitle>
                <CardDescription>Distribution by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    reports.reduce((acc: any, report) => {
                      acc[report.category] = (acc[report.category] || 0) + 1;
                      return acc;
                    }, {})
                  ).map(([category, count]) => (
                    <div key={category} className="flex justify-between items-center">
                      <span className="font-medium">{category}</span>
                      <Badge variant="outline">{count} reports</Badge>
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

export default CorrespondentsCms;