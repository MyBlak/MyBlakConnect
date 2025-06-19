import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, X, Play, Image, Video, Music, FileText, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface MediaFile {
  id: string;
  file: File;
  name: string;
  type: 'image' | 'video' | 'audio' | 'document';
  size: number;
  preview?: string;
  uploadProgress: number;
  status: 'uploading' | 'completed' | 'error';
  metadata?: {
    title?: string;
    description?: string;
    category?: string;
    culturalOrigin?: string;
    tags?: string[];
  };
}

interface MediaUploadProps {
  onUploadComplete?: (files: MediaFile[]) => void;
  acceptedTypes?: string[];
  maxFileSize?: number;
  maxFiles?: number;
}

export function MediaUpload({ 
  onUploadComplete, 
  acceptedTypes = ['image/*', 'video/*', 'audio/*'],
  maxFileSize = 50 * 1024 * 1024, // 50MB
  maxFiles = 10 
}: MediaUploadProps) {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileType = (file: File): MediaFile['type'] => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return 'document';
  };

  const getFileIcon = (type: MediaFile['type']) => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return Music;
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

  const handleFileSelect = async (selectedFiles: FileList) => {
    const newFiles: MediaFile[] = [];

    for (let i = 0; i < selectedFiles.length && files.length + newFiles.length < maxFiles; i++) {
      const file = selectedFiles[i];
      
      if (file.size > maxFileSize) {
        console.warn(`File ${file.name} is too large`);
        continue;
      }

      const mediaFile: MediaFile = {
        id: `${Date.now()}-${Math.random()}`,
        file,
        name: file.name,
        type: getFileType(file),
        size: file.size,
        uploadProgress: 0,
        status: 'uploading'
      };

      // Create preview for images and videos
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        mediaFile.preview = URL.createObjectURL(file);
      }

      newFiles.push(mediaFile);
    }

    setFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach(mediaFile => {
      simulateUpload(mediaFile);
    });
  };

  const simulateUpload = (mediaFile: MediaFile) => {
    const interval = setInterval(() => {
      setFiles(prev => prev.map(f => {
        if (f.id === mediaFile.id) {
          const newProgress = f.uploadProgress + Math.random() * 15;
          if (newProgress >= 100) {
            clearInterval(interval);
            return { ...f, uploadProgress: 100, status: 'completed' };
          }
          return { ...f, uploadProgress: newProgress };
        }
        return f;
      }));
    }, 300);
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const updated = prev.filter(f => f.id !== id);
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return updated;
    });
  };

  const updateFileMetadata = (id: string, metadata: Partial<MediaFile['metadata']>) => {
    setFiles(prev => prev.map(f => 
      f.id === id ? { ...f, metadata: { ...f.metadata, ...metadata } } : f
    ));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleUploadComplete = () => {
    const completedFiles = files.filter(f => f.status === 'completed');
    onUploadComplete?.(completedFiles);
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-all duration-300 ${
          isDragging 
            ? 'border-burnt-orange bg-burnt-orange/5' 
            : 'border-gray-300 hover:border-burnt-orange'
        }`}
      >
        <CardContent 
          className="p-8 text-center cursor-pointer"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <motion.div
            animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <Upload className="w-16 h-16 text-burnt-orange mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-brown mb-2">
              Upload Your Media
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your files here, or click to browse
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span>📸 Images (JPG, PNG, GIF)</span>
              <span>🎥 Videos (MP4, MOV, AVI)</span>
              <span>🎵 Audio (MP3, WAV, AAC)</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Max {maxFiles} files, {formatFileSize(maxFileSize)} each
            </p>
          </motion.div>
        </CardContent>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
        className="hidden"
      />

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-dark-brown">
            Uploaded Files ({files.length})
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {files.map((file) => {
              const IconComponent = getFileIcon(file.type);
              
              return (
                <Card key={file.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      {/* Preview/Icon */}
                      <div className="flex-shrink-0">
                        {file.preview ? (
                          <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                            {file.type === 'video' ? (
                              <video 
                                src={file.preview} 
                                className="w-full h-full object-cover"
                                muted
                              />
                            ) : (
                              <img 
                                src={file.preview} 
                                alt={file.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                            <IconComponent className="w-8 h-8 text-gray-500" />
                          </div>
                        )}
                      </div>

                      {/* File Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-dark-brown truncate">
                            {file.name}
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Badge variant="outline" className="text-xs">
                              {file.type}
                            </Badge>
                            <span>{formatFileSize(file.size)}</span>
                            {file.status === 'completed' && (
                              <Check className="w-4 h-4 text-green-500" />
                            )}
                            {file.status === 'error' && (
                              <AlertCircle className="w-4 h-4 text-red-500" />
                            )}
                          </div>

                          {/* Upload Progress */}
                          {file.status === 'uploading' && (
                            <div className="space-y-1">
                              <Progress value={file.uploadProgress} className="h-2" />
                              <p className="text-xs text-gray-500">
                                Uploading... {Math.round(file.uploadProgress)}%
                              </p>
                            </div>
                          )}

                          {/* Metadata Form */}
                          {file.status === 'completed' && (
                            <div className="space-y-2 mt-3 pt-3 border-t border-gray-100">
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <Label htmlFor={`title-${file.id}`} className="text-xs">
                                    Title
                                  </Label>
                                  <Input
                                    id={`title-${file.id}`}
                                    placeholder="Media title"
                                    className="h-8 text-xs"
                                    value={file.metadata?.title || ''}
                                    onChange={(e) => updateFileMetadata(file.id, { title: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor={`category-${file.id}`} className="text-xs">
                                    Category
                                  </Label>
                                  <Select 
                                    value={file.metadata?.category || ''}
                                    onValueChange={(value) => updateFileMetadata(file.id, { category: value })}
                                  >
                                    <SelectTrigger className="h-8 text-xs">
                                      <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="culture">Culture</SelectItem>
                                      <SelectItem value="music">Music</SelectItem>
                                      <SelectItem value="art">Art</SelectItem>
                                      <SelectItem value="food">Food</SelectItem>
                                      <SelectItem value="tradition">Tradition</SelectItem>
                                      <SelectItem value="history">History</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              
                              <div>
                                <Label htmlFor={`description-${file.id}`} className="text-xs">
                                  Description
                                </Label>
                                <Textarea
                                  id={`description-${file.id}`}
                                  placeholder="Describe this media..."
                                  className="h-16 text-xs resize-none"
                                  value={file.metadata?.description || ''}
                                  onChange={(e) => updateFileMetadata(file.id, { description: e.target.value })}
                                />
                              </div>

                              <div>
                                <Label htmlFor={`origin-${file.id}`} className="text-xs">
                                  Cultural Origin
                                </Label>
                                <Input
                                  id={`origin-${file.id}`}
                                  placeholder="e.g., Yoruba, Nigeria"
                                  className="h-8 text-xs"
                                  value={file.metadata?.culturalOrigin || ''}
                                  onChange={(e) => updateFileMetadata(file.id, { culturalOrigin: e.target.value })}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-gray-500">
              {files.filter(f => f.status === 'completed').length} of {files.length} files ready
            </div>
            <div className="space-x-2">
              <Button 
                variant="outline" 
                onClick={() => setFiles([])}
                disabled={files.some(f => f.status === 'uploading')}
              >
                Clear All
              </Button>
              <Button 
                onClick={handleUploadComplete}
                disabled={files.length === 0 || files.some(f => f.status !== 'completed')}
                className="bg-burnt-orange hover:bg-burnt-orange/90"
              >
                Complete Upload
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}