import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Filter, ShoppingCart, Heart, Star, MapPin, Tag, Eye, 
  ChevronDown, Grid, List, SlidersHorizontal, Globe, Award, Clock
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/navigation";
import type { Product, Category, Vendor } from "@shared/schema";

export default function EnhancedMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedCulturalTags, setSelectedCulturalTags] = useState<string[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", searchTerm, selectedCategory, selectedCulturalTags, selectedRegion, selectedCountry, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (selectedCategory) params.append("categoryId", selectedCategory.toString());
      if (selectedCulturalTags.length > 0) params.append("culturalTags", selectedCulturalTags.join(","));
      if (selectedRegion) params.append("region", selectedRegion);
      if (selectedCountry) params.append("country", selectedCountry);
      if (sortBy) params.append("sortBy", sortBy);
      
      const response = await fetch(`/api/products?${params}`);
      return response.json();
    },
  });

  // Enhanced cultural tags with regional context
  const culturalTags = [
    // West Africa
    "Yoruba", "Igbo", "Hausa", "Akan", "Ashanti", "Fon", "Wolof", "Fulani",
    // East Africa  
    "Kikuyu", "Luo", "Maasai", "Amhara", "Oromo", "Tigray", "Swahili",
    // Southern Africa
    "Zulu", "Xhosa", "Sotho", "Tswana", "Shona", "Ndebele",
    // North Africa
    "Berber", "Tuareg", "Kabyle", "Coptic",
    // Central Africa
    "Luba", "Kongo", "Fang", "Bamileke",
    // Traditional Crafts
    "Traditional", "Handwoven", "Beadwork", "Batik", "Kente", "Mud Cloth", "Indigo", "Tie-Dye",
    "Woodcarving", "Metalwork", "Pottery", "Basketry"
  ];

  const africanCountries = [
    "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cameroon", 
    "Cape Verde", "Central African Republic", "Chad", "Comoros", "Congo", "DR Congo",
    "Djibouti", "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia", 
    "Gabon", "Gambia", "Ghana", "Guinea", "Guinea-Bissau", "Ivory Coast", "Kenya", 
    "Lesotho", "Liberia", "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", 
    "Mauritius", "Morocco", "Mozambique", "Namibia", "Niger", "Nigeria", "Rwanda", 
    "São Tomé and Príncipe", "Senegal", "Seychelles", "Sierra Leone", "Somalia", 
    "South Africa", "South Sudan", "Sudan", "Tanzania", "Togo", "Tunisia", "Uganda", 
    "Zambia", "Zimbabwe"
  ];

  const regions = [
    "West Africa", "East Africa", "Southern Africa", "North Africa", "Central Africa"
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price_low", label: "Price: Low to High" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "popular", label: "Most Popular" },
  ];

  const toggleCulturalTag = (tag: string) => {
    setSelectedCulturalTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory(null);
    setSelectedCulturalTags([]);
    setSelectedRegion("");
    setSelectedCountry("");
    setPriceRange([0, 1000]);
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {/* Enhanced Header with Cultural Context */}
      <div className="bg-gradient-to-r from-burnt-orange via-firebrick to-dark-brown text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-4">
              <Globe className="h-8 w-8 mr-3" />
              <Badge className="bg-goldenrod text-dark-brown font-medium px-4 py-1">
                54 Countries • 2000+ Cultures
              </Badge>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              African <span className="text-goldenrod">Heritage</span> Marketplace
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto">
              Discover authentic products crafted by skilled artisans across Africa. 
              Each purchase supports cultural preservation and community empowerment.
            </p>
            
            {/* Enhanced Search with Filters */}
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <input
                  type="text"
                  placeholder="Search by product, artisan, culture, or region..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-16 pr-6 py-5 rounded-2xl text-dark-brown text-lg focus:outline-none focus:ring-4 focus:ring-goldenrod/30 border-2 border-transparent"
                />
                <Button
                  onClick={() => setShowFilters(!showFilters)}
                  variant="outline"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 border-burnt-orange text-burnt-orange hover:bg-burnt-orange hover:text-white"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>

              {/* Quick Filter Tags */}
              <div className="flex flex-wrap gap-2 justify-center">
                {["Traditional Crafts", "Fashion", "Art", "Jewelry", "Beauty", "Food"].map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white hover:text-burnt-orange"
                    onClick={() => {
                      const categoryMap: { [key: string]: number } = {
                        "Fashion": 1, "Art": 2, "Beauty": 3, "Food": 4, "Jewelry": 5
                      };
                      if (categoryMap[tag]) {
                        setSelectedCategory(categoryMap[tag]);
                      }
                    }}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              {products?.length || 0} products found
            </span>
            {(selectedCulturalTags.length > 0 || selectedCategory || selectedRegion) && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
                className="text-burnt-orange border-burnt-orange hover:bg-burnt-orange hover:text-white"
              >
                Clear all
              </Button>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-burnt-orange"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>

            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-burnt-orange" : ""}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "bg-burnt-orange" : ""}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Enhanced Filters Sidebar */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="lg:col-span-1"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-xl text-dark-brown flex items-center">
                      <Filter className="mr-2 h-5 w-5" />
                      Discover by Heritage
                    </h3>
                  </div>

                  {/* Categories */}
                  <div>
                    <h4 className="font-semibold text-dark-brown mb-3">Product Categories</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          selectedCategory === null 
                            ? 'bg-burnt-orange text-white' 
                            : 'hover:bg-sandy-brown/20 text-gray-700'
                        }`}
                      >
                        All Categories
                      </button>
                      {categories?.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            selectedCategory === category.id 
                              ? 'bg-burnt-orange text-white' 
                              : 'hover:bg-sandy-brown/20 text-gray-700'
                          }`}
                        >
                          <span className="mr-2">{category.icon}</span>
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Regional Filter */}
                  <div>
                    <h4 className="font-semibold text-dark-brown mb-3">Region</h4>
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-burnt-orange"
                    >
                      <option value="">All Regions</option>
                      {regions.map((region) => (
                        <option key={region} value={region}>{region}</option>
                      ))}
                    </select>
                  </div>

                  {/* Country Filter */}
                  <div>
                    <h4 className="font-semibold text-dark-brown mb-3">Country</h4>
                    <select
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-burnt-orange"
                    >
                      <option value="">All Countries</option>
                      {africanCountries.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                  </div>

                  {/* Cultural Heritage Tags */}
                  <div>
                    <h4 className="font-semibold text-dark-brown mb-3">Cultural Heritage</h4>
                    <div className="max-h-48 overflow-y-auto">
                      <div className="grid grid-cols-1 gap-2">
                        {culturalTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleCulturalTag(tag)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                              selectedCulturalTags.includes(tag)
                                ? 'bg-burnt-orange text-white'
                                : 'bg-sandy-brown/20 text-dark-brown hover:bg-sandy-brown/40'
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Selected Filters Summary */}
                  {(selectedCulturalTags.length > 0 || selectedCategory || selectedRegion || selectedCountry) && (
                    <div>
                      <h4 className="font-semibold text-dark-brown mb-3">Active Filters</h4>
                      <div className="space-y-2">
                        {selectedCategory && (
                          <Badge variant="secondary" className="mr-2">
                            Category: {categories?.find(c => c.id === selectedCategory)?.name}
                          </Badge>
                        )}
                        {selectedRegion && (
                          <Badge variant="secondary" className="mr-2">
                            Region: {selectedRegion}
                          </Badge>
                        )}
                        {selectedCountry && (
                          <Badge variant="secondary" className="mr-2">
                            Country: {selectedCountry}
                          </Badge>
                        )}
                        {selectedCulturalTags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="mr-2">
                            {tag}
                          </Badge>
                        ))}
                        {selectedCulturalTags.length > 3 && (
                          <Badge variant="secondary">
                            +{selectedCulturalTags.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Products Grid */}
          <div className={`${showFilters || window.innerWidth >= 1024 ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
            {isLoading ? (
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden animate-pulse">
                    <div className="h-64 bg-gray-200"></div>
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {Array.isArray(products) && products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    <div className={`relative ${viewMode === 'list' ? 'w-1/3' : ''}`}>
                      <div 
                        className={`bg-cover bg-center ${viewMode === 'list' ? 'h-full' : 'h-64'}`}
                        style={{ backgroundImage: `url(${product.images?.[0] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'})` }}
                      >
                        {/* Overlay Icons */}
                        <div className="absolute top-4 right-4 space-y-2">
                          <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                            <Heart className="h-4 w-4 text-gray-600" />
                          </button>
                          <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                            <Eye className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>

                        {/* Cultural Heritage Badge */}
                        {product.culturalTags && product.culturalTags.length > 0 && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-burnt-orange/90 text-white backdrop-blur-sm">
                              {product.culturalTags[0]}
                            </Badge>
                          </div>
                        )}

                        {/* Featured Badge */}
                        {product.isFeatured && (
                          <div className="absolute bottom-4 left-4">
                            <Badge className="bg-goldenrod text-dark-brown flex items-center">
                              <Award className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                      {/* Product Header */}
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-display font-semibold text-lg text-dark-brown group-hover:text-burnt-orange transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        {product.averageRating && product.averageRating !== "0.00" && (
                          <div className="flex items-center text-sm">
                            <Star className="h-4 w-4 fill-goldenrod text-goldenrod mr-1" />
                            {product.averageRating}
                          </div>
                        )}
                      </div>

                      {/* Cultural Context */}
                      <div className="space-y-2 mb-4">
                        {product.regionOfOrigin && (
                          <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="h-3 w-3 mr-1" />
                            {product.regionOfOrigin}
                            {product.countryOfOrigin && `, ${product.countryOfOrigin}`}
                          </div>
                        )}
                        
                        {product.tribalOrigin && (
                          <div className="flex items-center text-sm text-burnt-orange">
                            <Globe className="h-3 w-3 mr-1" />
                            {product.tribalOrigin} Heritage
                          </div>
                        )}

                        {product.craftingTime && (
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-3 w-3 mr-1" />
                            Crafted in {product.craftingTime}
                          </div>
                        )}
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {product.description}
                      </p>

                      {/* Cultural Tags */}
                      {product.culturalTags && product.culturalTags.length > 1 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {product.culturalTags.slice(1, 4).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {product.culturalTags.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{product.culturalTags.length - 4}
                            </Badge>
                          )}
                        </div>
                      )}

                      {/* Price and Actions */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-burnt-orange">
                            ${product.price}
                          </span>
                          {product.compareAtPrice && (
                            <span className="text-sm text-gray-500 line-through ml-2">
                              ${product.compareAtPrice}
                            </span>
                          )}
                        </div>
                        
                        <Button className="bg-burnt-orange text-white hover:bg-firebrick transition-colors flex items-center space-x-2">
                          <ShoppingCart className="h-4 w-4" />
                          <span>Add to Cart</span>
                        </Button>
                      </div>

                      {/* Cultural Story Preview */}
                      {product.story && (
                        <div className="mt-4 p-3 bg-sandy-brown/10 rounded-lg">
                          <p className="text-xs text-dark-brown/80 italic">
                            "{product.story.substring(0, 120)}..."
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* No Products Found */}
            {products && products.length === 0 && (
              <div className="text-center py-16">
                <div className="mb-6">
                  <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-600 mb-4">No products found</h3>
                  <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    We couldn't find any products matching your cultural heritage and filter criteria. 
                    Try adjusting your search or explore different regions.
                  </p>
                </div>
                <div className="space-x-4">
                  <Button 
                    onClick={clearAllFilters}
                    className="bg-burnt-orange text-white hover:bg-firebrick"
                  >
                    Clear All Filters
                  </Button>
                  <Button variant="outline">
                    Browse All Products
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}