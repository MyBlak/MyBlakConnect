import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Edit3, 
  Save, 
  Users, 
  Eye, 
  Clock, 
  Send, 
  MessageSquare,
  Bell,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Globe,
  Lock,
  Unlock,
  Calendar,
  Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";

interface ContentItem {
  id: string;
  title: string;
  content: string;
  type: 'story' | 'article' | 'media' | 'event';
  status: 'draft' | 'review' | 'published' | 'archived';
  author: string;
  lastModified: Date;
  publishedAt?: Date;
  culturalOrigin: string;
  tags: string[];
  isLive: boolean;
  collaborators: string[];
  views: number;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
}

interface RealTimeUpdate {
  id: string;
  contentId: string;
  type: 'edit' | 'comment' | 'status_change' | 'publish' | 'view';
  user: string;
  timestamp: Date;
  data: any;
}

interface CollaborationSession {
  contentId: string;
  activeUsers: {
    id: string;
    name: string;
    cursor?: { x: number; y: number };
    selection?: { start: number; end: number };
  }[];
}

export function RealTimeContentManager() {
  const { user } = useAuth();
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [realtimeUpdates, setRealtimeUpdates] = useState<RealTimeUpdate[]>([]);
  const [collaborationSession, setCollaborationSession] = useState<CollaborationSession | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [autoSave, setAutoSave] = useState(true);
  const [publishSchedule, setPublishSchedule] = useState<Date | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Sample content data
  useEffect(() => {
    const sampleContent: ContentItem[] = [
      {
        id: "1",
        title: "The Art of Kente Weaving: A Living Tradition",
        content: "Kente cloth, with its vibrant colors and intricate patterns, represents one of Africa's most celebrated textile traditions...",
        type: "story",
        status: "published",
        author: "Kwame Asante",
        lastModified: new Date(),
        publishedAt: new Date(Date.now() - 86400000),
        culturalOrigin: "Ashanti, Ghana",
        tags: ["kente", "weaving", "tradition", "ghana", "textiles"],
        isLive: true,
        collaborators: ["user1", "user2"],
        views: 1247,
        engagement: { likes: 89, comments: 23, shares: 15 }
      },
      {
        id: "2",
        title: "Griot Traditions: Preserving History Through Song",
        content: "In the heart of West Africa, griots have served as living libraries, preserving centuries of history through oral tradition...",
        type: "article",
        status: "review",
        author: "Fatima Diallo",
        lastModified: new Date(Date.now() - 3600000),
        culturalOrigin: "Mandinka, Mali",
        tags: ["griot", "music", "history", "mali", "oral tradition"],
        isLive: false,
        collaborators: ["user3"],
        views: 542,
        engagement: { likes: 34, comments: 8, shares: 6 }
      },
      {
        id: "3",
        title: "Maasai Coming of Age Ceremony",
        content: "The transition from childhood to adulthood in Maasai culture is marked by elaborate ceremonies that connect young people to their heritage...",
        type: "media",
        status: "draft",
        author: "John Kiplagat",
        lastModified: new Date(Date.now() - 7200000),
        culturalOrigin: "Maasai, Kenya",
        tags: ["maasai", "ceremony", "tradition", "kenya", "culture"],
        isLive: false,
        collaborators: [],
        views: 0,
        engagement: { likes: 0, comments: 0, shares: 0 }
      }
    ];
    setContentItems(sampleContent);
  }, []);

  // WebSocket connection for real-time updates
  useEffect(() => {
    // Simulate WebSocket connection
    const simulateWebSocket = () => {
      const interval = setInterval(() => {
        if (selectedContent && Math.random() > 0.7) {
          const updateTypes = ['edit', 'comment', 'view'] as const;
          const randomUpdate: RealTimeUpdate = {
            id: Date.now().toString(),
            contentId: selectedContent.id,
            type: updateTypes[Math.floor(Math.random() * updateTypes.length)],
            user: `User ${Math.floor(Math.random() * 10)}`,
            timestamp: new Date(),
            data: { message: "Real-time update received" }
          };
          
          setRealtimeUpdates(prev => [randomUpdate, ...prev.slice(0, 9)]);
          
          if (randomUpdate.type === 'view') {
            setContentItems(prev => prev.map(item => 
              item.id === selectedContent.id 
                ? { ...item, views: item.views + 1 }
                : item
            ));
          }
        }
      }, 3000);

      return () => clearInterval(interval);
    };

    const cleanup = simulateWebSocket();
    return cleanup;
  }, [selectedContent]);

  // Auto-save functionality
  useEffect(() => {
    if (autoSave && selectedContent && isEditing) {
      const saveTimer = setTimeout(() => {
        handleSave();
        addNotification("Content auto-saved");
      }, 2000);

      return () => clearTimeout(saveTimer);
    }
  }, [selectedContent?.content, autoSave, isEditing]);

  const addNotification = (message: string) => {
    setNotifications(prev => [message, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setNotifications(prev => prev.slice(0, -1));
    }, 5000);
  };

  const handleContentSelect = (content: ContentItem) => {
    setSelectedContent(content);
    setIsEditing(false);
    
    // Simulate joining collaboration session
    setCollaborationSession({
      contentId: content.id,
      activeUsers: [
        { id: "current", name: user?.email || "Current User" },
        ...content.collaborators.map((id, index) => ({
          id,
          name: `Collaborator ${index + 1}`,
          cursor: { x: Math.random() * 100, y: Math.random() * 100 }
        }))
      ]
    });
  };

  const handleEdit = () => {
    setIsEditing(true);
    addNotification("Editing mode enabled");
  };

  const handleSave = () => {
    if (selectedContent) {
      setContentItems(prev => prev.map(item => 
        item.id === selectedContent.id 
          ? { ...item, lastModified: new Date() }
          : item
      ));
      setIsEditing(false);
      addNotification("Content saved successfully");
    }
  };

  const handlePublish = () => {
    if (selectedContent) {
      setContentItems(prev => prev.map(item => 
        item.id === selectedContent.id 
          ? { 
              ...item, 
              status: 'published', 
              publishedAt: new Date(),
              isLive: true 
            }
          : item
      ));
      setSelectedContent(prev => prev ? { 
        ...prev, 
        status: 'published', 
        publishedAt: new Date(),
        isLive: true 
      } : null);
      addNotification("Content published and live!");
    }
  };

  const handleStatusChange = (newStatus: ContentItem['status']) => {
    if (selectedContent) {
      setContentItems(prev => prev.map(item => 
        item.id === selectedContent.id 
          ? { ...item, status: newStatus }
          : item
      ));
      setSelectedContent(prev => prev ? { ...prev, status: newStatus } : null);
      addNotification(`Status changed to ${newStatus}`);
    }
  };

  const getStatusColor = (status: ContentItem['status']) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'review': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'archived': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: ContentItem['type']) => {
    switch (type) {
      case 'story': return "📖";
      case 'article': return "📰";
      case 'media': return "🎥";
      case 'event': return "📅";
      default: return "📄";
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-white flex">
      {/* Content List Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-dark-brown">Content Manager</h2>
          <p className="text-sm text-gray-600">Real-time collaborative editing</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-3">
            {contentItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedContent?.id === item.id 
                    ? 'bg-burnt-orange/10 border-burnt-orange' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                onClick={() => handleContentSelect(item)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getTypeIcon(item.type)}</span>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                    {item.isLive && (
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.views} views
                  </div>
                </div>

                <h3 className="font-medium text-dark-brown text-sm leading-tight mb-1">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{item.author}</span>
                  <span>{item.lastModified.toLocaleTimeString()}</span>
                </div>

                {item.collaborators.length > 0 && (
                  <div className="flex items-center mt-2">
                    <Users className="w-3 h-3 text-gray-400 mr-1" />
                    <span className="text-xs text-gray-500">
                      {item.collaborators.length} collaborating
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="p-4 border-t border-gray-200">
          <AnimatePresence>
            {notifications.map((notification, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex items-center space-x-2 text-sm text-green-600 mb-2"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{notification}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Content Editor */}
      <div className="flex-1 flex flex-col">
        {selectedContent ? (
          <>
            {/* Editor Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h1 className="text-xl font-bold text-dark-brown">
                    {selectedContent.title}
                  </h1>
                  <Badge className={getStatusColor(selectedContent.status)}>
                    {selectedContent.status}
                  </Badge>
                  {selectedContent.isLive && (
                    <Badge className="bg-red-100 text-red-800">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse"></div>
                      LIVE
                    </Badge>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  {/* Collaboration indicators */}
                  {collaborationSession && (
                    <div className="flex items-center space-x-1">
                      {collaborationSession.activeUsers.slice(0, 3).map((user, index) => (
                        <div 
                          key={user.id}
                          className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          title={user.name}
                        >
                          {user.name.charAt(0)}
                        </div>
                      ))}
                      {collaborationSession.activeUsers.length > 3 && (
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-xs">
                          +{collaborationSession.activeUsers.length - 3}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center space-x-1">
                    <Label htmlFor="auto-save" className="text-sm">Auto-save</Label>
                    <Switch 
                      id="auto-save"
                      checked={autoSave} 
                      onCheckedChange={setAutoSave}
                    />
                  </div>

                  {isEditing ? (
                    <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  ) : (
                    <Button onClick={handleEdit} variant="outline">
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  )}

                  <Select value={selectedContent.status} onValueChange={handleStatusChange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>

                  {selectedContent.status !== 'published' && (
                    <Button onClick={handlePublish} className="bg-burnt-orange hover:bg-burnt-orange/90">
                      <Globe className="w-4 h-4 mr-2" />
                      Publish
                    </Button>
                  )}
                </div>
              </div>

              {/* Content metadata */}
              <div className="flex items-center space-x-6 mt-3 text-sm text-gray-600">
                <span>By {selectedContent.author}</span>
                <span>Last modified: {selectedContent.lastModified.toLocaleString()}</span>
                <span>Origin: {selectedContent.culturalOrigin}</span>
                <span className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{selectedContent.views} views</span>
                </span>
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 flex">
              {/* Main Editor */}
              <div className="flex-1 p-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={selectedContent.title}
                      onChange={(e) => setSelectedContent(prev => prev ? { ...prev, title: e.target.value } : null)}
                      disabled={!isEditing}
                      className="text-lg font-semibold"
                    />
                  </div>

                  <div>
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      ref={editorRef}
                      id="content"
                      value={selectedContent.content}
                      onChange={(e) => setSelectedContent(prev => prev ? { ...prev, content: e.target.value } : null)}
                      disabled={!isEditing}
                      className="min-h-96 font-mono text-sm"
                      placeholder="Start writing your content..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cultural-origin">Cultural Origin</Label>
                      <Input
                        id="cultural-origin"
                        value={selectedContent.culturalOrigin}
                        onChange={(e) => setSelectedContent(prev => prev ? { ...prev, culturalOrigin: e.target.value } : null)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tags">Tags (comma separated)</Label>
                      <Input
                        id="tags"
                        value={selectedContent.tags.join(', ')}
                        onChange={(e) => setSelectedContent(prev => prev ? { 
                          ...prev, 
                          tags: e.target.value.split(',').map(tag => tag.trim()) 
                        } : null)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time Activity Sidebar */}
              <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
                <h3 className="font-semibold text-dark-brown mb-4">Real-time Activity</h3>
                
                {/* Live updates */}
                <div className="space-y-3 mb-6">
                  {realtimeUpdates.map((update) => (
                    <motion.div
                      key={update.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-3 bg-white rounded-lg border text-sm"
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        {update.type === 'edit' && <Edit3 className="w-4 h-4 text-blue-500" />}
                        {update.type === 'comment' && <MessageSquare className="w-4 h-4 text-green-500" />}
                        {update.type === 'view' && <Eye className="w-4 h-4 text-purple-500" />}
                        <span className="font-medium">{update.user}</span>
                        <span className="text-gray-500">
                          {update.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-gray-600">
                        {update.type === 'edit' && 'Made an edit'}
                        {update.type === 'comment' && 'Added a comment'}
                        {update.type === 'view' && 'Viewed the content'}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Content Analytics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Analytics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Views</span>
                      <span className="font-semibold">{selectedContent.views}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Likes</span>
                      <span className="font-semibold">{selectedContent.engagement.likes}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Comments</span>
                      <span className="font-semibold">{selectedContent.engagement.comments}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shares</span>
                      <span className="font-semibold">{selectedContent.engagement.shares}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Scheduling */}
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-sm">Publishing Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Label htmlFor="schedule">Schedule Publication</Label>
                      <Input
                        id="schedule"
                        type="datetime-local"
                        onChange={(e) => setPublishSchedule(new Date(e.target.value))}
                      />
                      <Button size="sm" variant="outline" className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Edit3 className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Select content to edit
              </h3>
              <p className="text-gray-500">
                Choose a content item from the sidebar to start editing
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}