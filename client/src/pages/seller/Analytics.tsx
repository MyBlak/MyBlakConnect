import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, TrendingUp, Eye, ShoppingBag } from "lucide-react";

export default function SellerAnalytics() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Sales Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <h3 className="text-2xl font-bold">$2,340</h3>
                <Badge variant="secondary" className="mt-1">+15%</Badge>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Orders</p>
                <h3 className="text-2xl font-bold">23</h3>
                <Badge variant="secondary" className="mt-1">+8%</Badge>
              </div>
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Product Views</p>
                <h3 className="text-2xl font-bold">1,205</h3>
                <Badge variant="secondary" className="mt-1">+23%</Badge>
              </div>
              <Eye className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversion</p>
                <h3 className="text-2xl font-bold">1.9%</h3>
                <Badge variant="secondary" className="mt-1">+0.3%</Badge>
              </div>
              <BarChart className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            Detailed sales charts and analytics will be displayed here
          </div>
        </CardContent>
      </Card>
    </div>
  );
}