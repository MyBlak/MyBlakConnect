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
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  Flag,
  Shield,
  Star,
} from "lucide-react";

const postSchema = z.object({
  content: z.string().min(1, "Content is required"),
  isHighlight: z.boolean().default(false),
  culturalTags: z.string().optional(),
});

type PostForm = z.infer<typeof postSchema>;

function CommunityManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [createPostDialogOpen, setCreatePostDialogOpen] = useState(false);
  const [editPostDialogOpen, setEditPostDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const posts = [
    {
      id: 1,
      content: "Just attended the most beautiful traditional wedding ceremony in Lagos! The blend of Yoruba customs with modern elements was breathtaking.",
      authorName: "Amara Okafor",
      authorEmail: "amara@example.com",
      culturalTags: ["Yoruba", "Wedding", "Tradition"],
      likes: 45,
      comments: 12,
      isHighlight: true,
      createdAt: "2024-03-01T10:00:00Z",
      isReported: false,
    },
    {
      id: 2,
      content: "Learning Swahili has opened up so many connections with East African culture. The language learning platform here is amazing!",
      authorName: "David Kimani",
      authorEmail: "david@example.com",
      culturalTags: ["Swahili", "Language", "Education"],
      likes: 32,
      comments: 8,
      isHighlight: false,
      createdAt: "2024-03-02T14:30:00Z",
      isReported: false,
    },
    {
      id: 3,
      content: "Inappropriate content that needs moderation...",
      authorName: "Spam User",
      authorEmail: "spam@example.com",
      culturalTags: [],
      likes: 2,
      comments: 1,
      isHighlight: false,
      createdAt: "2024-03-03T09:15:00Z",
      isReported: true,
    },
  ];

  const users = [
    {
      id: 1,
      name: "Amara Okafor",
      email: "amara@example.com",
      culturalBackground: "Yoruba",
      joinedAt: "2024-01-15",
      postsCount: 23,
      followersCount: 156,
      followingCount: 89,
      reputation: 4.8,
      isActive: true,
      isModerator: false,
    },
    {
      id: 2,
      name: "David Kimani",
      email: "david@example.com",
      culturalBackground: "Kikuyu",
      joinedAt: "2024-02-03",
      postsCount: 15,
      followersCount: 98,
      followingCount: 67,
      reputation: 4.5,
      isActive: true,
      isModerator: true,
    },
    {
      id: 3,
      name: "Fatima Hassan",
      email: "fatima@example.com",
      culturalBackground: "Arab",
      joinedAt: "2024-02-20",
      postsCount: 8,
      followersCount: 45,
      followingCount: 34,
      reputation: 4.2,
      isActive: true,
      isModerator: false,
    },
  ];

  const reports = [
    {
      id: 1,
      postId: 3,
      reporterName: "Amara Okafor",
      reason: "Inappropriate content",
      description: "This post contains spam and irrelevant content",
      status: "pending",
      createdAt: "2024-03-03T10:00:00Z",
    },
  ];

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.isActive).length,
    totalPosts: posts.length,
    totalReports: reports.length,
    avgEngagement: posts.reduce((sum, p) => sum + p.likes + p.comments, 0) / posts.length,
  };

  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: async (data: PostForm) => {
      return apiRequest("POST", "/api/admin/community/posts", {
        ...data,
        culturalTags: data.culturalTags ? data.culturalTags.split(',').map(tag => tag.trim()) : [],
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Post created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/community/posts'] });
      setCreatePostDialogOpen(false);
      postForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create post",
        variant: "destructive",
      });
    },
  });

  // Moderate post mutation
  const moderatePostMutation = useMutation({
    mutationFn: async ({ postId, action }: { postId: string; action: string }) => {
      return apiRequest("POST", `/api/admin/community/posts/${postId}/moderate`, { action });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Post moderated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/community/posts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to moderate post",
        variant: "destructive",
      });
    },
  });

  // Forms
  const postForm = useForm<PostForm>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
      isHighlight: false,
      culturalTags: "",
    },
  });

  const handleModeratePost = (postId: string, action: string) => {
    moderatePostMutation.mutate({ postId, action });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Manager</h1>
          <p className="text-muted-foreground">
            Manage community content, users, and moderation
          </p>
        </div>
        <Dialog open={createPostDialogOpen} onOpenChange={setCreatePostDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Community Post</DialogTitle>
              <DialogDescription>
                Create a featured post for the community
              </DialogDescription>
            </DialogHeader>
            <Form {...postForm}>
              <form onSubmit={postForm.handleSubmit((data) => createPostMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={postForm.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Post Content</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} placeholder="Share something with the community..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={postForm.control}
                  name="culturalTags"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cultural Tags (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Yoruba, Traditional, Festival (comma-separated)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={postForm.control}
                  name="isHighlight"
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
                        <FormLabel>Highlight this post</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Featured posts appear prominently in the community feed
                        </p>
                      </div>
                    </FormItem>
                  )}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setCreatePostDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createPostMutation.isPending}>
                    {createPostMutation.isPending ? "Creating..." : "Create Post"}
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
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeUsers} active
            </p>
          </CardContent>
        </Card>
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
            <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
            <Flag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReports}</div>
            <p className="text-xs text-muted-foreground">
              Needs moderation
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(stats.avgEngagement)}</div>
            <p className="text-xs text-muted-foreground">
              Likes + Comments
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
              <CardTitle>Post Management</CardTitle>
              <CardDescription>
                Manage community posts and content moderation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Post</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead>Engagement</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="text-sm">{post.content.slice(0, 100)}...</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{post.authorName}</div>
                          <div className="text-sm text-muted-foreground">{post.authorEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {post.culturalTags.map((tag) => (
                            <Badge key={tag} variant="outline" className="mr-1">
                              {tag}
                            </Badge>
                          ))}
                        </div>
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
                        <div className="space-y-1">
                          {post.isHighlight && (
                            <Badge variant="default">
                              <Star className="mr-1 h-3 w-3" />
                              Highlight
                            </Badge>
                          )}
                          {post.isReported && (
                            <Badge variant="destructive">
                              <Flag className="mr-1 h-3 w-3" />
                              Reported
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleModeratePost(post.id.toString(), 'approve')}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {post.isReported && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleModeratePost(post.id.toString(), 'approve')}
                              >
                                Approve
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleModeratePost(post.id.toString(), 'remove')}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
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
                Manage community members and moderators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Cultural Background</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Reputation</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                          <div className="text-xs text-muted-foreground">
                            Joined {new Date(user.joinedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.culturalBackground}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{user.postsCount} posts</div>
                          <div>{user.followersCount} followers</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="mr-1 h-3 w-3 text-yellow-500" />
                          {user.reputation}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.isModerator ? 'default' : 'secondary'}>
                          {user.isModerator ? 'Moderator' : 'Member'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.isActive ? 'default' : 'destructive'}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Shield className="h-4 w-4" />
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
              <CardTitle>Moderation Reports</CardTitle>
              <CardDescription>
                Review and handle community reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Reporter</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">Post #{report.postId}</div>
                          <div className="text-sm text-muted-foreground">
                            {report.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{report.reporterName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.reason}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          report.status === 'pending' ? 'secondary' :
                          report.status === 'resolved' ? 'default' : 'destructive'
                        }>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(report.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            Review
                          </Button>
                          <Button variant="outline" size="sm">
                            Resolve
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
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Top Contributors</CardTitle>
                <CardDescription>Most active community members</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users
                    .sort((a, b) => b.postsCount - a.postsCount)
                    .map((user) => (
                      <div key={user.id} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{user.name}</span>
                          <div className="text-sm text-muted-foreground">{user.culturalBackground}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{user.postsCount} posts</Badge>
                          <div className="text-sm text-muted-foreground">
                            {user.followersCount} followers
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cultural Engagement</CardTitle>
                <CardDescription>Popular cultural topics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    posts.reduce((acc: any, post) => {
                      post.culturalTags.forEach(tag => {
                        acc[tag] = (acc[tag] || 0) + 1;
                      });
                      return acc;
                    }, {})
                  )
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .map(([tag, count]) => (
                      <div key={tag} className="flex justify-between items-center">
                        <span className="font-medium">{tag}</span>
                        <Badge variant="outline">{count} posts</Badge>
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

export default CommunityManager;