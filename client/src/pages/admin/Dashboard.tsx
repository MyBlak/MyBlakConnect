import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  ShoppingBag,
  Play,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Globe,
  Shield,
  Activity,
  Eye,
  DollarSign,
  UserCheck,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Lock,
  CheckCircle,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const platformStats = [
  { name: "Marketplace", users: 12450, revenue: 45230, growth: 12, icon: ShoppingBag, color: "text-purple-600", bgColor: "bg-purple-100" },
  { name: "MyBlak TV", users: 8930, views: 125000, growth: 8, icon: Play, color: "text-blue-600", bgColor: "bg-blue-100" },
  { name: "Language Hub", users: 6780, lessons: 2340, growth: 15, icon: Globe, color: "text-green-600", bgColor: "bg-green-100" },
  { name: "Research Portal", users: 3210, publications: 567, growth: -3, icon: BookOpen, color: "text-yellow-600", bgColor: "bg-yellow-100" },
  { name: "Correspondents", users: 2890, stories: 234, growth: 18, icon: MessageSquare, color: "text-pink-600", bgColor: "bg-pink-100" },
  { name: "True Identity", users: 5670, journeys: 890, growth: 10, icon: Shield, color: "text-indigo-600", bgColor: "bg-indigo-100" },
];

const userGrowthData = [
  { month: "Jan", users: 45000, revenue: 32000, engagement: 75 },
  { month: "Feb", users: 48000, revenue: 38000, engagement: 78 },
  { month: "Mar", users: 52000, revenue: 42000, engagement: 82 },
  { month: "Apr", users: 55000, revenue: 48000, engagement: 85 },
  { month: "May", users: 58000, revenue: 52000, engagement: 87 },
  { month: "Jun", users: 62000, revenue: 58000, engagement: 90 },
];

const platformDistribution = [
  { name: "Marketplace", value: 35, color: "#9333ea" },
  { name: "TV", value: 25, color: "#3b82f6" },
  { name: "Language", value: 20, color: "#22c55e" },
  { name: "Research", value: 12, color: "#eab308" },
  { name: "Others", value: 8, color: "#6366f1" },
];

const recentActivities = [
  { id: 1, type: "user", message: "New vendor registration from Lagos", time: "2 minutes ago", icon: UserCheck },
  { id: 2, type: "content", message: "100 new videos uploaded to MyBlak TV", time: "15 minutes ago", icon: Play },
  { id: 3, type: "revenue", message: "Payment of $1,234 received", time: "1 hour ago", icon: DollarSign },
  { id: 4, type: "system", message: "System backup completed successfully", time: "3 hours ago", icon: Shield },
];

export default function Dashboard() {
  const [adminRole, setAdminRole] = useState<any>(null);
  const totalUsers = platformStats.reduce((sum, platform) => sum + platform.users, 0);
  const totalRevenue = 58000; // From last month data
  const activeUsers = Math.round(totalUsers * 0.75);
  const engagementRate = 90; // From last month data

  useEffect(() => {
    const fetchAdminRole = async () => {
      try {
        const response = await fetch('/api/admin/role', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('admin_token')}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setAdminRole(data);
        }
      } catch (error) {
        console.error('Failed to fetch admin role:', error);
      }
    };
    fetchAdminRole();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">
            Monitor your platform's performance and key metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="7days">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Admin Role Information */}
      {adminRole && (
        <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Admin Role</CardTitle>
                  <CardDescription>Your access level and permissions</CardDescription>
                </div>
              </div>
              <Badge className="bg-orange-600 text-white">
                {adminRole.adminType?.replace(/_/g, ' ').toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Accessible Platforms:</p>
                <div className="flex flex-wrap gap-2">
                  {adminRole.platforms?.map((platform: string) => (
                    <Badge key={platform} variant="secondary" className="text-xs">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {platform.replace(/_/g, ' ').toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-600">
                  {adminRole.adminType === 'super_admin' 
                    ? 'Full control of the MyBlak ecosystem. You can manage all users, platforms, content, and settings.'
                    : `You have specialized access to manage ${adminRole.platforms?.join(', ')} platforms.`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-2">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">12.5%</span>
              <span className="text-gray-500 ml-1">from last month</span>
            </div>
            <Progress value={75} className="mt-3 h-1" />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-2">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">8.2%</span>
              <span className="text-gray-500 ml-1">from last month</span>
            </div>
            <Progress value={82} className="mt-3 h-1" />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
              <Activity className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeUsers.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-2">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">5.3%</span>
              <span className="text-gray-500 ml-1">from last week</span>
            </div>
            <Progress value={65} className="mt-3 h-1" />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
            <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{engagementRate}%</div>
            <div className="flex items-center text-xs mt-2">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">2.1%</span>
              <span className="text-gray-500 ml-1">improvement</span>
            </div>
            <Progress value={engagementRate} className="mt-3 h-1" />
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth & Revenue</CardTitle>
            <CardDescription>Monthly trends across all platforms</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowthData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="users" stroke="#3b82f6" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={2} />
                <Area type="monotone" dataKey="revenue" stroke="#22c55e" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
            <CardDescription>User distribution across platforms</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {platformDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {platformDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-600">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Stats Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Platform Performance</h2>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {platformStats.map((platform) => {
            const Icon = platform.icon;
            return (
              <Card key={platform.name} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`h-10 w-10 rounded-lg ${platform.bgColor} flex items-center justify-center`}>
                      <Icon className={`h-5 w-5 ${platform.color}`} />
                    </div>
                    <Badge variant={platform.growth > 0 ? "default" : "secondary"} className="gap-1">
                      {platform.growth > 0 ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {Math.abs(platform.growth)}%
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mt-3">{platform.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Users</p>
                      <p className="font-semibold">{platform.users.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">
                        {platform.revenue ? 'Revenue' : platform.views ? 'Views' : platform.lessons ? 'Lessons' : platform.publications ? 'Publications' : platform.stories ? 'Stories' : 'Journeys'}
                      </p>
                      <p className="font-semibold">
                        {platform.revenue ? `$${platform.revenue.toLocaleString()}` : 
                         (platform.views || platform.lessons || platform.publications || platform.stories || platform.journeys)?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest platform events and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}