import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Upload, 
  X, 
  File, 
  Image, 
  Video, 
  Music, 
  FileText,
  Check,
  AlertCircle,
  Eye,
  Download
} from "lucide-react";

interface MediaFile {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  url?: string;
  thumbnail?: string;
  metadata?: {
    title?: string;
    description?: string;
    tags?: string[];
    category?: string;
    platform?: string;
    culturalOrigin?: string;
  };
}

interface MediaUploadProps {
  onUploadComplete?: (files: MediaFile[]) => void;
  acceptedTypes?: string[];
  maxFiles?: number;
  maxFileSize?: number;
}

export default function MediaUpload({ 
  onUploadComplete, 
  acceptedTypes = ['image/*', 'video/*', 'audio/*', 'application/pdf'],
  maxFiles = 10,
  maxFileSize = 100 * 1024 * 1024 // 100MB
}: MediaUploadProps) {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.startsWith('video/')) return Video;
    if (type.startsWith('audio/')) return Music;
    if (type.includes('pdf')) return FileText;
    return File;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (selectedFiles: File[]) => {
    const validFiles = selectedFiles
      .filter(file => file.size <= maxFileSize)
      .slice(0, maxFiles - files.length)
      .map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        progress: 0,
        status: 'uploading' as const,
        metadata: {
          title: file.name.replace(/\.[^/.]+$/, ""),
          description: "",
          tags: [],
          category: "",
          platform: "",
          culturalOrigin: ""
        }
      }));

    setFiles(prev => [...prev, ...validFiles]);

    // Simulate upload progress
    validFiles.forEach(file => {
      simulateUpload(file.id);
    });
  };

  const simulateUpload = (fileId: string) => {
    const interval = setInterval(() => {
      setFiles(prev => prev.map(file => {
        if (file.id === fileId) {
          const newProgress = Math.min(file.progress + Math.random() * 20, 100);
          return {
            ...file,
            progress: newProgress,
            status: newProgress === 100 ? 'completed' : 'uploading',
            url: newProgress === 100 ? `/api/placeholder/400/300` : undefined,
            thumbnail: newProgress === 100 ? `/api/placeholder/150/150` : undefined
          };
        }
        return file;
      }));
    }, 500);

    setTimeout(() => {
      clearInterval(interval);
      setFiles(prev => prev.map(file => 
        file.id === fileId 
          ? { ...file, progress: 100, status: 'completed', url: `/api/placeholder/400/300`, thumbnail: `/api/placeholder/150/150` }
          : file
      ));
    }, 3000);
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const updateFileMetadata = (fileId: string, metadata: Partial<MediaFile['metadata']>) => {
    setFiles(prev => prev.map(file => 
      file.id === fileId 
        ? { ...file, metadata: { ...file.metadata, ...metadata } }
        : file
    ));
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-colors ${
          dragActive ? 'border-amber-500 bg-amber-50' : 'border-gray-300 hover:border-gray-400'
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={() => setDragActive(true)}
        onDragLeave={() => setDragActive(false)}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Upload className="h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Upload Media Files</h3>
          <p className="text-muted-foreground mb-4">
            Drag and drop files here, or click to browse
          </p>
          <input
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button variant="outline" className="cursor-pointer">
              Choose Files
            </Button>
          </label>
          <p className="text-xs text-muted-foreground mt-2">
            Max {maxFiles} files, up to {formatFileSize(maxFileSize)} each
          </p>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Uploaded Files ({files.length})</h3>
          
          {files.map((file) => {
            const IconComponent = getFileIcon(file.type);
            
            return (
              <Card key={file.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    {/* File Preview/Icon */}
                    <div className="flex-shrink-0">
                      {file.thumbnail ? (
                        <img 
                          src={file.thumbnail} 
                          alt={file.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium truncate">{file.name}</h4>
                        <div className="flex items-center space-x-2">
                          {file.status === 'completed' && (
                            <>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeFile(file.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                        <span>{formatFileSize(file.size)}</span>
                        <span>{file.type}</span>
                        <Badge variant={
                          file.status === 'completed' ? 'default' : 
                          file.status === 'uploading' ? 'secondary' : 'destructive'
                        }>
                          {file.status === 'completed' && <Check className="h-3 w-3 mr-1" />}
                          {file.status === 'error' && <AlertCircle className="h-3 w-3 mr-1" />}
                          {file.status.charAt(0).toUpperCase() + file.status.slice(1)}
                        </Badge>
                      </div>

                      {/* Progress Bar */}
                      {file.status === 'uploading' && (
                        <Progress value={file.progress} className="mb-3" />
                      )}

                      {/* Metadata Form */}
                      {file.status === 'completed' && (
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <Label htmlFor={`title-${file.id}`} className="text-xs">Title</Label>
                            <Input
                              id={`title-${file.id}`}
                              value={file.metadata?.title || ''}
                              onChange={(e) => updateFileMetadata(file.id, { title: e.target.value })}
                              className="h-8 text-xs"
                              placeholder="Enter title"
                            />
                          </div>
                          <div>
                            <Label htmlFor={`category-${file.id}`} className="text-xs">Category</Label>
                            <Select 
                              value={file.metadata?.category || ''} 
                              onValueChange={(value) => updateFileMetadata(file.id, { category: value })}
                            >
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="documentary">Documentary</SelectItem>
                                <SelectItem value="music">Music</SelectItem>
                                <SelectItem value="art">Art & Crafts</SelectItem>
                                <SelectItem value="education">Education</SelectItem>
                                <SelectItem value="culture">Cultural</SelectItem>
                                <SelectItem value="news">News</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-2">
                            <Label htmlFor={`description-${file.id}`} className="text-xs">Description</Label>
                            <Textarea
                              id={`description-${file.id}`}
                              value={file.metadata?.description || ''}
                              onChange={(e) => updateFileMetadata(file.id, { description: e.target.value })}
                              className="text-xs resize-none"
                              rows={2}
                              placeholder="Enter description"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Action Buttons */}
      {files.length > 0 && (
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => setFiles([])}>
            Clear All
          </Button>
          <Button 
            onClick={() => onUploadComplete?.(files.filter(f => f.status === 'completed'))}
            disabled={files.every(f => f.status !== 'completed')}
          >
            Save Media ({files.filter(f => f.status === 'completed').length})
          </Button>
        </div>
      )}
    </div>
  );
}