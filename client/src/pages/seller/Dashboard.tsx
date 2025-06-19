import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ShoppingBag, 
  DollarSign, 
  Package, 
  TrendingUp,
  Plus,
  Eye,
  Star,
  Users,
  Heart,
  MessageSquare,
  BarChart3,
  Calendar,
  Globe,
  Clock,
  AlertCircle,
  CheckCircle,
  Settings
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function SellerDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$24,847",
      change: "+32%",
      icon: DollarSign,
      color: "text-green-600",
      description: "This month's earnings"
    },
    {
      title: "Active Orders",
      value: "127",
      change: "+18%",
      icon: ShoppingBag,
      color: "text-blue-600",
      description: "Orders to fulfill"
    },
    {
      title: "Products Listed",
      value: "89",
      change: "+12",
      icon: Package,
      color: "text-purple-600",
      description: "Live products"
    },
    {
      title: "Store Views",
      value: "15.2K",
      change: "+45%",
      icon: Eye,
      color: "text-amber-600",
      description: "Monthly visitors"
    }
  ];

  const salesData = [
    { month: 'Jan', sales: 2400, orders: 45 },
    { month: 'Feb', sales: 3200, orders: 62 },
    { month: 'Mar', sales: 2800, orders: 54 },
    { month: 'Apr', sales: 4100, orders: 78 },
    { month: 'May', sales: 3900, orders: 71 },
    { month: 'Jun', sales: 5200, orders: 89 }
  ];

  const topProducts = [
    {
      id: 1,
      name: "Handwoven Kente Cloth",
      sales: 45,
      revenue: "$2,250",
      image: "/api/placeholder/80/80",
      rating: 4.9,
      stock: 12
    },
    {
      id: 2,
      name: "Traditional Wooden Masks",
      sales: 32,
      revenue: "$1,920",
      image: "/api/placeholder/80/80",
      rating: 4.8,
      stock: 8
    },
    {
      id: 3,
      name: "Beaded Jewelry Set",
      sales: 28,
      revenue: "$1,400",
      image: "/api/placeholder/80/80",
      rating: 4.7,
      stock: 15
    },
    {
      id: 4,
      name: "African Pottery Collection",
      sales: 24,
      revenue: "$1,200",
      image: "/api/placeholder/80/80",
      rating: 4.6,
      stock: 6
    }
  ];

  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "Sarah Johnson",
      product: "Kente Cloth Set",
      amount: "$125.00",
      status: "pending",
      date: "2024-06-19",
      avatar: "/api/placeholder/32/32"
    },
    {
      id: "#ORD-002",
      customer: "Michael Chen",
      product: "Wooden Mask",
      amount: "$85.00",
      status: "confirmed",
      date: "2024-06-19",
      avatar: "/api/placeholder/32/32"
    },
    {
      id: "#ORD-003",
      customer: "Aisha Patel",
      product: "Beaded Bracelet",
      amount: "$45.00",
      status: "shipped",
      date: "2024-06-18",
      avatar: "/api/placeholder/32/32"
    },
    {
      id: "#ORD-004",
      customer: "David Wilson",
      product: "Pottery Set",
      amount: "$95.00",
      status: "delivered",
      date: "2024-06-18",
      avatar: "/api/placeholder/32/32"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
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

      {/* Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Your latest customer orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">#1234</p>
                  <p className="text-sm text-muted-foreground">Kente Cloth</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">$120.00</p>
                  <Badge variant="default">Processing</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">#1235</p>
                  <p className="text-sm text-muted-foreground">Shea Butter</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">$25.00</p>
                  <Badge variant="secondary">Shipped</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your store</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Package className="h-4 w-4 mr-2" />
              Manage Inventory
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <ShoppingBag className="h-4 w-4 mr-2" />
              View Orders
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Sales Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}