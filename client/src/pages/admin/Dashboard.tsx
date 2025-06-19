import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

const platformStats = [
  { name: "Marketplace", users: 12450, revenue: 45230, growth: "+12%" },
  { name: "MyBlak TV", users: 8930, views: 125000, growth: "+8%" },
  { name: "Language Hub", users: 6780, lessons: 2340, growth: "+15%" },
  { name: "Research Portal", users: 3210, publications: 567, growth: "+6%" },
  { name: "Correspondents", users: 2890, stories: 234, growth: "+18%" },
  { name: "True Identity", users: 5670, journeys: 890, growth: "+10%" },
];

const userGrowthData = [
  { month: "Jan", users: 45000, revenue: 32000 },
  { month: "Feb", users: 48000, revenue: 38000 },
  { month: "Mar", users: 52000, revenue: 42000 },
  { month: "Apr", users: 55000, revenue: 48000 },
  { month: "May", users: 58000, revenue: 52000 },
  { month: "Jun", users: 62000, revenue: 58000 },
];

const platformDistribution = [
  { name: "Marketplace", value: 35, color: "#ff6b35" },
  { name: "TV", value: 25, color: "#f7931e" },
  { name: "Language", value: 20, color: "#ffd700" },
  { name: "Research", value: 12, color: "#32cd32" },
  { name: "Others", value: 8, color: "#4169e1" },
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to the MyBlak Admin Portal. Monitor and manage all platform activities.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">62,435</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$58,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.3%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,432</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.1%</span> from last hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Content Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125,432</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+9.2%</span> from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth & Revenue</CardTitle>
            <CardDescription>Monthly trends across the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#ff6b35" strokeWidth={2} />
                <Line type="monotone" dataKey="revenue" stroke="#f7931e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
            <CardDescription>User engagement across platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={platformDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {platformDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Platform Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
          <CardDescription>Detailed statistics for each MyBlak platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {platformStats.map((platform) => (
              <div key={platform.name} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{platform.name}</h3>
                  <Badge variant="outline" className="text-green-600">
                    {platform.growth}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Users:</span>
                    <span className="font-medium">{platform.users.toLocaleString()}</span>
                  </div>
                  {platform.revenue && (
                    <div className="flex justify-between">
                      <span>Revenue:</span>
                      <span className="font-medium">${platform.revenue.toLocaleString()}</span>
                    </div>
                  )}
                  {platform.views && (
                    <div className="flex justify-between">
                      <span>Views:</span>
                      <span className="font-medium">{platform.views.toLocaleString()}</span>
                    </div>
                  )}
                  {platform.lessons && (
                    <div className="flex justify-between">
                      <span>Lessons:</span>
                      <span className="font-medium">{platform.lessons.toLocaleString()}</span>
                    </div>
                  )}
                  {platform.publications && (
                    <div className="flex justify-between">
                      <span>Publications:</span>
                      <span className="font-medium">{platform.publications}</span>
                    </div>
                  )}
                  {platform.stories && (
                    <div className="flex justify-between">
                      <span>Stories:</span>
                      <span className="font-medium">{platform.stories}</span>
                    </div>
                  )}
                  {platform.journeys && (
                    <div className="flex justify-between">
                      <span>Journeys:</span>
                      <span className="font-medium">{platform.journeys}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Admin Actions</CardTitle>
            <CardDescription>Latest administrative activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Content Moderated", user: "Sarah J.", time: "2 mins ago", type: "content" },
                { action: "Vendor Approved", user: "Michael C.", time: "15 mins ago", type: "marketplace" },
                { action: "User Verified", user: "Alex K.", time: "32 mins ago", type: "user" },
                { action: "Video Published", user: "David L.", time: "1 hour ago", type: "tv" },
                { action: "Research Reviewed", user: "Emma R.", time: "2 hours ago", type: "research" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{activity.action}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Platform performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Database Status</span>
                <Badge variant="default" className="bg-green-100 text-green-800">Healthy</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">API Response Time</span>
                <Badge variant="outline">125ms</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Server Uptime</span>
                <Badge variant="outline">99.9%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Content Delivery</span>
                <Badge variant="default" className="bg-green-100 text-green-800">Optimal</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Security Status</span>
                <Badge variant="default" className="bg-green-100 text-green-800">Secure</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminDashboard;