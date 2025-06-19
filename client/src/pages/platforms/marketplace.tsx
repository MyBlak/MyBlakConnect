import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ShoppingBag, 
  Search,
  Filter,
  Heart,
  Star,
  MapPin,
  Grid,
  List,
  ChevronDown,
  Plus,
  Eye,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  vendor: {
    name: string;
    location: string;
    verified: boolean;
  };
  images: string[];
  category: string;
  culturalTags: string[];
  region: string;
  rating: number;
  reviews: number;
  featured: boolean;
  inStock: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

const categories: Category[] = [
  { id: "fashion", name: "Fashion & Clothing", icon: "👗", count: 245 },
  { id: "beauty", name: "Beauty & Wellness", icon: "🧴", count: 189 },
  { id: "food", name: "Food & Spices", icon: "🌶️", count: 156 },
  { id: "art", name: "Art & Craft", icon: "🎨", count: 134 },
  { id: "jewelry", name: "Jewelry & Adornments", icon: "💍", count: 98 },
  { id: "books", name: "Books & Literature", icon: "📚", count: 87 },
  { id: "instruments", name: "Cultural Instruments", icon: "🥁", count: 76 },
  { id: "home", name: "Home & Lifestyle", icon: "🏠", count: 123 }
];

const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Authentic Kente Cloth Scarf",
    description: "Handwoven traditional Kente pattern from master artisans in Kumasi, Ghana",
    price: 89.99,
    originalPrice: 120.00,
    vendor: {
      name: "Asante Heritage Textiles",
      location: "Kumasi, Ghana",
      verified: true
    },
    images: ["/api/placeholder/300/300"],
    category: "fashion",
    culturalTags: ["Akan", "Ghana", "Traditional Weaving"],
    region: "West Africa",
    rating: 4.8,
    reviews: 127,
    featured: true,
    inStock: true
  },
  {
    id: "2",
    name: "Pure Shea Butter Collection",
    description: "Unrefined shea butter sourced directly from women's cooperatives in Burkina Faso",
    price: 34.99,
    vendor: {
      name: "Sahel Beauty Co-op",
      location: "Ouagadougou, Burkina Faso",
      verified: true
    },
    images: ["/api/placeholder/300/300"],
    category: "beauty",
    culturalTags: ["Burkina Faso", "Women's Cooperative", "Natural"],
    region: "West Africa",
    rating: 4.9,
    reviews: 89,
    featured: true,
    inStock: true
  },
  {
    id: "3",
    name: "Djembe Hand Drum",
    description: "Authentic djembe crafted from goatskin and hardwood by master drummers",
    price: 145.00,
    vendor: {
      name: "Mali Music Masters",
      location: "Bamako, Mali",
      verified: true
    },
    images: ["/api/placeholder/300/300"],
    category: "instruments",
    culturalTags: ["Mali", "Traditional Music", "Handcrafted"],
    region: "West Africa",
    rating: 4.7,
    reviews: 45,
    featured: false,
    inStock: true
  }
];

