import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ShoppingBag, 
  DollarSign, 
  Package, 
  TrendingUp,
  Plus,
  Eye
} from "lucide-react";

export default function SellerDashboard() {
  const stats = [
    { title: "Total Sales", value: "$2,340", change: "+15%", icon: DollarSign },
    { title: "Orders", value: "23", change: "+8%", icon: ShoppingBag },
    { title: "Products", value: "12", change: "+2", icon: Package },
    { title: "Views", value: "1,205", change: "+23%", icon: Eye },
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