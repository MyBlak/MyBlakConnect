import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  ShoppingBag, 
  FileText, 
  TrendingUp,
  Calendar,
  Settings,
  Bell,
  Video,
  Image,
  DollarSign,
  Activity,
  Eye,
  BarChart3,
  Globe,
  MessageSquare,
  Clock,
  Shield
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "28,547",
      change: "+18%",
      icon: Users,
      color: "text-blue-600",
      description: "Active registered users"
    },
    {
      title: "Content Items",
      value: "4,923",
      change: "+25%",
      icon: FileText,
      color: "text-green-600",
      description: "Published content pieces"
    },
    {
      title: "Media Files",
      value: "12,847",
      change: "+32%",
      icon: Video,
      color: "text-purple-600",
      description: "Videos, images, audio"
    },
    {
      title: "Platform Revenue",
      value: "$387,492",
      change: "+41%",
      icon: DollarSign,
      color: "text-amber-600",
      description: "Total platform earnings"
    }
  ];

  const userGrowthData = [
    { month: 'Jan', users: 1200, content: 450 },
    { month: 'Feb', users: 1800, content: 680 },
    { month: 'Mar', users: 2400, content: 920 },
    { month: 'Apr', users: 3200, content: 1240 },
    { month: 'May', users: 4100, content: 1580 },
    { month: 'Jun', users: 5200, content: 1920 }
  ];

  const platformData = [
    { name: 'TV Platform', users: 8420, color: '#FF6B35' },
    { name: 'Marketplace', users: 6890, color: '#F7931E' },
    { name: 'Research', users: 4230, color: '#27AE60' },
    { name: 'Language Hub', users: 3850, color: '#8E44AD' },
    { name: 'Correspondents', users: 2940, color: '#E74C3C' },
    { name: 'True Identity', users: 2217, color: '#3498DB' }
  ];

  const recentActivity = [
    {
      user: "Amara Okonkwo",
      action: "Published new documentary",
      time: "2 minutes ago",
      platform: "TV Platform",
      avatar: "/api/placeholder/32/32"
    },
    {
      user: "Kwame Asante",
      action: "Verified vendor account",
      time: "15 minutes ago",
      platform: "Marketplace",
      avatar: "/api/placeholder/32/32"
    },
    {
      user: "Zara Mwangi",
      action: "Added research paper",
      time: "1 hour ago",
      platform: "Research Portal",
      avatar: "/api/placeholder/32/32"
    },
    {
      user: "Olu Fadipe",
      action: "Created language course",
      time: "2 hours ago",
      platform: "Language Hub",
      avatar: "/api/placeholder/32/32"
    },
    {
      user: "Nia Osei",
      action: "Submitted correspondent report",
      time: "3 hours ago",
      platform: "Correspondents",
      avatar: "/api/placeholder/32/32"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <Badge variant="secondary" className="mt-1">
                      {stat.change}
                    </Badge>
                  </div>
                  <IconComponent className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest platform activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-sm">New user registered: John Doe</span>
                <span className="text-xs text-muted-foreground ml-auto">2m ago</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-sm">Order completed: #1234</span>
                <span className="text-xs text-muted-foreground ml-auto">5m ago</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full" />
                <span className="text-sm">Content published: Yoruba Stories</span>
                <span className="text-xs text-muted-foreground ml-auto">10m ago</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common admin tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Manage Users
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Review Content
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Process Orders
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}