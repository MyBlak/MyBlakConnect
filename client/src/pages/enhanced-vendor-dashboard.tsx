import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, Package, DollarSign, Users, TrendingUp, BarChart3, Eye, Edit3, Trash2, 
  Camera, Globe, Award, MessageCircle, Bell, Settings, Upload, Download,
  Calendar, Clock, Star, Heart, ShoppingCart, Filter, Search, Zap, Target,
  Truck, CheckCircle, AlertCircle, XCircle, MoreHorizontal, FileText, Copy,
  Share2, PenTool, Palette, Scissors, Hammer, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import type { Product, Vendor, Order, VendorAnalytics } from "@shared/schema";

export default function EnhancedVendorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock vendor ID - in real app, this would come from auth
  const vendorId = "vendor-1";

  const { data: vendor } = useQuery<Vendor>({
    queryKey: ["/api/vendors", vendorId],
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products", "vendor", vendorId],
    queryFn: async () => {
      const response = await fetch(`/api/products?vendorId=${vendorId}`);
      return response.json();
    },
  });

  const { data: orders } = useQuery<Order[]>({
    queryKey: ["/api/orders", "vendor", vendorId],
    queryFn: async () => {
      const response = await fetch(`/api/orders/vendor/${vendorId}`);
      return response.json();
    },
  });

  const { data: analytics } = useQuery<VendorAnalytics[]>({
    queryKey: ["/api/analytics", vendorId, selectedTimeRange],
    queryFn: async () => {
      const response = await fetch(`/api/analytics/${vendorId}?range=${selectedTimeRange}`);
      return response.json();
    },
  });

  // Enhanced Dashboard Stats
  const dashboardStats = {
    totalProducts: products?.length || 0,
    activeProducts: products?.filter(p => p.isActive).length || 0,
    totalOrders: orders?.length || 0,
    pendingOrders: orders?.filter(o => o.status === 'pending').length || 0,
    totalRevenue: orders?.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0) || 0,
    thisMonthRevenue: orders?.filter(o => {
      const orderDate = new Date(o.createdAt);
      const now = new Date();
      return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear();
    }).reduce((sum, order) => sum + parseFloat(order.totalAmount), 0) || 0,
    avgOrderValue: orders?.length ? (orders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0) / orders.length) : 0,
    conversionRate: products?.length ? ((orders?.length || 0) / (products.reduce((sum, p) => sum + (p.totalViews || 0), 0) || 1)) * 100 : 0,
  };

  const TabButton = ({ id, label, icon: Icon, badge }: { id: string; label: string; icon: any; badge?: number }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors relative ${
        activeTab === id
          ? 'bg-burnt-orange text-white'
          : 'text-gray-600 hover:bg-sandy-brown/20'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
      {badge && badge > 0 && (
        <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-0 h-5">
          {badge}
        </Badge>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sandy-brown/5 to-burnt-orange/5">
      {/* Enhanced Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-burnt-orange to-firebrick rounded-xl flex items-center justify-center">
                <Package className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-dark-brown">
                  Seller Portal
                </h1>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>{vendor?.storeName || "Loading..."}</span>
                  {vendor?.isVerified && (
                    <Badge className="bg-green-100 text-green-800 flex items-center">
                      <Award className="h-3 w-3 mr-1" />
                      Verified Heritage Seller
                    </Badge>
                  )}
                  {vendor?.culturalIdentity && (
                    <Badge variant="outline" className="text-burnt-orange border-burnt-orange">
                      {vendor.culturalIdentity}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                <Badge className="ml-2 bg-red-500 text-white">3</Badge>
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Messages
                <Badge className="ml-2 bg-blue-500 text-white">7</Badge>
              </Button>
              <Button className="bg-burnt-orange hover:bg-firebrick">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Enhanced Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <nav className="space-y-2">
                <TabButton id="overview" label="Overview" icon={TrendingUp} />
                <TabButton id="products" label="Products" icon={Package} badge={products?.filter(p => !p.isActive).length} />
                <TabButton id="orders" label="Orders" icon={ShoppingCart} badge={dashboardStats.pendingOrders} />
                <TabButton id="analytics" label="Analytics" icon={BarChart3} />
                <TabButton id="cultural-tools" label="Cultural Stories" icon={PenTool} />
                <TabButton id="messages" label="Customer Messages" icon={MessageCircle} badge={7} />
                <TabButton id="payments" label="Earnings" icon={DollarSign} />
                <TabButton id="profile" label="Store Profile" icon={Globe} />
                <TabButton id="settings" label="Settings" icon={Settings} />
              </nav>

              {/* Quick Stats Card */}
              <div className="mt-8 p-4 bg-gradient-to-r from-burnt-orange/10 to-goldenrod/10 rounded-lg">
                <h4 className="font-semibold text-dark-brown mb-2">This Week</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Revenue</span>
                    <span className="font-bold text-burnt-orange">${dashboardStats.thisMonthRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Orders</span>
                    <span className="font-bold">{dashboardStats.totalOrders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Views</span>
                    <span className="font-bold">{products?.reduce((sum, p) => sum + (p.totalViews || 0), 0) || 0}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Enhanced Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-blue-100">Total Products</p>
                            <p className="text-3xl font-bold">{dashboardStats.totalProducts}</p>
                            <p className="text-sm text-blue-200">{dashboardStats.activeProducts} active</p>
                          </div>
                          <Package className="h-10 w-10 text-blue-200" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-green-100">Total Revenue</p>
                            <p className="text-3xl font-bold">${dashboardStats.totalRevenue.toFixed(0)}</p>
                            <p className="text-sm text-green-200">+12% this month</p>
                          </div>
                          <DollarSign className="h-10 w-10 text-green-200" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-purple-100">Orders</p>
                            <p className="text-3xl font-bold">{dashboardStats.totalOrders}</p>
                            <p className="text-sm text-purple-200">{dashboardStats.pendingOrders} pending</p>
                          </div>
                          <ShoppingCart className="h-10 w-10 text-purple-200" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-orange-100">Conversion Rate</p>
                            <p className="text-3xl font-bold">{dashboardStats.conversionRate.toFixed(1)}%</p>
                            <p className="text-sm text-orange-200">Above average</p>
                          </div>
                          <Target className="h-10 w-10 text-orange-200" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Cultural Heritage Showcase */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-goldenrod" />
                        Your Cultural Heritage Impact
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-burnt-orange/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Globe className="h-8 w-8 text-burnt-orange" />
                          </div>
                          <h4 className="font-semibold text-dark-brown">Cultural Reach</h4>
                          <p className="text-2xl font-bold text-burnt-orange">24 Countries</p>
                          <p className="text-sm text-gray-600">Customers discovering your heritage</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-goldenrod/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Heart className="h-8 w-8 text-goldenrod" />
                          </div>
                          <h4 className="font-semibold text-dark-brown">Story Engagement</h4>
                          <p className="text-2xl font-bold text-goldenrod">89%</p>
                          <p className="text-sm text-gray-600">Read your cultural stories</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Award className="h-8 w-8 text-green-600" />
                          </div>
                          <h4 className="font-semibold text-dark-brown">Heritage Rating</h4>
                          <p className="text-2xl font-bold text-green-600">4.9/5</p>
                          <p className="text-sm text-gray-600">Authenticity score</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity & Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Recent Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {orders && orders.length > 0 ? (
                          <div className="space-y-4">
                            {orders.slice(0, 5).map((order) => (
                              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-3 h-3 rounded-full ${
                                    order.status === 'delivered' ? 'bg-green-500' :
                                    order.status === 'shipped' ? 'bg-blue-500' :
                                    order.status === 'processing' ? 'bg-yellow-500' : 'bg-gray-400'
                                  }`}></div>
                                  <div>
                                    <p className="font-medium text-dark-brown">#{order.orderNumber}</p>
                                    <p className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-burnt-orange">${order.totalAmount}</p>
                                  <Badge variant={
                                    order.status === 'delivered' ? 'default' :
                                    order.status === 'shipped' ? 'secondary' : 'outline'
                                  }>
                                    {order.status}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">No orders yet</p>
                            <p className="text-sm text-gray-500">Orders will appear here once customers start purchasing</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button className="w-full justify-start bg-burnt-orange hover:bg-firebrick">
                          <Plus className="h-4 w-4 mr-2" />
                          Add New Product
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Upload className="h-4 w-4 mr-2" />
                          Bulk Upload Products
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <PenTool className="h-4 w-4 mr-2" />
                          Create Cultural Story
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="h-4 w-4 mr-2" />
                          Export Sales Report
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Settings className="h-4 w-4 mr-2" />
                          Update Store Settings
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              )}

              {activeTab === "cultural-tools" && (
                <motion.div
                  key="cultural-tools"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-display font-bold text-dark-brown">Cultural Storytelling Tools</h2>
                    <Button className="bg-burnt-orange hover:bg-firebrick">
                      <PenTool className="h-4 w-4 mr-2" />
                      Create New Story
                    </Button>
                  </div>

                  {/* Cultural Story Categories */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-burnt-orange/20 hover:border-burnt-orange/40 transition-colors cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-burnt-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Palette className="h-8 w-8 text-burnt-orange" />
                        </div>
                        <h3 className="font-semibold text-dark-brown mb-2">Origin Stories</h3>
                        <p className="text-gray-600 text-sm mb-4">Share the deep cultural heritage behind your products</p>
                        <Button variant="outline" size="sm">Create Story</Button>
                      </CardContent>
                    </Card>

                    <Card className="border-goldenrod/20 hover:border-goldenrod/40 transition-colors cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-goldenrod/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Hammer className="h-8 w-8 text-goldenrod" />
                        </div>
                        <h3 className="font-semibold text-dark-brown mb-2">Crafting Techniques</h3>
                        <p className="text-gray-600 text-sm mb-4">Document traditional methods and artisan skills</p>
                        <Button variant="outline" size="sm">Create Story</Button>
                      </CardContent>
                    </Card>

                    <Card className="border-green-500/20 hover:border-green-500/40 transition-colors cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Globe className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="font-semibold text-dark-brown mb-2">Cultural Significance</h3>
                        <p className="text-gray-600 text-sm mb-4">Explain traditional uses and ceremonial importance</p>
                        <Button variant="outline" size="sm">Create Story</Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Story Templates */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Suggested Story Templates</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-semibold text-dark-brown mb-2">Ancestral Connection Template</h4>
                          <p className="text-gray-600 text-sm mb-3">
                            Perfect for products with deep family traditions. Includes sections for family history, 
                            generational techniques, and cultural preservation.
                          </p>
                          <div className="flex justify-between items-center">
                            <div className="flex space-x-2">
                              <Badge variant="outline">Family Heritage</Badge>
                              <Badge variant="outline">Traditional Methods</Badge>
                            </div>
                            <Button size="sm" variant="outline">Use Template</Button>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-semibold text-dark-brown mb-2">Regional Craft Template</h4>
                          <p className="text-gray-600 text-sm mb-3">
                            Highlight the geographical and cultural significance of your craft within your region or tribe.
                          </p>
                          <div className="flex justify-between items-center">
                            <div className="flex space-x-2">
                              <Badge variant="outline">Regional Identity</Badge>
                              <Badge variant="outline">Cultural Context</Badge>
                            </div>
                            <Button size="sm" variant="outline">Use Template</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}