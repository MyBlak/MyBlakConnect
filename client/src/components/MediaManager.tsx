import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Image, 
  Video, 
  Music, 
  FileText,
  Download,
  Share2,
  Edit,
  Trash2,
  Eye,
  Heart,
  MessageSquare,
  Play,
  Calendar,
  User,
  Tag,
  MoreHorizontal,
  SortAsc,
  SortDesc
} from "lucide-react";

interface MediaItem {
  id: string;
  title: string;
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  thumbnail: string;
  size: number;
  duration?: number;
  uploadedBy: {
    name: string;
    avatar: string;
  };
  uploadedAt: Date;
  tags: string[];
  category: string;
  platform: string;
  views: number;
  likes: number;
  downloads: number;
  status: 'published' | 'draft' | 'archived';
  culturalOrigin?: string;
}

interface MediaManagerProps {
  onSelect?: (items: MediaItem[]) => void;
  multiSelect?: boolean;
  filterByType?: string[];
}

export default function MediaManager({ onSelect, multiSelect = false, filterByType }: MediaManagerProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('uploadedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data
  const mediaItems: MediaItem[] = [
    {
      id: '1',
      title: 'African Sunset Documentary',
      type: 'video',
      url: '/api/placeholder/800/450',
      thumbnail: '/api/placeholder/300/200',
      size: 45678912,
      duration: 3600,
      uploadedBy: { name: 'Amara Okonkwo', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-19T10:30:00'),
      tags: ['documentary', 'sunset', 'nature'],
      category: 'Documentary',
      platform: 'TV Platform',
      views: 12540,
      likes: 892,
      downloads: 156,
      status: 'published',
      culturalOrigin: 'West Africa'
    },
    {
      id: '2',
      title: 'Traditional Kente Patterns',
      type: 'image',
      url: '/api/placeholder/800/600',
      thumbnail: '/api/placeholder/300/200',
      size: 2456789,
      uploadedBy: { name: 'Kwame Asante', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-19T09:15:00'),
      tags: ['kente', 'textile', 'traditional'],
      category: 'Art & Crafts',
      platform: 'Marketplace',
      views: 8760,
      likes: 654,
      downloads: 203,
      status: 'published',
      culturalOrigin: 'Ghana'
    },
    {
      id: '3',
      title: 'Yoruba Language Lesson 1',
      type: 'audio',
      url: '/api/placeholder/300/300',
      thumbnail: '/api/placeholder/300/200',
      size: 8945678,
      duration: 1800,
      uploadedBy: { name: 'Olu Fadipe', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-19T08:45:00'),
      tags: ['yoruba', 'language', 'lesson'],
      category: 'Education',
      platform: 'Language Hub',
      views: 5420,
      likes: 432,
      downloads: 78,
      status: 'published',
      culturalOrigin: 'Nigeria'
    },
    {
      id: '4',
      title: 'Ancient Mali Empire Research',
      type: 'document',
      url: '/api/placeholder/600/800',
      thumbnail: '/api/placeholder/300/200',
      size: 1234567,
      uploadedBy: { name: 'Dr. Zara Mwangi', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-19T07:20:00'),
      tags: ['mali', 'history', 'empire'],
      category: 'Research',
      platform: 'Research Portal',
      views: 3210,
      likes: 234,
      downloads: 89,
      status: 'published',
      culturalOrigin: 'Mali'
    },
    {
      id: '5',
      title: 'Ethiopian Coffee Ceremony',
      type: 'video',
      url: '/api/placeholder/800/450',
      thumbnail: '/api/placeholder/300/200',
      size: 67890123,
      duration: 2700,
      uploadedBy: { name: 'Meron Teshome', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-18T16:30:00'),
      tags: ['coffee', 'ceremony', 'tradition'],
      category: 'Cultural',
      platform: 'TV Platform',
      views: 15670,
      likes: 1203,
      downloads: 289,
      status: 'published',
      culturalOrigin: 'Ethiopia'
    },
    {
      id: '6',
      title: 'Swahili Proverbs Collection',
      type: 'audio',
      url: '/api/placeholder/300/300',
      thumbnail: '/api/placeholder/300/200',
      size: 5678901,
      duration: 900,
      uploadedBy: { name: 'Nia Osei', avatar: '/api/placeholder/32/32' },
      uploadedAt: new Date('2024-06-18T14:15:00'),
      tags: ['swahili', 'proverbs', 'wisdom'],
      category: 'Education',
      platform: 'Language Hub',
      views: 7890,
      likes: 567,
      downloads: 123,
      status: 'draft',
      culturalOrigin: 'East Africa'
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return Music;
      case 'document': return FileText;
      default: return FileText;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredItems = mediaItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchesFilterByType = !filterByType || filterByType.includes(item.type);
    
    return matchesSearch && matchesType && matchesStatus && matchesFilterByType;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    let aVal, bVal;
    
    switch (sortBy) {
      case 'title':
        aVal = a.title.toLowerCase();
        bVal = b.title.toLowerCase();
        break;
      case 'size':
        aVal = a.size;
        bVal = b.size;
        break;
      case 'views':
        aVal = a.views;
        bVal = b.views;
        break;
      case 'uploadedAt':
      default:
        aVal = a.uploadedAt.getTime();
        bVal = b.uploadedAt.getTime();
        break;
    }
    
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const toggleSelection = (itemId: string) => {
    if (multiSelect) {
      setSelectedItems(prev => 
        prev.includes(itemId) 
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setSelectedItems([itemId]);
    }
  };

  const selectedMediaItems = mediaItems.filter(item => selectedItems.includes(item.id));

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">Media Library</h3>
          <p className="text-sm text-muted-foreground">
            {filteredItems.length} files • {selectedItems.length} selected
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search media..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32">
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
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="uploadedAt">Date</SelectItem>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="size">Size</SelectItem>
              <SelectItem value="views">Views</SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
          </Button>
          
          <div className="flex rounded-md border">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Media Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedItems.map((item) => {
            const IconComponent = getFileIcon(item.type);
            const isSelected = selectedItems.includes(item.id);
            
            return (
              <Card 
                key={item.id} 
                className={`group cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-amber-500 bg-amber-50' : 'hover:shadow-md'
                }`}
                onClick={() => toggleSelection(item.id)}
              >
                <div className="relative">
                  {multiSelect && (
                    <Checkbox
                      checked={isSelected}
                      className="absolute top-2 left-2 z-10 bg-white border-2"
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                  
                  <div className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden relative">
                    {item.type === 'image' || item.type === 'video' ? (
                      <>
                        <img 
                          src={item.thumbnail} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        {item.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-black/50 rounded-full p-2">
                              <Play className="h-6 w-6 text-white fill-white" />
                            </div>
                          </div>
                        )}
                        {item.duration && (
                          <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                            {formatDuration(item.duration)}
                          </Badge>
                        )}
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <IconComponent className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-3">
                  <h4 className="font-medium text-sm truncate mb-1">{item.title}</h4>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span>{formatFileSize(item.size)}</span>
                    <Badge variant="outline" className="text-xs">
                      {item.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Eye className="h-3 w-3" />
                    <span>{item.views.toLocaleString()}</span>
                    <Heart className="h-3 w-3" />
                    <span>{item.likes}</span>
                    <Download className="h-3 w-3" />
                    <span>{item.downloads}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={item.uploadedBy.avatar} />
                      <AvatarFallback className="text-xs">
                        {item.uploadedBy.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground truncate">
                      {item.uploadedBy.name}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {sortedItems.map((item) => {
            const IconComponent = getFileIcon(item.type);
            const isSelected = selectedItems.includes(item.id);
            
            return (
              <Card 
                key={item.id}
                className={`cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-amber-500 bg-amber-50' : 'hover:shadow-sm'
                }`}
                onClick={() => toggleSelection(item.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    {multiSelect && (
                      <Checkbox
                        checked={isSelected}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                    
                    <div className="flex-shrink-0">
                      {item.type === 'image' || item.type === 'video' ? (
                        <div className="relative">
                          <img 
                            src={item.thumbnail} 
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          {item.type === 'video' && (
                            <Play className="absolute inset-0 m-auto h-4 w-4 text-white" />
                          )}
                        </div>
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{item.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{formatFileSize(item.size)}</span>
                        <span>{item.uploadedBy.name}</span>
                        <span>{item.uploadedAt.toLocaleDateString()}</span>
                        <Badge variant="outline" className="text-xs">
                          {item.platform}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{item.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span>{item.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>{item.downloads}</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Selection Actions */}
      {selectedItems.length > 0 && onSelect && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white border rounded-lg shadow-lg p-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">
              {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} selected
            </span>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setSelectedItems([])}>
                Clear
              </Button>
              <Button onClick={() => onSelect(selectedMediaItems)}>
                Use Selected
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}