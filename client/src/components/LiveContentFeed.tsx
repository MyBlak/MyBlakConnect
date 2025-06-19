import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark,
  TrendingUp,
  Users,
  Globe,
  Play,
  Image as ImageIcon,
  Video,
  Headphones
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface LiveContentItem {
  id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar?: string;
    culturalBackground: string;
  };
  type: 'story' | 'article' | 'media' | 'event' | 'live-stream';
  publishedAt: Date;
  culturalOrigin: string;
  tags: string[];
  engagement: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
  };
  trending: boolean;
  featured: boolean;
  thumbnail?: string;
  duration?: string;
  liveViewers?: number;
}

interface LiveContentFeedProps {
  onContentSelect?: (content: LiveContentItem) => void;
  filter?: 'all' | 'trending' | 'featured' | 'live';
}

export function LiveContentFeed({ onContentSelect, filter = 'all' }: LiveContentFeedProps) {
  const [contentItems, setContentItems] = useState<LiveContentItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Simulate real-time content updates
  useEffect(() => {
    // Initial content load
    const initialContent: LiveContentItem[] = [
      {
        id: "live-1",
        title: "Live: Traditional Drumming Workshop from Senegal",
        excerpt: "Join master drummer Abdou Mbaye as he teaches traditional Sabar rhythms from his studio in Dakar...",
        author: {
          name: "Abdou Mbaye",
          culturalBackground: "Wolof, Senegal"
        },
        type: "live-stream",
        publishedAt: new Date(),
        culturalOrigin: "Wolof, Senegal",
        tags: ["drumming", "sabar", "senegal", "live", "workshop"],
        engagement: { views: 342, likes: 89, comments: 23, shares: 12 },
        trending: true,
        featured: true,
        liveViewers: 342
      },
      {
        id: "story-1",
        title: "The Sacred Geometry of Ndebele House Painting",
        excerpt: "Esther Mahlangu shares the ancient art of Ndebele geometric patterns that have adorned homes for generations...",
        author: {
          name: "Esther Mahlangu",
          culturalBackground: "Ndebele, South Africa"
        },
        type: "story",
        publishedAt: new Date(Date.now() - 3600000),
        culturalOrigin: "Ndebele, South Africa",
        tags: ["ndebele", "art", "geometry", "south africa", "painting"],
        engagement: { views: 1247, likes: 156, comments: 34, shares: 28 },
        trending: true,
        featured: false,
        thumbnail: "/api/placeholder/400/250"
      },
      {
        id: "media-1",
        title: "Maasai Warrior Training: Ancient Techniques",
        excerpt: "Follow young Maasai warriors through their traditional training in the highlands of Kenya...",
        author: {
          name: "Ole Sankale",
          culturalBackground: "Maasai, Kenya"
        },
        type: "media",
        publishedAt: new Date(Date.now() - 7200000),
        culturalOrigin: "Maasai, Kenya",
        tags: ["maasai", "warrior", "training", "kenya", "tradition"],
        engagement: { views: 892, likes: 67, comments: 19, shares: 15 },
        trending: false,
        featured: true,
        thumbnail: "/api/placeholder/400/250",
        duration: "12:34"
      },
      {
        id: "article-1",
        title: "The Philosophy of Ubuntu in Modern Times",
        excerpt: "Exploring how the African philosophy of Ubuntu continues to shape communities and relationships today...",
        author: {
          name: "Dr. Nomsa Mbeki",
          culturalBackground: "Xhosa, South Africa"
        },
        type: "article",
        publishedAt: new Date(Date.now() - 10800000),
        culturalOrigin: "Pan-African",
        tags: ["ubuntu", "philosophy", "community", "africa", "wisdom"],
        engagement: { views: 1563, likes: 234, comments: 67, shares: 45 },
        trending: false,
        featured: false
      },
      {
        id: "event-1",
        title: "Virtual Eid Celebration with Communities Worldwide",
        excerpt: "Join Muslim communities across Africa for a virtual Eid celebration featuring traditional foods, music, and stories...",
        author: {
          name: "Amina Hassan",
          culturalBackground: "Swahili, Tanzania"
        },
        type: "event",
        publishedAt: new Date(Date.now() - 14400000),
        culturalOrigin: "East Africa",
        tags: ["eid", "celebration", "muslim", "tanzania", "community"],
        engagement: { views: 723, likes: 98, comments: 45, shares: 32 },
        trending: false,
        featured: true
      }
    ];

    setContentItems(initialContent);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setContentItems(prev => prev.map(item => ({
        ...item,
        engagement: {
          ...item.engagement,
          views: item.engagement.views + Math.floor(Math.random() * 5),
          likes: item.engagement.likes + (Math.random() > 0.8 ? 1 : 0),
          comments: item.engagement.comments + (Math.random() > 0.9 ? 1 : 0)
        },
        liveViewers: item.type === 'live-stream' 
          ? (item.liveViewers || 0) + Math.floor(Math.random() * 10) - 5
          : undefined
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredContent = contentItems.filter(item => {
    switch (filter) {
      case 'trending':
        return item.trending;
      case 'featured':
        return item.featured;
      case 'live':
        return item.type === 'live-stream';
      default:
        return true;
    }
  });

  const getContentIcon = (type: LiveContentItem['type']) => {
    switch (type) {
      case 'live-stream':
        return <Play className="w-4 h-4" />;
      case 'media':
        return <Video className="w-4 h-4" />;
      case 'story':
        return <ImageIcon className="w-4 h-4" />;
      case 'article':
        return <Headphones className="w-4 h-4" />;
      case 'event':
        return <Users className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  const getContentTypeColor = (type: LiveContentItem['type']) => {
    switch (type) {
      case 'live-stream':
        return 'bg-red-100 text-red-800';
      case 'media':
        return 'bg-purple-100 text-purple-800';
      case 'story':
        return 'bg-blue-100 text-blue-800';
      case 'article':
        return 'bg-green-100 text-green-800';
      case 'event':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Feed Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-dark-brown">Live Content Feed</h2>
          <p className="text-gray-600">Real-time updates from the African cultural community</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="animate-pulse">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Live Updates
          </Badge>
        </div>
      </div>

      {/* Content Feed */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredContent.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => onContentSelect?.(item)}
            >
              <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex space-x-4">
                    {/* Content thumbnail/icon */}
                    <div className="flex-shrink-0">
                      {item.thumbnail ? (
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                          <img 
                            src={item.thumbnail} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          {item.duration && (
                            <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                              {item.duration}
                            </div>
                          )}
                          {item.type === 'live-stream' && (
                            <div className="absolute top-1 left-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded flex items-center">
                              <div className="w-1.5 h-1.5 bg-white rounded-full mr-1 animate-pulse"></div>
                              LIVE
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                          {getContentIcon(item.type)}
                        </div>
                      )}
                    </div>

                    {/* Content info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className={getContentTypeColor(item.type)}>
                            {getContentIcon(item.type)}
                            <span className="ml-1 capitalize">{item.type.replace('-', ' ')}</span>
                          </Badge>
                          {item.trending && (
                            <Badge variant="outline" className="text-orange-600 border-orange-200">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {item.featured && (
                            <Badge variant="outline" className="text-purple-600 border-purple-200">
                              Featured
                            </Badge>
                          )}
                          {item.type === 'live-stream' && item.liveViewers && (
                            <Badge variant="outline" className="text-red-600 border-red-200">
                              <Eye className="w-3 h-3 mr-1" />
                              {item.liveViewers} watching
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.publishedAt.toLocaleTimeString()}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-dark-brown mb-2 group-hover:text-burnt-orange transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {item.excerpt}
                      </p>

                      {/* Author info */}
                      <div className="flex items-center space-x-3 mb-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={item.author.avatar} />
                          <AvatarFallback className="bg-burnt-orange text-white text-xs">
                            {item.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm font-medium text-dark-brown">{item.author.name}</div>
                          <div className="text-xs text-gray-500">{item.author.culturalBackground}</div>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.tags.slice(0, 4).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                        {item.tags.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{item.tags.length - 4} more
                          </Badge>
                        )}
                      </div>

                      {/* Engagement metrics */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{item.engagement.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="w-4 h-4" />
                            <span>{item.engagement.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{item.engagement.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Share2 className="w-4 h-4" />
                            <span>{item.engagement.shares}</span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="sm" variant="ghost" className="hover:bg-red-50 hover:text-red-600">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-blue-50 hover:text-blue-600">
                            <Bookmark className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-green-50 hover:text-green-600">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Load more */}
      <div className="text-center py-8">
        <Button 
          variant="outline" 
          onClick={() => setLoading(true)}
          disabled={loading}
          className="px-8"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mr-2"></div>
              Loading...
            </>
          ) : (
            'Load More Content'
          )}
        </Button>
      </div>
    </div>
  );
}