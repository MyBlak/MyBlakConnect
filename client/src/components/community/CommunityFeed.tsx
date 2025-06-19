import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus, 
  Image as ImageIcon, 
  Video, 
  MapPin,
  Clock,
  MoreHorizontal,
  Send,
  User,
  Camera
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Post {
  id: string;
  authorId: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  tags: string[];
  culturalContext?: string;
  location?: string;
  isHighlight: boolean;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  authorName: string;
  authorEmail: string;
  authorProfileImage?: string;
}

interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  parentId?: string;
  likesCount: number;
  createdAt: string;
  authorName: string;
  authorEmail: string;
  authorProfileImage?: string;
}

interface CommunityFeedProps {
  isAuthenticated: boolean;
  user?: any;
}

export default function CommunityFeed({ isAuthenticated, user }: CommunityFeedProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    content: "",
    culturalContext: "",
    location: "",
    tags: ""
  });
  const [newComment, setNewComment] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for demonstration since we don't have real posts yet
  const mockPosts: Post[] = [
    {
      id: "1",
      authorId: "1",
      content: "Just celebrated my grandmother's 90th birthday with traditional Yoruba ceremonies. The wisdom she shared about our ancestral traditions was incredible. We danced to the rhythm of talking drums and shared stories that have been passed down for generations.",
      tags: ["yoruba", "tradition", "family", "ceremony"],
      culturalContext: "Yoruba traditions",
      location: "Lagos, Nigeria",
      isHighlight: true,
      likesCount: 45,
      commentsCount: 12,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      authorName: "Adunni Olatunji",
      authorEmail: "adunni@example.com",
      authorProfileImage: "/api/placeholder/40/40"
    },
    {
      id: "2", 
      authorId: "2",
      content: "Learning to make injera bread from my Ethiopian neighbor. The fermentation process takes 3 days but the result is amazing! There's something special about sharing food traditions across cultures.",
      tags: ["ethiopian", "food", "culture", "learning"],
      culturalContext: "Ethiopian cuisine",
      location: "Toronto, Canada",
      isHighlight: true,
      likesCount: 32,
      commentsCount: 8,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      authorName: "Kofi Asante",
      authorEmail: "kofi@example.com",
      authorProfileImage: "/api/placeholder/40/40"
    },
    {
      id: "3",
      authorId: "3", 
      content: "Attended a powerful spoken word event celebrating African literature tonight. The poetry about the diaspora experience really moved me. Art truly connects us across continents.",
      tags: ["poetry", "literature", "diaspora", "art"],
      culturalContext: "African literature",
      location: "London, UK",
      isHighlight: false,
      likesCount: 28,
      commentsCount: 6,
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      authorName: "Amara Diallo",
      authorEmail: "amara@example.com",
      authorProfileImage: "/api/placeholder/40/40"
    }
  ];

  // Use mock data for now, replace with actual API call later
  const posts = mockPosts.filter(post => !isAuthenticated ? post.isHighlight : true);
  const isLoading = false;

  // Mock comments
  const mockComments: Comment[] = [
    {
      id: "1",
      postId: "1",
      authorId: "4",
      content: "This is beautiful! My grandmother shared similar wisdom with me about our Igbo traditions.",
      likesCount: 5,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      authorName: "Chioma Okeke",
      authorEmail: "chioma@example.com",
      authorProfileImage: "/api/placeholder/40/40"
    },
    {
      id: "2",
      postId: "1", 
      authorId: "5",
      content: "The talking drums are such an important part of our heritage. Thank you for keeping these traditions alive!",
      likesCount: 3,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      authorName: "Kwame Nkrumah",
      authorEmail: "kwame@example.com",
      authorProfileImage: "/api/placeholder/40/40"
    }
  ];

  const comments = mockComments.filter(comment => comment.postId === selectedPost?.id);

  const createPostMutation = useMutation({
    mutationFn: async (data: any) => apiRequest("POST", "/api/posts", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Success",
        description: "Post created successfully",
      });
      setIsCreateDialogOpen(false);
      setNewPost({ content: "", culturalContext: "", location: "", tags: "" });
    },
    onError: () => {
      toast({
        title: "Error", 
        description: "Failed to create post",
        variant: "destructive",
      });
    },
  });

  const createCommentMutation = useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }) =>
      apiRequest("POST", `/api/posts/${postId}/comments`, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts", selectedPost?.id, "comments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      setNewComment("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add comment",
        variant: "destructive",
      });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: string) => apiRequest("POST", `/api/posts/${postId}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = newPost.tags.split(',').map(tag => tag.trim()).filter(Boolean);
    createPostMutation.mutate({ ...newPost, tags });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPost && newComment.trim()) {
      createCommentMutation.mutate({ postId: selectedPost.id, content: newComment });
    }
  };

  const handleLikePost = (postId: string) => {
    if (isAuthenticated) {
      likePostMutation.mutate(postId);
    } else {
      toast({
        title: "Sign in required",
        description: "Please sign in to interact with posts",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Create Post Section - Only for authenticated users */}
      {isAuthenticated && (
        <Card className="border-amber-200 dark:border-amber-800">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={user?.profileImageUrl} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full text-left justify-start bg-muted/50 hover:bg-muted"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Share your African culture story...
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Share with MyBlak Community</DialogTitle>
                      <DialogDescription>
                        Share your cultural experiences, traditions, and stories with the community
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreatePost} className="space-y-4">
                      <Textarea
                        placeholder="What's on your mind? Share your cultural story..."
                        value={newPost.content}
                        onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                        rows={4}
                        required
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Cultural context (e.g., Yoruba tradition)"
                          value={newPost.culturalContext}
                          onChange={(e) => setNewPost(prev => ({ ...prev, culturalContext: e.target.value }))}
                        />
                        <Input
                          placeholder="Location (e.g., Lagos, Nigeria)"
                          value={newPost.location}
                          onChange={(e) => setNewPost(prev => ({ ...prev, location: e.target.value }))}
                        />
                      </div>
                      <Input
                        placeholder="Tags (comma-separated, e.g., tradition, food, music)"
                        value={newPost.tags}
                        onChange={(e) => setNewPost(prev => ({ ...prev, tags: e.target.value }))}
                      />
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Camera className="h-4 w-4" />
                        <span>Media upload coming soon</span>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createPostMutation.isPending}>
                          Share Post
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
        </Card>
      )}

      {/* Posts Feed */}
      <div className="space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                    <div className="h-3 bg-gray-200 rounded w-24"></div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          posts?.map((post: Post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={post.authorProfileImage} />
                        <AvatarFallback>
                          {post.authorName?.charAt(0) || <User className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{post.authorName}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{formatDistanceToNow(new Date(post.createdAt))} ago</span>
                          {post.location && (
                            <>
                              <span>•</span>
                              <MapPin className="h-3 w-3" />
                              <span>{post.location}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {post.isHighlight && (
                      <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed">{post.content}</p>
                  
                  {post.culturalContext && (
                    <Badge variant="outline" className="text-purple-600 border-purple-200">
                      {post.culturalContext}
                    </Badge>
                  )}

                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {post.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLikePost(post.id)}
                        className="text-muted-foreground hover:text-red-500"
                      >
                        <Heart className="h-4 w-4 mr-1" />
                        {post.likesCount}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedPost(post)}
                        className="text-muted-foreground hover:text-blue-500"
                      >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {post.commentsCount}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-green-500"
                      >
                        <Share2 className="h-4 w-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {!isAuthenticated && (
        <Card className="border-amber-200 dark:border-amber-800 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">Join the MyBlak Community</h3>
            <p className="text-muted-foreground mb-4">
              Sign in to share your cultural stories, connect with others, and interact with posts
            </p>
            <Button className="bg-amber-600 hover:bg-amber-700">
              Sign In to Join
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Comments Modal */}
      <AnimatePresence>
        {selectedPost && (
          <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Comments</DialogTitle>
                <DialogDescription>
                  Join the conversation about {selectedPost.authorName}'s post
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Original Post */}
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src={selectedPost.authorProfileImage} />
                      <AvatarFallback>
                        {selectedPost.authorName?.charAt(0) || <User className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{selectedPost.authorName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(selectedPost.createdAt))} ago
                      </p>
                    </div>
                  </div>
                  <p className="text-sm">{selectedPost.content}</p>
                </div>

                {/* Add Comment Form - Only for authenticated users */}
                {isAuthenticated && (
                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <Avatar className="flex-shrink-0">
                      <AvatarImage src={user?.profileImageUrl} />
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex gap-2">
                      <Input
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="flex-1"
                      />
                      <Button 
                        type="submit" 
                        size="sm" 
                        disabled={!newComment.trim() || createCommentMutation.isPending}
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                )}

                {/* Comments List */}
                <div className="space-y-3">
                  {comments?.map((comment: Comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="flex-shrink-0">
                        <AvatarImage src={comment.authorProfileImage} />
                        <AvatarFallback>
                          {comment.authorName?.charAt(0) || <User className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-muted p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">{comment.authorName}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(new Date(comment.createdAt))} ago
                            </span>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Button variant="ghost" size="sm" className="text-xs">
                            <Heart className="h-3 w-3 mr-1" />
                            {comment.likesCount}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-xs">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
}