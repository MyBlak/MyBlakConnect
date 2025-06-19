import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Trash2, 
  Edit3, 
  Download, 
  Share2, 
  Eye,
  MoreVertical,
  Image,
  Video,
  Music,
  FileText,
  Calendar,
  User,
  Tag,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MediaUpload } from "./MediaUpload";

interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'document';
  size: number;
  url: string;
  thumbnail?: string;
  uploadDate: Date;
  uploader: string;
  category: string;
  description?: string;
  culturalOrigin?: string;
  tags: string[];
  views: number;
  downloads: number;
}

interface MediaManagerProps {
  showUpload?: boolean;
  onMediaSelect?: (media: MediaItem) => void;
  selectedMediaIds?: string[];
  multiSelect?: boolean;
}

export function MediaManager({ 
  showUpload = true, 
  onMediaSelect,
  selectedMediaIds = [],
  multiSelect = false 
}: MediaManagerProps) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MediaItem[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Sample media data - in real app this would come from API
  useEffect(() => {
    const sampleMedia: MediaItem[] = [
      {
        id: '1',
        name: 'Kente Weaving Process.mp4',
        type: 'video',
        size: 25600000,
        url: '/media/kente-weaving.mp4',
        thumbnail: '/thumbnails/kente-weaving.jpg',
        uploadDate: new Date('2024-12-15'),
        uploader: 'Kwame Asante',
        category: 'Traditional Crafts',
        description: 'Traditional Kente cloth weaving demonstration',
        culturalOrigin: 'Ashanti, Ghana',
        tags: ['kente', 'weaving', 'traditional', 'ghana', 'ashanti'],
        views: 1247,
        downloads: 89
      },
      {
        id: '2',
        name: 'Griot Songs Collection.mp3',
        type: 'audio',
        size: 8400000,
        url: '/media/griot-songs.mp3',
        uploadDate: new Date('2024-12-10'),
        uploader: 'Fatima Diallo',
        category: 'Music & Folklore',
        description: 'Traditional Mandinka griot songs and stories',
        culturalOrigin: 'Mandinka, Mali',
        tags: ['griot', 'music', 'storytelling', 'mali', 'mandinka'],
        views: 892,
        downloads: 156
      },
      {
        id: '3',
        name: 'Maasai Ceremony Photos.zip',
        type: 'image',
        size: 45200000,
        url: '/media/maasai-ceremony.zip',
        thumbnail: '/thumbnails/maasai-ceremony.jpg',
        uploadDate: new Date('2024-12-08'),
        uploader: 'John Kiplagat',
        category: 'Cultural Events',
        description: 'Photos from traditional Maasai coming-of-age ceremony',
        culturalOrigin: 'Maasai, Kenya',
        tags: ['maasai', 'ceremony', 'tradition', 'kenya', 'photos'],
        views: 2156,
        downloads: 234
      },
      {
        id: '4',
        name: 'Yoruba Proverbs Collection.pdf',
        type: 'document',
        size: 3200000,
        url: '/media/yoruba-proverbs.pdf',
        uploadDate: new Date('2024-12-05'),
        uploader: 'Adunni Ogundimu',
        category: 'Literature',
        description: 'Collection of traditional Yoruba proverbs with translations',
        culturalOrigin: 'Yoruba, Nigeria',
        tags: ['yoruba', 'proverbs', 'wisdom', 'nigeria', 'literature'],
        views: 743,
        downloads: 167
      },
      {
        id: '5',
        name: 'Ethiopian Coffee Ceremony.mp4',
        type: 'video',
        size: 32100000,
        url: '/media/coffee-ceremony.mp4',
        thumbnail: '/thumbnails/coffee-ceremony.jpg',
        uploadDate: new Date('2024-12-03'),
        uploader: 'Almaz Tekle',
        category: 'Cultural Practices',
        description: 'Traditional Ethiopian coffee ceremony demonstration',
        culturalOrigin: 'Ethiopian',
        tags: ['coffee', 'ceremony', 'ethiopia', 'tradition', 'culture'],
        views: 1654,
        downloads: 123
      }
    ];
    setMediaItems(sampleMedia);
    setFilteredItems(sampleMedia);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = mediaItems;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.culturalOrigin?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filterType);
    }

    // Apply category filter
    if (filterCategory !== 'all') {
      filtered = filtered.filter(item => item.category === filterCategory);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.uploadDate.getTime() - a.uploadDate.getTime();
        case 'oldest':
          return a.uploadDate.getTime() - b.uploadDate.getTime();
        case 'name':
          return a.name.localeCompare(b.name);
        case 'size':
          return b.size - a.size;
        case 'popular':
          return b.views - a.views;
        default:
          return 0;
      }
    });

    setFilteredItems(filtered);
  }, [mediaItems, searchQuery, filterType, filterCategory, sortBy]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return Music;
      default: return FileText;
    }
  };

  const getFileTypeColor = (type: string) => {
    switch (type) {
      case 'image': return 'bg-blue-100 text-blue-800';
      case 'video': return 'bg-purple-100 text-purple-800';
      case 'audio': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleMediaClick = (item: MediaItem) => {
    onMediaSelect?.(item);
  };

  const handleUploadComplete = (newFiles: any[]) => {
    // Convert uploaded files to MediaItem format
    const newMediaItems: MediaItem[] = newFiles.map(file => ({
      id: file.id,
      name: file.name,
      type: file.type,
      size: file.size,
      url: file.preview || '/placeholder-media.jpg',
      thumbnail: file.preview,
      uploadDate: new Date(),
      uploader: 'Current User',
      category: file.metadata?.category || 'Uncategorized',
      description: file.metadata?.description,
      culturalOrigin: file.metadata?.culturalOrigin,
      tags: file.metadata?.tags || [],
      views: 0,
      downloads: 0
    }));

    setMediaItems(prev => [...newMediaItems, ...prev]);
    setShowUploadModal(false);
  };

  const categories = Array.from(new Set(mediaItems.map(item => item.category)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-dark-brown">Media Library</h2>
          <p className="text-gray-600">Manage your cultural media collection</p>
        </div>
        {showUpload && (
          <Button 
            onClick={() => setShowUploadModal(true)}
            className="bg-burnt-orange hover:bg-burnt-orange/90"
          >
            Upload Media
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search media files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="image">Images</SelectItem>
                  <SelectItem value="video">Videos</SelectItem>
                  <SelectItem value="audio">Audio</SelectItem>
                  <SelectItem value="document">Documents</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="oldest">Oldest</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="size">Size</SelectItem>
                  <SelectItem value="popular">Popular</SelectItem>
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
        </CardContent>
      </Card>

      {/* Media Grid/List */}
      <div className={`grid gap-4 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1'
      }`}>
        <AnimatePresence>
          {filteredItems.map((item, index) => {
            const IconComponent = getFileIcon(item.type);
            const isSelected = selectedMediaIds.includes(item.id);
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-burnt-orange' : ''
                  } ${viewMode === 'list' ? 'hover:bg-gray-50' : ''}`}
                  onClick={() => handleMediaClick(item)}
                >
                  <CardContent className={`${viewMode === 'grid' ? 'p-4' : 'p-4'}`}>
                    {viewMode === 'grid' ? (
                      // Grid View
                      <div className="space-y-3">
                        {/* Thumbnail */}
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative group">
                          {item.thumbnail ? (
                            <img 
                              src={item.thumbnail} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <IconComponent className="w-12 h-12 text-gray-400" />
                            </div>
                          )}
                          
                          {/* Overlay actions */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                            <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Type badge */}
                          <Badge className={`absolute top-2 left-2 ${getFileTypeColor(item.type)}`}>
                            {item.type}
                          </Badge>
                        </div>

                        {/* File info */}
                        <div className="space-y-2">
                          <h3 className="font-medium text-dark-brown truncate" title={item.name}>
                            {item.name}
                          </h3>
                          
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{formatFileSize(item.size)}</span>
                            <span>{item.views} views</span>
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Edit3 className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // List View
                      <div className="flex items-center space-x-4">
                        {/* Thumbnail */}
                        <div className="w-16 h-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                          {item.thumbnail ? (
                            <img 
                              src={item.thumbnail} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <IconComponent className="w-6 h-6 text-gray-400" />
                            </div>
                          )}
                        </div>

                        {/* File details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-dark-brown truncate">
                            {item.name}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <Badge className={`${getFileTypeColor(item.type)} text-xs`}>
                              {item.type}
                            </Badge>
                            <span>{formatFileSize(item.size)}</span>
                            <span className="flex items-center space-x-1">
                              <User className="w-3 h-3" />
                              <span>{item.uploader}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>{item.uploadDate.toLocaleDateString()}</span>
                            </span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-gray-600 truncate mt-1">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center space-x-2">
                          <div className="text-sm text-gray-500 text-right">
                            <div>{item.views} views</div>
                            <div>{item.downloads} downloads</div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit3 className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="w-4 h-4 mr-2" />
                                Download
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Share2 className="w-4 h-4 mr-2" />
                                Share
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Image className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No media found</h3>
          <p className="text-gray-500 mb-4">
            {searchQuery || filterType !== 'all' || filterCategory !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'Upload your first media file to get started'}
          </p>
          {showUpload && (
            <Button 
              onClick={() => setShowUploadModal(true)}
              className="bg-burnt-orange hover:bg-burnt-orange/90"
            >
              Upload Media
            </Button>
          )}
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-dark-brown">Upload Media</h2>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowUploadModal(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="p-6">
              <MediaUpload onUploadComplete={handleUploadComplete} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}