export default function Marketplace() {
  const { user, isAuthenticated, hasTier } = useAuth();
  const [products, setProducts] = useState<Product[]>(featuredProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState<string[]>([]);

  const canAccessPremiumProducts = hasTier("premium");
  const canWishlist = hasTier("basic");

  const toggleWishlist = (productId: string) => {
    if (!canWishlist) return;
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.culturalTags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-warm-beige">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <h1 className="font-display text-3xl font-bold text-dark-brown">
                MyBlak Marketplace
              </h1>
            </div>
            {isAuthenticated && user?.role === 'seller' && (
              <Link href="/vendor-dashboard">
                <Button className="bg-burnt-orange hover:bg-firebrick text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Seller Dashboard
                </Button>
              </Link>
            )}
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search for authentic African products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Categories */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedCategory === "all" 
                          ? "bg-burnt-orange text-white" 
                          : "hover:bg-gray-100"
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                          selectedCategory === category.id 
                            ? "bg-burnt-orange text-white" 
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span className="flex items-center">
                          <span className="mr-2">{category.icon}</span>
                          {category.name}
                        </span>
                        <span className="text-sm opacity-70">{category.count}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Access Level Notice */}
              {!isAuthenticated && (
                <Card className="border-golden-yellow">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Join MyBlak</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Sign up to access wishlists, reviews, and premium collections.
                    </p>
                    <Link href="/auth">
                      <Button className="w-full bg-golden-yellow text-dark-brown hover:bg-amber-400">
                        Sign Up Free
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              {isAuthenticated && !canAccessPremiumProducts && (
                <Card className="border-burnt-orange">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Upgrade to Premium</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Access exclusive collections and early product drops.
                    </p>
                    <Button className="w-full bg-burnt-orange text-white hover:bg-firebrick">
                      Upgrade Now
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredProducts.length} products
                {selectedCategory !== "all" && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              </p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-burnt-orange/10 to-golden-yellow/10 flex items-center justify-center">
                          <ShoppingBag className="h-16 w-16 text-burnt-orange/30" />
                        </div>
                        
                        {product.featured && (
                          <Badge className="absolute top-2 left-2 bg-golden-yellow text-dark-brown">
                            Featured
                          </Badge>
                        )}
                        
                        {canWishlist && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
                            onClick={() => toggleWishlist(product.id)}
                          >
                            <Heart 
                              className={`h-4 w-4 ${
                                wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''
                              }`} 
                            />
                          </Button>
                        )}

                        {product.vendor.verified && (
                          <Badge className="absolute bottom-2 left-2 bg-green-500 text-white text-xs">
                            Verified Vendor
                          </Badge>
                        )}
                      </div>

                      <CardContent className="p-4">
                        <div className="mb-2">
                          <h3 className="font-semibold text-dark-brown group-hover:text-burnt-orange transition-colors line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <MapPin className="h-3 w-3 mr-1" />
                          {product.vendor.location}
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {product.culturalTags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-golden-yellow text-golden-yellow" />
                            <span className="text-sm font-medium">{product.rating}</span>
                            <span className="text-xs text-gray-500">({product.reviews})</span>
                          </div>
                          <div className="text-right">
                            {product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                            <div className="font-bold text-burnt-orange">
                              ${product.price}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1 bg-burnt-orange hover:bg-firebrick text-white">
                            <ShoppingBag className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="grid md:grid-cols-4 gap-6">
                          <div className="aspect-square bg-gradient-to-br from-burnt-orange/10 to-golden-yellow/10 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="h-12 w-12 text-burnt-orange/30" />
                          </div>
                          
                          <div className="md:col-span-2 space-y-2">
                            <div className="flex items-start justify-between">
                              <h3 className="font-semibold text-lg text-dark-brown">{product.name}</h3>
                              {canWishlist && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => toggleWishlist(product.id)}
                                >
                                  <Heart 
                                    className={`h-4 w-4 ${
                                      wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''
                                    }`} 
                                  />
                                </Button>
                              )}
                            </div>
                            <p className="text-gray-600">{product.description}</p>
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPin className="h-3 w-3 mr-1" />
                              {product.vendor.name} • {product.vendor.location}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {product.culturalTags.map(tag => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-between">
                            <div className="text-right">
                              <div className="flex items-center justify-end space-x-1 mb-2">
                                <Star className="h-4 w-4 fill-golden-yellow text-golden-yellow" />
                                <span className="font-medium">{product.rating}</span>
                                <span className="text-sm text-gray-500">({product.reviews})</span>
                              </div>
                              {product.originalPrice && (
                                <div className="text-sm text-gray-500 line-through">
                                  ${product.originalPrice}
                                </div>
                              )}
                              <div className="text-2xl font-bold text-burnt-orange">
                                ${product.price}
                              </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Button className="flex-1 bg-burnt-orange hover:bg-firebrick text-white">
                                Add to Cart
                              </Button>
                              <Button variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}