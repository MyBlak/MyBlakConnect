import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Package } from "lucide-react";

export default function SellerOrders() {
  const orders = [
    {
      id: "#1234",
      customer: "John Doe",
      product: "Kente Cloth",
      amount: "$120.00",
      status: "Processing",
      date: "Jan 15, 2024"
    },
    {
      id: "#1235",
      customer: "Jane Smith",
      product: "Shea Butter",
      amount: "$25.00",
      status: "Shipped",
      date: "Jan 14, 2024"
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Button variant="outline">
          <Package className="h-4 w-4 mr-2" />
          Export Orders
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Customer Orders</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search orders..." className="pl-10 w-80" />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="grid grid-cols-4 gap-4 flex-1">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>
                  <div>
                    <p className="font-medium">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">{order.product}</p>
                  </div>
                  <div>
                    <p className="font-medium">{order.amount}</p>
                  </div>
                  <div>
                    <Badge variant={order.status === "Processing" ? "default" : "secondary"}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}