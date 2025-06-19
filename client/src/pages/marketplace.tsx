import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Search, Filter, ShoppingCart, Heart, Star, MapPin, Tag } from "lucide-react";
import { Link } from "wouter";
import type { Product, Category, Vendor } from "@shared/schema";

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedCulturalTags, setSelectedCulturalTags] = useState<string[]>([]);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", searchTerm, selectedCategory, selectedCulturalTags],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (selectedCategory) params.append("categoryId", selectedCategory.toString());
      if (selectedCulturalTags.length > 0) params.append("culturalTags", selectedCulturalTags.join(","));
      
      const response = await fetch(`/api/products?${params}`);
      return response.json();
    },
  });

  const culturalTags = [
    "Yoruba", "Igbo", "Hausa", "Akan", "Zulu", "Amhara", "Swahili", "Berber",
    "Traditional", "Handwoven", "Beadwork", "Batik", "Kente", "Mud Cloth", "Indigo"
  ];

  const toggleCulturalTag = (tag: string) => {
    setSelectedCulturalTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-burnt-orange to-firebrick text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              MyBlak <span className="text-goldenrod">Marketplace</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Discover authentic African products, support local artisans, and connect with the heart of our continent's craftsmanship
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for products, artisans, or cultural items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl text-dark-brown text-lg focus:outline-none focus:ring-2 focus:ring-goldenrod"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h3 className="font-display font-bold text-xl text-dark-brown mb-6 flex items-center">
                <Filter className="mr-2 h-5 w-5" />
                Filters
              </h3>

              {/* Categories */}
              <div className="mb-8">
                <h4 className="font-semibold text-dark-brown mb-4">Categories</h4>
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

              {/* Cultural Tags */}
              <div>
                <h4 className="font-semibold text-dark-brown mb-4">Cultural Heritage</h4>
                <div className="flex flex-wrap gap-2">
                  {culturalTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleCulturalTag(tag)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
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
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                    <div className="h-64 bg-gray-200"></div>
                    <div className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products?.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative">
                      <div 
                        className="h-64 bg-cover bg-center"
                        style={{ backgroundImage: `url(${product.images?.[0] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'})` }}
                      >
                        <div className="absolute top-4 right-4 space-y-2">
                          <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                            <Heart className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
                        {product.culturalTags && product.culturalTags.length > 0 && (
                          <div className="absolute bottom-4 left-4">
                            <span className="bg-burnt-orange text-white px-2 py-1 rounded-full text-xs font-medium">
                              {product.culturalTags[0]}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className="p-6">
                        <h3 className="font-display font-semibold text-lg text-dark-brown mb-2 group-hover:text-burnt-orange transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {product.description}
                        </p>
                        
                        {product.regionOfOrigin && (
                          <div className="flex items-center text-xs text-gray-500 mb-3">
                            <MapPin className="h-3 w-3 mr-1" />
                            {product.regionOfOrigin}
                          </div>
                        )}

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
                          
                          <button className="bg-burnt-orange text-white px-4 py-2 rounded-lg hover:bg-firebrick transition-colors flex items-center space-x-2">
                            <ShoppingCart className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </button>
                        </div>

                        {product.story && (
                          <div className="mt-4 p-3 bg-sandy-brown/10 rounded-lg">
                            <p className="text-xs text-dark-brown/80 italic">
                              "{product.story.substring(0, 100)}..."
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {products && products.length === 0 && (
              <div className="text-center py-16">
                <h3 className="text-2xl font-bold text-gray-600 mb-4">No products found</h3>
                <p className="text-gray-500 mb-8">Try adjusting your search or filters</p>
                <button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory(null);
                    setSelectedCulturalTags([]);
                  }}
                  className="bg-burnt-orange text-white px-6 py-3 rounded-lg hover:bg-firebrick transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}