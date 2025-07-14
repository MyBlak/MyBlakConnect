import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  PlusCircle,
  FileText,
  Video,
  Image,
  Mic,
  DollarSign,
  Eye,
  Clock,
  MapPin,
  Tag,
  TrendingUp,
  Send,
  CheckCircle,
  XCircle,
} from "lucide-react";

const submissionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  submissionType: z.string().min(1, "Submission type is required"),
  location: z.object({
    country: z.string().min(1, "Country is required"),
    region: z.string().optional(),
    city: z.string().optional(),
  }),
  tags: z.string().min(1, "At least one tag is required"),
  content: z.object({
    mediaUrls: z.array(z.string()).optional(),
    caption: z.string().optional(),
    transcript: z.string().optional(),
  }).optional(),
});

type SubmissionForm = z.infer<typeof submissionSchema>;

export default function CorrespondentPortal() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false);

  const form = useForm<SubmissionForm>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      title: "",
      description: "",
      submissionType: "",
      location: {
        country: "",
        region: "",
        city: "",
      },
      tags: "",
      content: {
        mediaUrls: [],
        caption: "",
        transcript: "",
      },
    },
  });

  // Fetch correspondent dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/correspondent/dashboard"],
    retry: false,
  });

  // Submit new content mutation
  const submitContentMutation = useMutation({
    mutationFn: async (data: SubmissionForm) => {
      const submissionData = {
        ...data,
        tags: data.tags.split(",").map(tag => tag.trim()),
      };
      return await apiRequest("POST", "/api/correspondent/submit", submissionData);
    },
    onSuccess: () => {
      toast({
        title: "Submission Successful",
        description: "Your content has been submitted for review.",
      });
      form.reset();
      setIsSubmissionOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/correspondent/dashboard"] });
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Failed to submit content",
        variant: "destructive",
      });
    },
  });

  const handleSubmitContent = (data: SubmissionForm) => {
    submitContentMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading correspondent portal...</p>
        </div>
      </div>
    );
  }

  const stats = dashboardData?.stats || {};
  const submissions = dashboardData?.submissions || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            Correspondent Portal
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Share authentic African stories, earn from your contributions, and connect communities across the diaspora
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
              <FileText className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-700">{stats.totalSubmissions || 0}</div>
              <p className="text-xs text-gray-600">All time submissions</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Published</CardTitle>
              <CheckCircle className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-700">{stats.publishedSubmissions || 0}</div>
              <p className="text-xs text-gray-600">Stories published</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-yellow-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-700">${stats.totalEarnings?.toFixed(2) || "0.00"}</div>
              <p className="text-xs text-gray-600">Lifetime earnings</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-700">{stats.totalViews?.toLocaleString() || 0}</div>
              <p className="text-xs text-gray-600">Story views</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="submissions" className="space-y-6">
          <div className="flex justify-between items-center">
            <TabsList className="bg-white/80 backdrop-blur-sm">
              <TabsTrigger value="submissions">My Submissions</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="earnings">Earnings</TabsTrigger>
              <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
            </TabsList>

            <Dialog open={isSubmissionOpen} onOpenChange={setIsSubmissionOpen}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  New Submission
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Submit New Content</DialogTitle>
                  <DialogDescription>
                    Share your story with the African diaspora community
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSubmitContent)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter story title..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe your story..."
                              className="min-h-[100px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="submissionType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Content Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select content type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="video">
                                <div className="flex items-center">
                                  <Video className="mr-2 h-4 w-4" />
                                  Video Report
                                </div>
                              </SelectItem>
                              <SelectItem value="article">
                                <div className="flex items-center">
                                  <FileText className="mr-2 h-4 w-4" />
                                  Written Article
                                </div>
                              </SelectItem>
                              <SelectItem value="audio">
                                <div className="flex items-center">
                                  <Mic className="mr-2 h-4 w-4" />
                                  Audio Report
                                </div>
                              </SelectItem>
                              <SelectItem value="photo_series">
                                <div className="flex items-center">
                                  <Image className="mr-2 h-4 w-4" />
                                  Photo Series
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="location.country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <FormControl>
                              <Input placeholder="Nigeria" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location.region"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region/State</FormLabel>
                            <FormControl>
                              <Input placeholder="Lagos" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location.city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input placeholder="Victoria Island" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="tags"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tags</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="culture, tradition, festival, community (comma-separated)" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end space-x-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsSubmissionOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={submitContentMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {submitContentMutation.isPending ? "Submitting..." : "Submit Content"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <TabsContent value="submissions" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Recent Submissions</CardTitle>
                <CardDescription>Track your content submissions and their status</CardDescription>
              </CardHeader>
              <CardContent>
                {submissions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p>No submissions yet. Start sharing your stories!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {submissions.map((submission: any) => (
                      <div key={submission.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-lg">{submission.title}</h3>
                            <p className="text-gray-600 text-sm">{submission.description}</p>
                          </div>
                          <div className="flex flex-col items-end space-y-2">
                            <Badge 
                              variant={
                                submission.status === 'published' ? 'default' :
                                submission.status === 'approved' ? 'secondary' :
                                submission.status === 'rejected' ? 'destructive' : 'outline'
                              }
                            >
                              {submission.status}
                            </Badge>
                            {submission.earnings > 0 && (
                              <div className="text-green-600 font-semibold">
                                ${parseFloat(submission.earnings).toFixed(2)}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {new Date(submission.createdAt).toLocaleDateString()}
                          </div>
                          {submission.location && (
                            <div className="flex items-center">
                              <MapPin className="mr-1 h-3 w-3" />
                              {submission.location.country}
                            </div>
                          )}
                          <div className="flex items-center">
                            <Eye className="mr-1 h-3 w-3" />
                            {submission.viewCount || 0} views
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assignments" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Available Assignments</CardTitle>
                <CardDescription>Special reporting opportunities from our editorial team</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <TrendingUp className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p>No assignments available at the moment.</p>
                  <p className="text-sm">Check back soon for reporting opportunities!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Earnings Overview</CardTitle>
                <CardDescription>Track your content monetization and payouts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <DollarSign className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p>Detailed earnings report coming soon!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guidelines" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Content Guidelines</CardTitle>
                <CardDescription>Best practices for creating engaging African diaspora content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Content Quality Standards</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    <li>Focus on authentic African and diaspora stories</li>
                    <li>Ensure cultural sensitivity and accuracy</li>
                    <li>Include proper attribution and sources</li>
                    <li>Use high-quality media when possible</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Earning Potential</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    <li>Published stories earn based on views and engagement</li>
                    <li>Premium tier correspondents get higher rates</li>
                    <li>Special assignments offer bonus compensation</li>
                    <li>Monthly payouts for verified correspondents</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Review Process</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    <li>Submissions reviewed within 48-72 hours</li>
                    <li>Editorial team ensures cultural authenticity</li>
                    <li>Feedback provided for rejected submissions</li>
                    <li>Appeals process available for disputed decisions</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}