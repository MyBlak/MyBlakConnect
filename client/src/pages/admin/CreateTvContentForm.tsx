import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Upload, Video, Image, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";

interface CreateTvContentFormProps {
  onSuccess: (content: any) => void;
}

export function CreateTvContentForm({ onSuccess }: CreateTvContentFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'history',
    author: '',
    tags: '',
    quality: 'HD',
    culturalOrigin: '',
    language: 'English',
    educationalValue: '',
    ageRating: 'G',
    releaseYear: new Date().getFullYear(),
    castMembers: '',
    culturalContext: '',
    duration: 1800, // 30 minutes default
    isFeatured: false,
    isPremium: false,
    publishImmediately: true
  });

  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const { toast } = useToast();

  const validateForm = () => {
    const errors: string[] = [];
    if (!formData.title.trim()) errors.push('Title is required');
    if (!formData.description.trim()) errors.push('Description is required');
    if (!formData.author.trim()) errors.push('Author/Creator is required');
    if (!formData.culturalOrigin.trim()) errors.push('Cultural Origin is required');
    if (!formData.culturalContext.trim()) errors.push('Cultural Context is required');
    if (formData.duration < 60) errors.push('Duration must be at least 60 seconds');
    
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the form errors before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      // Prepare content data
      const contentData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        author: formData.author.trim(),
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        quality: formData.quality,
        culturalOrigin: formData.culturalOrigin.trim(),
        language: formData.language,
        educationalValue: formData.educationalValue.trim(),
        ageRating: formData.ageRating,
        releaseYear: formData.releaseYear,
        castMembers: formData.castMembers.split(',').map(member => member.trim()).filter(Boolean),
        culturalContext: formData.culturalContext.trim(),
        duration: formData.duration,
        isFeatured: formData.isFeatured,
        isPremium: formData.isPremium,
        isPublished: formData.publishImmediately,
        status: formData.publishImmediately ? 'published' : 'draft',
        // Generate placeholder URLs for video and thumbnail
        videoUrl: videoFile ? `/uploads/videos/${Date.now()}_${videoFile.name}` : '/api/placeholder/video/sample.mp4',
        thumbnail: thumbnailFile ? `/uploads/thumbnails/${Date.now()}_${thumbnailFile.name}` : '/api/placeholder/320/180',
        views: 0,
        likes: 0,
        uploadDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Submit to server
      const token = localStorage.getItem('adminToken');
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }
      
      const response = await fetch('/api/admin/tv/content', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(contentData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Failed to create content: ${response.status}`);
      }

      const responseData = await response.json();

      clearInterval(progressInterval);
      setUploadProgress(100);

      // Show success message
      toast({
        title: "Content Created Successfully",
        description: formData.publishImmediately 
          ? "Content is now live on MyBlak TV platform" 
          : "Content saved as draft",
      });

      onSuccess(responseData);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'history',
        author: '',
        tags: '',
        quality: 'HD',
        culturalOrigin: '',
        language: 'English',
        educationalValue: '',
        ageRating: 'G',
        releaseYear: new Date().getFullYear(),
        castMembers: '',
        culturalContext: '',
        duration: 1800,
        isFeatured: false,
        isPremium: false,
        publishImmediately: true
      });
      setVideoFile(null);
      setThumbnailFile(null);
      setValidationErrors([]);
      
    } catch (error: any) {
      console.error('Error creating content:', error);
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to create content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Upload Progress */}
      {isUploading && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-orange-800">Creating content...</span>
              <span className="text-orange-600">{uploadProgress}%</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-3">
              <div 
                className="bg-orange-600 h-3 rounded-full transition-all duration-300 flex items-center justify-end pr-2"
                style={{ width: `${uploadProgress}%` }}
              >
                {uploadProgress > 20 && (
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-800">
              <AlertCircle className="h-5 w-5" />
              Please fix the following errors:
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {validationErrors.map((error, index) => (
                <li key={index} className="text-sm text-red-700 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  {error}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="h-5 w-5 text-orange-600" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="required">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter content title"
                  required
                  disabled={isUploading}
                  className={validationErrors.some(e => e.includes('Title')) ? 'border-red-300' : ''}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="author" className="required">Author/Creator *</Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  placeholder="Content creator name"
                  required
                  disabled={isUploading}
                  className={validationErrors.some(e => e.includes('Author')) ? 'border-red-300' : ''}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description" className="required">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the content and its cultural significance"
                rows={3}
                required
                disabled={isUploading}
                className={validationErrors.some(e => e.includes('Description')) ? 'border-red-300' : ''}
              />
            </div>
          </CardContent>
        </Card>

        {/* Categorization */}
        <Card>
          <CardHeader>
            <CardTitle>Categorization & Cultural Context</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  disabled={isUploading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="history">History</SelectItem>
                    <SelectItem value="folklore">Folklore</SelectItem>
                    <SelectItem value="documentaries">Documentaries</SelectItem>
                    <SelectItem value="interviews">Interviews</SelectItem>
                    <SelectItem value="culture">Culture & Rituals</SelectItem>
                    <SelectItem value="music">Music & Arts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="culturalOrigin" className="required">Cultural Origin *</Label>
                <Input
                  id="culturalOrigin"
                  value={formData.culturalOrigin}
                  onChange={(e) => setFormData(prev => ({ ...prev, culturalOrigin: e.target.value }))}
                  placeholder="e.g., Nigeria - Yoruba, Ghana - Akan"
                  required
                  disabled={isUploading}
                  className={validationErrors.some(e => e.includes('Cultural Origin')) ? 'border-red-300' : ''}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select 
                  value={formData.language} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, language: value }))}
                  disabled={isUploading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="Portuguese">Portuguese</SelectItem>
                    <SelectItem value="Swahili">Swahili</SelectItem>
                    <SelectItem value="Yoruba">Yoruba</SelectItem>
                    <SelectItem value="Amharic">Amharic</SelectItem>
                    <SelectItem value="Arabic">Arabic</SelectItem>
                    <SelectItem value="Multiple">Multiple Languages</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="Enter tags separated by commas (e.g., traditional, dance, ceremony)"
                disabled={isUploading}
              />
              <p className="text-sm text-gray-500">Separate multiple tags with commas</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="culturalContext" className="required">Cultural Context *</Label>
              <Textarea
                id="culturalContext"
                value={formData.culturalContext}
                onChange={(e) => setFormData(prev => ({ ...prev, culturalContext: e.target.value }))}
                placeholder="Explain the cultural significance, historical context, and traditional importance"
                rows={3}
                required
                disabled={isUploading}
                className={validationErrors.some(e => e.includes('Cultural Context')) ? 'border-red-300' : ''}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="educationalValue">Educational Value</Label>
              <Textarea
                id="educationalValue"
                value={formData.educationalValue}
                onChange={(e) => setFormData(prev => ({ ...prev, educationalValue: e.target.value }))}
                placeholder="Describe the educational benefits, learning outcomes, and knowledge gained"
                rows={2}
                disabled={isUploading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="castMembers">Featured People/Cast</Label>
              <Input
                id="castMembers"
                value={formData.castMembers}
                onChange={(e) => setFormData(prev => ({ ...prev, castMembers: e.target.value }))}
                placeholder="Names separated by commas"
                disabled={isUploading}
              />
            </div>
          </CardContent>
        </Card>

        {/* Technical Details */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quality">Video Quality</Label>
                <Select 
                  value={formData.quality} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, quality: value }))}
                  disabled={isUploading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4K">4K Ultra HD</SelectItem>
                    <SelectItem value="HD">HD 1080p</SelectItem>
                    <SelectItem value="SD">SD 720p</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (seconds)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 1800 }))}
                  placeholder="1800"
                  min="60"
                  disabled={isUploading}
                  className={validationErrors.some(e => e.includes('Duration')) ? 'border-red-300' : ''}
                />
                <p className="text-sm text-gray-500">{formatDuration(formData.duration)}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ageRating">Age Rating</Label>
                <Select 
                  value={formData.ageRating} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, ageRating: value }))}
                  disabled={isUploading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="G">G - General Audience</SelectItem>
                    <SelectItem value="PG">PG - Parental Guidance</SelectItem>
                    <SelectItem value="PG-13">PG-13 - Ages 13+</SelectItem>
                    <SelectItem value="R">R - Restricted</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="releaseYear">Release Year</Label>
                <Input
                  id="releaseYear"
                  type="number"
                  value={formData.releaseYear}
                  onChange={(e) => setFormData(prev => ({ ...prev, releaseYear: parseInt(e.target.value) || new Date().getFullYear() }))}
                  placeholder="2024"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  disabled={isUploading}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media Files */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5 text-orange-600" />
              Media Files
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="video">Video File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-400 transition-colors">
                  <Input
                    id="video"
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                    className="hidden"
                    disabled={isUploading}
                  />
                  <label htmlFor="video" className="cursor-pointer">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Click to upload video</p>
                    <p className="text-xs text-gray-500">MP4, AVI, MOV up to 1GB</p>
                  </label>
                  {videoFile && (
                    <div className="mt-3 p-2 bg-green-50 rounded border">
                      <p className="text-sm text-green-700 font-medium">{videoFile.name}</p>
                      <p className="text-xs text-green-600">{(videoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail Image</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-400 transition-colors">
                  <Input
                    id="thumbnail"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                    className="hidden"
                    disabled={isUploading}
                  />
                  <label htmlFor="thumbnail" className="cursor-pointer">
                    <Image className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">Click to upload thumbnail</p>
                    <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                  </label>
                  {thumbnailFile && (
                    <div className="mt-3 p-2 bg-green-50 rounded border">
                      <p className="text-sm text-green-700 font-medium">{thumbnailFile.name}</p>
                      <p className="text-xs text-green-600">{(thumbnailFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Publishing Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-orange-600" />
              Publishing Options
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="publishImmediately"
                    checked={formData.publishImmediately}
                    onChange={(e) => setFormData(prev => ({ ...prev, publishImmediately: e.target.checked }))}
                    className="rounded border-gray-300 h-4 w-4"
                    disabled={isUploading}
                  />
                  <Label htmlFor="publishImmediately" className="text-sm font-medium">
                    Publish immediately to MyBlak TV
                  </Label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData(prev => ({ ...prev, isFeatured: e.target.checked }))}
                    className="rounded border-gray-300 h-4 w-4"
                    disabled={isUploading}
                  />
                  <Label htmlFor="isFeatured" className="text-sm font-medium">
                    Mark as Featured Content
                  </Label>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isPremium"
                    checked={formData.isPremium}
                    onChange={(e) => setFormData(prev => ({ ...prev, isPremium: e.target.checked }))}
                    className="rounded border-gray-300 h-4 w-4"
                    disabled={isUploading}
                  />
                  <Label htmlFor="isPremium" className="text-sm font-medium">
                    Premium Content
                  </Label>
                </div>
              </div>
            </div>

            {!formData.publishImmediately && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Content will be saved as draft and can be published later from the content management section.
                </p>
              </div>
            )}

            {formData.publishImmediately && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Content will be immediately available on the MyBlak TV platform after creation.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-4 pt-6 border-t">
          <Button 
            type="submit" 
            className="flex-1 bg-orange-600 hover:bg-orange-700 h-12 text-lg" 
            disabled={isUploading || validationErrors.length > 0}
          >
            {isUploading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Creating Content...
              </>
            ) : (
              <>
                <Upload className="mr-3 h-5 w-5" />
                {formData.publishImmediately ? 'Create & Publish to MyBlak TV' : 'Save as Draft'}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}