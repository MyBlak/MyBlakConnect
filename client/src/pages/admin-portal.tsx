import { useState } from "react";
import { useLocation } from "wouter";
import { 
  BarChart3, 
  Users, 
  FileCheck, 
  Settings, 
  MessageSquare,
  Shield,
  Home,
  PlayCircle,
  BookOpen,
  Globe,
  Camera,
  Map,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  Bell,
  Eye,
  Edit,
  Trash2,
  Plus,
  Filter,
  Download,
  Search,
  Calendar,
  DollarSign,
  Heart,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MyBlakLogo } from "@/components/Logo";

const platforms = [
  { id: "marketplace", name: "Marketplace", icon: ShoppingBag, color: "bg-green-500", stats: { users: 1247, revenue: "$24,890", growth: "+12%" } },
  { id: "tv", name: "MyBlak TV", icon: PlayCircle, color: "bg-purple-500", stats: { users: 8532, views: "2.1M", growth: "+18%" } },
  { id: "research", name: "Research Portal", icon: BookOpen, color: "bg-orange-500", stats: { users: 435, articles: 1284, growth: "+8%" } },
  { id: "language", name: "Language Hub", icon: Globe, color: "bg-blue-500", stats: { users: 2156, courses: 47, growth: "+25%" } },
  { id: "correspondents", name: "Correspondents", icon: Camera, color: "bg-yellow-500", stats: { users: 892, stories: 3421, growth: "+15%" } },
  { id: "identity", name: "True Identity", icon: Map, color: "bg-pink-500", stats: { users: 1634, journeys: 982, growth: "+20%" } }
];

const recentActivities = [
  { type: "user", platform: "marketplace", action: "New vendor registration", user: "Kemi Adebayo", time: "2 mins ago", status: "pending" },
  { type: "content", platform: "tv", action: "Video upload", user: "Nnamdi Productions", time: "5 mins ago", status: "review" },
  { type: "story", platform: "correspondents", action: "Story submission", user: "Amara Okafor", time: "12 mins ago", status: "approved" },
  { type: "course", platform: "language", action: "Course completion", user: "David Chen", time: "18 mins ago", status: "completed" },
  { type: "research", platform: "research", action: "Article published", user: "Dr. Fatima Hassan", time: "1 hour ago", status: "published" },
  { type: "journey", platform: "identity", action: "Heritage discovery", user: "Marcus Johnson", time: "2 hours ago", status: "active" }
];

const pendingApprovals = [
  { id: 1, type: "Vendor Application", platform: "Marketplace", user: "Adaora Craft Co.", submitted: "2024-06-19", priority: "high" },
  { id: 2, type: "Video Content", platform: "TV", user: "Lagos Stories", submitted: "2024-06-19", priority: "medium" },
  { id: 3, type: "Research Article", platform: "Research", user: "Dr. Kwame Asante", submitted: "2024-06-18", priority: "low" },
  { id: 4, type: "Story Submission", platform: "Correspondents", user: "Zara Kimani", submitted: "2024-06-18", priority: "medium" }
];

