import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Heart, 
  BookOpen, 
  Users, 
  Calendar,
  Star,
  Play,
  MessageCircle,
  Share2,
  ChevronRight,
  Filter,
  Sparkles,
  Clock,
  Globe,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";

interface PersonalizedContent {
  id: string;
  title: string;
  type: 'story' | 'video' | 'audio' | 'event' | 'course';
  thumbnail?: string;
  description: string;
  author: {
    name: string;
    avatar?: string;
    culturalBackground: string;
  };
  culturalOrigin: string;
  duration?: string;
  relevanceScore: number;
  engagement: {
    likes: number;
    views: number;
    comments: number;
  };
  tags: string[];
  publishedAt: Date;
  featured?: boolean;
}

interface UserInterest {
  name: string;
  strength: number;
  category: string;
  trending: boolean;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  maxProgress: number;
  category: 'cultural' | 'social' | 'learning' | 'contribution';
  unlockedAt?: Date;
}

interface PersonalizedDashboardProps {
  userId?: string;
}

export function PersonalizedDashboard({ userId }: PersonalizedDashboardProps) {
  const { user } = useAuth();
  const [recommendedContent, setRecommendedContent] = useState<PersonalizedContent[]>([]);
  const [userInterests, setUserInterests] = useState<UserInterest[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate personalized content loading
    const loadPersonalizedData = async () => {
      setLoading(true);

      // Simulated recommended content based on user preferences
      const sampleContent: PersonalizedContent[] = [
        {
          id: '1',
          title: 'Master the Art of Kente Weaving',
          type: 'course',
          thumbnail: '/api/placeholder/300/200',
          description: 'Learn traditional Kente weaving techniques from master artisans in Ghana.',
          author: {
            name: 'Nana Akoto',
            avatar: '/api/placeholder/40/40',
            culturalBackground: 'Ashanti, Ghana'
          },
          culturalOrigin: 'Ashanti, Ghana',
          duration: '4 weeks',
          relevanceScore: 95,
          engagement: { likes: 342, views: 1247, comments: 89 },
          tags: ['Kente', 'Weaving', 'Traditional Crafts', 'Ghana'],
          publishedAt: new Date('2024-12-15'),
          featured: true
        },
        {
          id: '2',
          title: 'The Sacred Rhythms of Djembe',
          type: 'video',
          thumbnail: '/api/placeholder/300/200',
          description: 'Discover the spiritual significance of djembe rhythms in West African culture.',
          author: {
            name: 'Mamadou Kouyaté',
            avatar: '/api/placeholder/40/40',
            culturalBackground: 'Mandinka, Mali'
          },
          culturalOrigin: 'Mali',
          duration: '23:45',
          relevanceScore: 89,
          engagement: { likes: 567, views: 2134, comments: 156 },
          tags: ['Djembe', 'Music', 'Spirituality', 'Mali'],
          publishedAt: new Date('2024-12-10')
        },
        {
          id: '3',
          title: 'Ubuntu Philosophy in Modern Leadership',
          type: 'story',
          description: 'How ancient African wisdom shapes contemporary leadership practices.',
          author: {
            name: 'Dr. Nomsa Mbeki',
            avatar: '/api/placeholder/40/40',
            culturalBackground: 'Xhosa, South Africa'
          },
          culturalOrigin: 'South Africa',
          relevanceScore: 85,
          engagement: { likes: 234, views: 892, comments: 67 },
          tags: ['Ubuntu', 'Philosophy', 'Leadership', 'Wisdom'],
          publishedAt: new Date('2024-12-08')
        },
        {
          id: '4',
          title: 'Virtual Eid Celebration',
          type: 'event',
          thumbnail: '/api/placeholder/300/200',
          description: 'Join communities across Africa for a virtual Eid celebration.',
          author: {
            name: 'Amina Hassan',
            avatar: '/api/placeholder/40/40',
            culturalBackground: 'Swahili, Tanzania'
          },
          culturalOrigin: 'East Africa',
          relevanceScore: 78,
          engagement: { likes: 445, views: 1567, comments: 234 },
          tags: ['Eid', 'Celebration', 'Community', 'Virtual Event'],
          publishedAt: new Date('2024-12-20')
        }
      ];

      // Simulated user interests based on activity
      const sampleInterests: UserInterest[] = [
        { name: 'Traditional Crafts', strength: 92, category: 'Arts', trending: true },
        { name: 'West African Music', strength: 85, category: 'Music', trending: false },
        { name: 'Cultural Philosophy', strength: 78, category: 'Philosophy', trending: true },
        { name: 'Storytelling', strength: 71, category: 'Literature', trending: false },
        { name: 'Community Events', strength: 68, category: 'Social', trending: true }
      ];

      // Simulated achievements
      const sampleAchievements: Achievement[] = [
        {
          id: '1',
          title: 'Cultural Explorer',
          description: 'Discover content from 10 different African cultures',
          icon: '🌍',
          progress: 8,
          maxProgress: 10,
          category: 'cultural'
        },
        {
          id: '2',
          title: 'Story Keeper',
          description: 'Read 50 cultural stories',
          icon: '📚',
          progress: 43,
          maxProgress: 50,
          category: 'learning'
        },
        {
          id: '3',
          title: 'Community Builder',
          description: 'Connect with 25 community members',
          icon: '🤝',
          progress: 25,
          maxProgress: 25,
          category: 'social',
          unlockedAt: new Date('2024-12-15')
        },
        {
          id: '4',
          title: 'Master Craftsperson',
          description: 'Complete 5 traditional craft tutorials',
          icon: '🎨',
          progress: 3,
          maxProgress: 5,
          category: 'learning'
        }
      ];

      // Simulated recent activity
      const sampleActivity = [
        {
          type: 'viewed',
          content: 'Ethiopian Coffee Ceremony',
          timestamp: new Date(Date.now() - 3600000),
          culturalOrigin: 'Ethiopia'
        },
        {
          type: 'liked',
          content: 'Maasai Warrior Training',
          timestamp: new Date(Date.now() - 7200000),
          culturalOrigin: 'Kenya'
        },
        {
          type: 'commented',
          content: 'Yoruba Proverbs Collection',
          timestamp: new Date(Date.now() - 10800000),
          culturalOrigin: 'Nigeria'
        }
      ];

      setTimeout(() => {
        setRecommendedContent(sampleContent);
        setUserInterests(sampleInterests);
        setAchievements(sampleAchievements);
        setRecentActivity(sampleActivity);
        setLoading(false);
      }, 1000);
    };

    loadPersonalizedData();
  }, [userId]);

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'story': return <BookOpen className="w-4 h-4" />;
      case 'audio': return <MessageCircle className="w-4 h-4" />;
      case 'event': return <Calendar className="w-4 h-4" />;
      case 'course': return <Award className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-purple-100 text-purple-800';
      case 'story': return 'bg-blue-100 text-blue-800';
      case 'audio': return 'bg-green-100 text-green-800';
      case 'event': return 'bg-orange-100 text-orange-800';
      case 'course': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <Card className="bg-gradient-to-r from-burnt-orange via-golden-yellow to-amber-500 text-white">
        <CardContent className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Welcome back, {user?.firstName || 'Explorer'}!</h2>
            </div>
            <p className="text-white/90 mb-4">
              Discover new stories and experiences tailored to your cultural interests.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>3 new recommendations</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>12 community updates</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>2 upcoming events</span>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommended Content */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-burnt-orange" />
                  Recommended for You
                </CardTitle>
                <Button variant="ghost" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendedContent.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex space-x-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer group"
                  >
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      {item.thumbnail ? (
                        <div className="relative w-24 h-16 rounded-lg overflow-hidden">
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
                        </div>
                      ) : (
                        <div className="w-24 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          {getContentIcon(item.type)}
                        </div>
                      )}
                    </div>

                    {/* Content Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className={getTypeColor(item.type)}>
                            {getContentIcon(item.type)}
                            <span className="ml-1 capitalize">{item.type}</span>
                          </Badge>
                          {item.featured && (
                            <Badge variant="outline" className="text-golden-yellow border-golden-yellow">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          <div className="text-xs text-gray-500">
                            {item.relevanceScore}% match
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {item.publishedAt.toLocaleDateString()}
                        </div>
                      </div>

                      <h3 className="font-semibold text-dark-brown mb-1 group-hover:text-burnt-orange transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {item.description}
                      </p>

                      {/* Author and Origin */}
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={item.author.avatar} />
                            <AvatarFallback className="text-xs">
                              {item.author.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="text-xs">
                            <div className="font-medium text-dark-brown">{item.author.name}</div>
                            <div className="text-gray-500">{item.author.culturalBackground}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Globe className="w-3 h-3" />
                          <span>{item.culturalOrigin}</span>
                        </div>
                      </div>

                      {/* Engagement */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Heart className="w-3 h-3" />
                            <span>{item.engagement.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-3 h-3" />
                            <span>{item.engagement.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>{item.engagement.views} views</span>
                          </div>
                        </div>

                        <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Your Interests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-burnt-orange" />
                Your Interests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {userInterests.map((interest, index) => (
                  <div key={interest.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{interest.name}</span>
                        {interest.trending && (
                          <Badge variant="outline" className="text-xs text-orange-600 border-orange-200">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">{interest.strength}%</span>
                    </div>
                    <Progress value={interest.strength} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2 text-golden-yellow" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{achievement.title}</div>
                        <div className="text-xs text-gray-600">{achievement.description}</div>
                      </div>
                      {achievement.unlockedAt && (
                        <Badge className="bg-golden-yellow text-dark-brown">
                          Unlocked!
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2 flex-1" />
                      <span className="text-xs text-gray-500">
                        {achievement.progress}/{achievement.maxProgress}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-gray-600" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="font-medium">
                        {activity.type === 'viewed' && 'Viewed'}
                        {activity.type === 'liked' && 'Liked'}
                        {activity.type === 'commented' && 'Commented on'}
                      </div>
                      <span className="text-burnt-orange">{activity.content}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {activity.culturalOrigin} • {activity.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}