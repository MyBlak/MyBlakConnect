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
  MessageSquare,
  Heart,
  Flag,
  Shield,
  Eye,
  Plus,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  AlertTriangle,
} from "lucide-react";

const postModerationSchema = z.object({
  action: z.string().min(1, "Action is required"),
  reason: z.string().min(10, "Reason must be at least 10 characters"),
  notes: z.string().optional(),
});

const userModerationSchema = z.object({
  action: z.string().min(1, "Action is required"),
  duration: z.string().optional(),
  reason: z.string().min(10, "Reason must be at least 10 characters"),
  notes: z.string().optional(),
});

type PostModerationForm = z.infer<typeof postModerationSchema>;
type UserModerationForm = z.infer<typeof userModerationSchema>;

function CommunityManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [postModerationDialogOpen, setPostModerationDialogOpen] = useState(false);
  const [userModerationDialogOpen, setUserModerationDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const posts = [
    {
      id: 1,
      content: "Sharing photos from the beautiful Osun Sacred Grove festival! The traditional ceremonies were breathtaking. 🌳✨ #YorubaCulture #OsunFestival",
      author: "Amara Okonkwo",
      authorEmail: "amara@example.com",
      culturalTag: "Yoruba",
      location: "Osogbo, Nigeria",
      likes: 124,
      comments: 18,
      reports: 0,
      status: "published",
      createdAt: "2024-03-15T10:30:00Z",
      isVerified: true,
    },
    {
      id: 2,
      content: "Looking for authentic Kente cloth patterns for my research project. Any recommendations for verified artisans? #AkanHeritage #Research",
      author: "Dr. Sarah Mitchell",
      authorEmail: "sarah@university.edu",
      culturalTag: "Akan",
      location: "Accra, Ghana",
      likes: 67,
      comments: 23,
      reports: 0,
      status: "published",
      createdAt: "2024-03-14T15:45:00Z",
      isVerified: false,
    },
    {
      id: 3,
      content: "This post contains inappropriate content that violates community guidelines regarding respectful cultural representation.",
      author: "Anonymous User",
      authorEmail: "user123@email.com",
      culturalTag: "General",
      location: "Unknown",
      likes: 2,
      comments: 5,
      reports: 12,
      status: "flagged",
      createdAt: "2024-03-13T09:15:00Z",
      isVerified: false,
    },
    {
      id: 4,
      content: "Excited to share my grandmother's traditional Injera recipe! This Ethiopian bread has been passed down through generations. Who wants to try making it?",
      author: "Meron Tadesse",
      authorEmail: "meron@example.com",
      culturalTag: "Ethiopian",
      location: "Addis Ababa, Ethiopia",
      likes: 89,
      comments: 31,
      reports: 1,
      status: "under_review",
      createdAt: "2024-03-12T18:20:00Z",
      isVerified: true,
    },
  ];

  const users = [
    {
      id: 1,
      name: "Amara Okonkwo",
      email: "amara@example.com",
      joinDate: "2024-01-15",
      postsCount: 45,
      followersCount: 892,
      status: "active",
      isVerified: true,
      warningsCount: 0,
      lastActive: "2024-03-15T12:00:00Z",
    },
    {
      id: 2,
      name: "Dr. Sarah Mitchell",
      email: "sarah@university.edu",
      joinDate: "2024-02-03",
      postsCount: 23,
      followersCount: 156,
      status: "active",
      isVerified: false,
      warningsCount: 0,
      lastActive: "2024-03-14T16:30:00Z",
    },
    {
      id: 3,
      name: "Anonymous User",
      email: "user123@email.com",
      joinDate: "2024-03-10",
      postsCount: 8,
      followersCount: 12,
      status: "warned",
      isVerified: false,
      warningsCount: 2,
      lastActive: "2024-03-13T10:00:00Z",
    },
    {
      id: 4,
      name: "Meron Tadesse",
      email: "meron@example.com",
      joinDate: "2023-12-20",
      postsCount: 67,
      followersCount: 234,
      status: "active",
      isVerified: true,
      warningsCount: 0,
      lastActive: "2024-03-12T19:00:00Z",
    },
  ];

  const reports = [
    {
      id: 1,
      type: "post",
      targetId: 3,
      reportedBy: "user456@email.com",
      reason: "Inappropriate content",
      description: "This post contains disrespectful comments about traditional practices",
      status: "pending",
      createdAt: "2024-03-13T11:30:00Z",
    },
    {
      id: 2,
      type: "user",
      targetId: 3,
      reportedBy: "amara@example.com",
      reason: "Harassment",
      description: "User has been sending inappropriate direct messages",
      status: "investigating",
      createdAt: "2024-03-13T14:15:00Z",
    },
    {
      id: 3,
      type: "post",
      targetId: 4,
      reportedBy: "reporter@email.com",
      reason: "Spam",
      description: "Promotional content disguised as cultural sharing",
      status: "resolved",
      createdAt: "2024-03-12T20:00:00Z",
    },
  ];

  const stats = {
    totalPosts: posts.length,
    flaggedPosts: posts.filter(p => p.status === 'flagged').length,
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalReports: reports.length,
    pendingReports: reports.filter(r => r.status === 'pending').length,
  };

  // Post moderation mutation
  const moderatePostMutation = useMutation({
    mutationFn: async ({ postId, data }: { postId: string; data: PostModerationForm }) => {
      return apiRequest("POST", `/api/admin/moderate/post/${postId}`, data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Post moderation action completed",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/posts'] });
      setPostModerationDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to moderate post",
        variant: "destructive",
      });
    },
  });

  // User moderation mutation
  const moderateUserMutation = useMutation({
    mutationFn: async ({ userId, data }: { userId: string; data: UserModerationForm }) => {
      return apiRequest("POST", `/api/admin/moderate/user/${userId}`, data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "User moderation action completed",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      setUserModerationDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to moderate user",
        variant: "destructive",
      });
    },
  });

  // Forms
  const postModerationForm = useForm<PostModerationForm>({
    resolver: zodResolver(postModerationSchema),
    defaultValues: {
      action: "",
      reason: "",
      notes: "",
    },
  });

  const userModerationForm = useForm<UserModerationForm>({
    resolver: zodResolver(userModerationSchema),
    defaultValues: {
      action: "",
      duration: "",
      reason: "",
      notes: "",
    },
  });

  const handleModeratePost = (post: any) => {
    setSelectedPost(post);
    setPostModerationDialogOpen(true);
  };

  const handleModerateUser = (user: any) => {
    setSelectedUser(user);
    setUserModerationDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Manager</h1>
          <p className="text-muted-foreground">
            Moderate community content and manage user interactions
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPosts}</div>
            <p className="text-xs text-muted-foreground">
              Community content
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Flagged Posts</CardTitle>
            <Flag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.flaggedPosts}</div>
            <p className="text-xs text-muted-foreground">
              Needs attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Community members
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeUsers}</div>
            <p className="text-xs text-muted-foreground">
              Good standing
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReports}</div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.pendingReports}</div>
            <p className="text-xs text-muted-foreground">
              Requires review
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Post Moderation</CardTitle>
              <CardDescription>
                Review and moderate community posts for content guidelines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Content</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Cultural Tag</TableHead>
                    <TableHead>Engagement</TableHead>
                    <TableHead>Reports</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell className="max-w-md">
                        <div>
                          <p className="text-sm line-clamp-2">{post.content}</p>
                          <div className="text-xs text-muted-foreground mt-1">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium flex items-center">
                            {post.author}
                            {post.isVerified && (
                              <UserCheck className="ml-1 h-3 w-3 text-blue-500" />
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">{post.location}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{post.culturalTag}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="flex items-center">
                            <Heart className="mr-1 h-3 w-3" />
                            {post.likes}
                          </div>
                          <div className="flex items-center">
                            <MessageSquare className="mr-1 h-3 w-3" />
                            {post.comments}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={post.reports > 0 ? "destructive" : "secondary"}>
                          {post.reports}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          post.status === 'published' ? 'default' :
                          post.status === 'flagged' ? 'destructive' :
                          post.status === 'under_review' ? 'secondary' : 'outline'
                        }>
                          {post.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleModeratePost(post)}>
                            <Shield className="h-4 w-4" />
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

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage community members and their account status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Warnings</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium flex items-center">
                            {user.name}
                            {user.isVerified && (
                              <UserCheck className="ml-1 h-3 w-3 text-blue-500" />
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(user.joinDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{user.postsCount} posts</div>
                          <div>{user.followersCount} followers</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.warningsCount > 0 ? "destructive" : "secondary"}>
                          {user.warningsCount}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          user.status === 'active' ? 'default' :
                          user.status === 'warned' ? 'secondary' :
                          user.status === 'suspended' ? 'destructive' : 'outline'
                        }>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(user.lastActive).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleModerateUser(user)}>
                            <Shield className="h-4 w-4" />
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
              <CardTitle>Community Reports</CardTitle>
              <CardDescription>
                Review and resolve community reports and violations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Reported By</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>
                        <Badge variant="outline">{report.type}</Badge>
                      </TableCell>
                      <TableCell>{report.reportedBy}</TableCell>
                      <TableCell>{report.reason}</TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{report.description}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          report.status === 'resolved' ? 'default' :
                          report.status === 'investigating' ? 'secondary' : 'destructive'
                        }>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(report.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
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

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Community Analytics</CardTitle>
              <CardDescription>
                Community engagement and moderation insights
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

      {/* Post Moderation Dialog */}
      <Dialog open={postModerationDialogOpen} onOpenChange={setPostModerationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Moderate Post</DialogTitle>
            <DialogDescription>
              Take moderation action on this community post
            </DialogDescription>
          </DialogHeader>
          {selectedPost && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm">{selectedPost.content}</p>
                <div className="text-xs text-muted-foreground mt-2">
                  By {selectedPost.author} • {selectedPost.reports} reports
                </div>
              </div>
              <Form {...postModerationForm}>
                <form onSubmit={postModerationForm.handleSubmit((data) => 
                  moderatePostMutation.mutate({ postId: selectedPost.id.toString(), data })
                )} className="space-y-4">
                  <FormField
                    control={postModerationForm.control}
                    name="action"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Action</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select action" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="approve">Approve</SelectItem>
                            <SelectItem value="hide">Hide</SelectItem>
                            <SelectItem value="remove">Remove</SelectItem>
                            <SelectItem value="warn_author">Warn Author</SelectItem>
                            <SelectItem value="flag_review">Flag for Review</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={postModerationForm.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reason</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Explain the reason for this action..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={postModerationForm.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Internal Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Add internal notes..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setPostModerationDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={moderatePostMutation.isPending}>
                      {moderatePostMutation.isPending ? "Processing..." : "Apply Action"}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* User Moderation Dialog */}
      <Dialog open={userModerationDialogOpen} onOpenChange={setUserModerationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Moderate User</DialogTitle>
            <DialogDescription>
              Take moderation action on this community member
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium">{selectedUser.name}</div>
                <div className="text-sm text-muted-foreground">{selectedUser.email}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {selectedUser.postsCount} posts • {selectedUser.warningsCount} warnings
                </div>
              </div>
              <Form {...userModerationForm}>
                <form onSubmit={userModerationForm.handleSubmit((data) => 
                  moderateUserMutation.mutate({ userId: selectedUser.id.toString(), data })
                )} className="space-y-4">
                  <FormField
                    control={userModerationForm.control}
                    name="action"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Action</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select action" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="warn">Send Warning</SelectItem>
                            <SelectItem value="suspend">Suspend Account</SelectItem>
                            <SelectItem value="restrict">Restrict Posting</SelectItem>
                            <SelectItem value="verify">Verify Account</SelectItem>
                            <SelectItem value="clear_warnings">Clear Warnings</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userModerationForm.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duration (if applicable)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select duration" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1day">1 Day</SelectItem>
                            <SelectItem value="3days">3 Days</SelectItem>
                            <SelectItem value="1week">1 Week</SelectItem>
                            <SelectItem value="2weeks">2 Weeks</SelectItem>
                            <SelectItem value="1month">1 Month</SelectItem>
                            <SelectItem value="permanent">Permanent</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userModerationForm.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reason</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Explain the reason for this action..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={userModerationForm.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Internal Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Add internal notes..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setUserModerationDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={moderateUserMutation.isPending}>
                      {moderateUserMutation.isPending ? "Processing..." : "Apply Action"}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CommunityManager;