export default function AdminPortal() {
  const [location, navigate] = useLocation();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "users", label: "User Management", icon: Users },
    { id: "content", label: "Content Control", icon: FileCheck },
    { id: "analytics", label: "Analytics & Reports", icon: BarChart3 },
    { id: "permissions", label: "Permissions & Roles", icon: Shield },
    { id: "communication", label: "Communication", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "approved": return "bg-green-100 text-green-800";
      case "review": return "bg-blue-100 text-blue-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your MyBlak ecosystem</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button className="bg-burnt-orange hover:bg-firebrick">
            <Plus className="h-4 w-4 mr-2" />
            Quick Action
          </Button>
        </div>
      </div>

      {/* Platform Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          return (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{platform.name}</CardTitle>
                  <div className={`p-2 rounded-full ${platform.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Users:</span>
                      <span className="font-semibold">{platform.stats.users}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Growth:</span>
                      <span className="font-semibold text-green-600">{platform.stats.growth}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Pending Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across all platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.slice(0, 6).map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.user} • {activity.platform}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(activity.status)}>{activity.status}</Badge>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
            <CardDescription>Items requiring your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingApprovals.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.type}</p>
                    <p className="text-xs text-gray-600">{item.user} • {item.platform}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(item.priority)}>{item.priority}</Badge>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" className="h-6 w-6 p-0">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="h-6 w-6 p-0">
                        <CheckCircle className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="h-6 w-6 p-0">
                        <XCircle className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold">14,896</p>
                <p className="text-xs text-green-600">+12.5% from last month</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold">$47,392</p>
                <p className="text-xs text-green-600">+8.2% from last month</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Content Items</p>
                <p className="text-2xl font-bold">8,247</p>
                <p className="text-xs text-green-600">+15.7% from last month</p>
              </div>
              <FileCheck className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Sessions</p>
                <p className="text-2xl font-bold">1,429</p>
                <p className="text-xs text-blue-600">Live now</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage users across all platforms</p>
        </div>
        <Button className="bg-burnt-orange hover:bg-firebrick">
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="marketplace">Marketplace</SelectItem>
            <SelectItem value="tv">MyBlak TV</SelectItem>
            <SelectItem value="research">Research</SelectItem>
            <SelectItem value="language">Language Hub</SelectItem>
            <SelectItem value="correspondents">Correspondents</SelectItem>
            <SelectItem value="identity">True Identity</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium">User</th>
                  <th className="text-left p-4 font-medium">Role</th>
                  <th className="text-left p-4 font-medium">Platform</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Last Active</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Kemi Adebayo", email: "kemi@craftco.ng", role: "Vendor", platform: "Marketplace", status: "Active", lastActive: "2 mins ago" },
                  { name: "Dr. Fatima Hassan", email: "fatima@university.edu", role: "Researcher", platform: "Research", status: "Active", lastActive: "1 hour ago" },
                  { name: "Nnamdi Productions", email: "hello@nnamdi.tv", role: "Content Creator", platform: "TV", status: "Pending", lastActive: "5 mins ago" },
                  { name: "David Chen", email: "david@email.com", role: "Learner", platform: "Language Hub", status: "Active", lastActive: "3 hours ago" },
                  { name: "Amara Okafor", email: "amara@stories.com", role: "Correspondent", platform: "Correspondents", status: "Active", lastActive: "12 mins ago" }
                ].map((user, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary">{user.role}</Badge>
                    </td>
                    <td className="p-4">{user.platform}</td>
                    <td className="p-4">
                      <Badge className={user.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{user.lastActive}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toast({ title: "View User", description: "Opening user profile" })}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toast({ title: "Edit User", description: "Opening edit form" })}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toast({ title: "Delete User", description: "User access revoked", variant: "destructive" })}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "users":
        return renderUserManagement();
      case "content":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Content Control Center</h1>
            <p className="text-gray-600">Review and manage content across all platforms</p>
            <div className="text-center py-20">
              <FileCheck className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Content management interface coming soon</p>
            </div>
          </div>
        );
      case "analytics":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-gray-600">Detailed insights and performance metrics</p>
            <div className="text-center py-20">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Advanced analytics dashboard coming soon</p>
            </div>
          </div>
        );
      case "permissions":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Permissions & Roles</h1>
            <p className="text-gray-600">Manage user roles and access permissions</p>
            <div className="text-center py-20">
              <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Role management system coming soon</p>
            </div>
          </div>
        );
      case "communication":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Internal Communication</h1>
            <p className="text-gray-600">Broadcast messages and team coordination</p>
            <div className="text-center py-20">
              <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Communication tools coming soon</p>
            </div>
          </div>
        );
      case "settings":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600">Platform configuration and preferences</p>
            <div className="text-center py-20">
              <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Settings panel coming soon</p>
            </div>
          </div>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <MyBlakLogo size="md" backgroundTheme="light" />
              <Badge variant="secondary" className="bg-burnt-orange/10 text-burnt-orange">
                Super Admin
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <UserCheck className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/")}
              >
                Back to Site
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSection === item.id
                          ? "bg-burnt-orange text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}