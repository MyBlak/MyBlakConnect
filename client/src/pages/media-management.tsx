import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Upload, 
  Folder, 
  Settings, 
  BarChart3,
  Users,
  Shield,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MediaManager } from "@/components/MediaManager";
import { MediaUpload } from "@/components/MediaUpload";
import { useAuth } from "@/hooks/useAuth";

export default function MediaManagement() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('library');

  const stats = {
    totalFiles: 1247,
    totalSize: '8.4 GB',
    monthlyUploads: 156,
    popularDownloads: 342
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-warm-beige">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-dark-brown">Media Management</h1>
                <p className="text-gray-600">Manage your cultural media collection</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="hidden sm:flex">
                {user?.role || 'User'}
              </Badge>
              <Button className="bg-burnt-orange hover:bg-burnt-orange/90">
                <Upload className="w-4 h-4 mr-2" />
                Quick Upload
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Folder className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Files</p>
                    <p className="text-2xl font-bold text-dark-brown">{stats.totalFiles.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Storage Used</p>
                    <p className="text-2xl font-bold text-dark-brown">{stats.totalSize}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Upload className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">This Month</p>
                    <p className="text-2xl font-bold text-dark-brown">{stats.monthlyUploads}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Downloads</p>
                    <p className="text-2xl font-bold text-dark-brown">{stats.popularDownloads}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-dark-brown">Media Library</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-4 lg:grid-cols-6 mb-6">
                  <TabsTrigger value="library">Library</TabsTrigger>
                  <TabsTrigger value="upload">Upload</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                  <TabsTrigger value="permissions" className="hidden lg:flex">
                    Permissions
                  </TabsTrigger>
                  <TabsTrigger value="help" className="hidden lg:flex">
                    Help
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="library" className="mt-0">
                  <MediaManager />
                </TabsContent>

                <TabsContent value="upload" className="mt-0">
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-dark-brown mb-2">
                        Upload New Media
                      </h3>
                      <p className="text-gray-600">
                        Add images, videos, audio files, and documents to your cultural collection
                      </p>
                    </div>
                    <MediaUpload />
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="mt-0">
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Popular Content</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Kente Weaving Video</span>
                              <Badge variant="outline">1,247 views</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Griot Songs Collection</span>
                              <Badge variant="outline">892 views</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Maasai Ceremony Photos</span>
                              <Badge variant="outline">743 views</Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="text-sm">
                              <span className="font-medium">156 files</span> uploaded this month
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">2.3 GB</span> storage used
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">342 downloads</span> by users
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Content Types</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Images</span>
                              <Badge className="bg-blue-100 text-blue-800">45%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Videos</span>
                              <Badge className="bg-purple-100 text-purple-800">30%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Audio</span>
                              <Badge className="bg-green-100 text-green-800">15%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Documents</span>
                              <Badge className="bg-gray-100 text-gray-800">10%</Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Upload Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Maximum File Size
                            </label>
                            <select className="w-full p-2 border rounded-md">
                              <option>50 MB</option>
                              <option>100 MB</option>
                              <option>500 MB</option>
                              <option>1 GB</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Auto-categorization
                            </label>
                            <select className="w-full p-2 border rounded-md">
                              <option>Enabled</option>
                              <option>Disabled</option>
                            </select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Privacy Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Make uploads public by default</div>
                            <div className="text-sm text-gray-600">New uploads will be visible to all users</div>
                          </div>
                          <input type="checkbox" className="toggle" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Allow downloads</div>
                            <div className="text-sm text-gray-600">Users can download your media files</div>
                          </div>
                          <input type="checkbox" className="toggle" defaultChecked />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="permissions" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center">
                          <Shield className="w-5 h-5 mr-2" />
                          Access Permissions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 border rounded-lg">
                            <div className="font-medium mb-2">Upload Permissions</div>
                            <p className="text-sm text-gray-600 mb-3">
                              Control who can upload media to your collection
                            </p>
                            <select className="w-full p-2 border rounded-md">
                              <option>Only me</option>
                              <option>Team members</option>
                              <option>All verified users</option>
                              <option>Everyone</option>
                            </select>
                          </div>
                          
                          <div className="p-4 border rounded-lg">
                            <div className="font-medium mb-2">View Permissions</div>
                            <p className="text-sm text-gray-600 mb-3">
                              Control who can view your media files
                            </p>
                            <select className="w-full p-2 border rounded-md">
                              <option>Public</option>
                              <option>Registered users only</option>
                              <option>Team members only</option>
                              <option>Private</option>
                            </select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="help" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center">
                          <HelpCircle className="w-5 h-5 mr-2" />
                          Help & Support
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-medium mb-2">Supported File Types</h3>
                            <div className="text-sm text-gray-600 space-y-1">
                              <div><strong>Images:</strong> JPG, PNG, GIF, WEBP, SVG</div>
                              <div><strong>Videos:</strong> MP4, MOV, AVI, WMV, MKV</div>
                              <div><strong>Audio:</strong> MP3, WAV, AAC, FLAC, OGG</div>
                              <div><strong>Documents:</strong> PDF, DOC, DOCX, TXT, RTF</div>
                            </div>
                          </div>
                          
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-medium mb-2">Upload Guidelines</h3>
                            <div className="text-sm text-gray-600 space-y-1">
                              <div>• Maximum file size: 50MB per file</div>
                              <div>• Maximum 10 files per upload session</div>
                              <div>• Files should be culturally relevant and authentic</div>
                              <div>• Include accurate cultural origin information</div>
                              <div>• Use descriptive titles and descriptions</div>
                            </div>
                          </div>

                          <div className="p-4 border rounded-lg">
                            <h3 className="font-medium mb-2">Need More Help?</h3>
                            <p className="text-sm text-gray-600 mb-3">
                              Contact our support team for assistance with media management
                            </p>
                            <Button variant="outline">
                              Contact Support
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}