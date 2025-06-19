import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Save, 
  Eye, 
  Send, 
  Image, 
  Video, 
  FileText,
  Tag,
  Calendar,
  Globe,
  Users,
  X
} from "lucide-react";

interface CreateContentFormProps {
  onClose: () => void;
}

export default function CreateContentForm({ onClose }: CreateContentFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    platform: '',
    category: '',
    tags: [] as string[],
    featured: false,
    publishNow: true,
    scheduledDate: '',
    culturalOrigin: '',
    targetAudience: '',
    contentType: 'article'
  });

  const [newTag, setNewTag] = useState('');

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (action: 'draft' | 'publish' | 'schedule') => {
    console.log('Submitting content:', { ...formData, action });
    onClose();
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="content" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter content title"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="contentType">Content Type</Label>
              <Select value={formData.contentType} onValueChange={(value) => setFormData(prev => ({ ...prev, contentType: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="article">Article</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="audio">Audio</SelectItem>
                  <SelectItem value="course">Course</SelectItem>
                  <SelectItem value="research">Research Paper</SelectItem>
                  <SelectItem value="news">News</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="platform">Platform</Label>
              <Select value={formData.platform} onValueChange={(value) => setFormData(prev => ({ ...prev, platform: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tv">TV Platform</SelectItem>
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                  <SelectItem value="research">Research Portal</SelectItem>
                  <SelectItem value="language">Language Hub</SelectItem>
                  <SelectItem value="correspondents">Correspondents</SelectItem>
                  <SelectItem value="identity">True Identity</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="culture">Culture</SelectItem>
                  <SelectItem value="history">History</SelectItem>
                  <SelectItem value="art">Art & Crafts</SelectItem>
                  <SelectItem value="music">Music</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Write your content here..."
              className="mt-1 min-h-[200px]"
            />
          </div>

          <div>
            <Label>Tags</Label>
            <div className="flex flex-wrap gap-2 mt-2 mb-2">
              {formData.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 ml-1"
                    onClick={() => removeTag(tag)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add tag"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" variant="outline" onClick={addTag}>
                <Tag className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="culturalOrigin">Cultural Origin</Label>
              <Select value={formData.culturalOrigin} onValueChange={(value) => setFormData(prev => ({ ...prev, culturalOrigin: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select origin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="west-africa">West Africa</SelectItem>
                  <SelectItem value="east-africa">East Africa</SelectItem>
                  <SelectItem value="north-africa">North Africa</SelectItem>
                  <SelectItem value="central-africa">Central Africa</SelectItem>
                  <SelectItem value="southern-africa">Southern Africa</SelectItem>
                  <SelectItem value="diaspora">African Diaspora</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Select value={formData.targetAudience} onValueChange={(value) => setFormData(prev => ({ ...prev, targetAudience: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Public</SelectItem>
                  <SelectItem value="students">Students</SelectItem>
                  <SelectItem value="researchers">Researchers</SelectItem>
                  <SelectItem value="professionals">Professionals</SelectItem>
                  <SelectItem value="youth">Youth</SelectItem>
                  <SelectItem value="educators">Educators</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="featured">Featured Content</Label>
                <p className="text-sm text-muted-foreground">Show this content prominently</p>
              </div>
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="publishNow">Publish Immediately</Label>
                <p className="text-sm text-muted-foreground">Publish when submitted</p>
              </div>
              <Switch
                id="publishNow"
                checked={formData.publishNow}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, publishNow: checked }))}
              />
            </div>

            {!formData.publishNow && (
              <div>
                <Label htmlFor="scheduledDate">Scheduled Publication</Label>
                <Input
                  id="scheduledDate"
                  type="datetime-local"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                  className="mt-1"
                />
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{formData.title || "Untitled Content"}</CardTitle>
                  <CardDescription>
                    {formData.platform && formData.category && `${formData.platform} • ${formData.category}`}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {formData.featured && <Badge>Featured</Badge>}
                  <Badge variant="outline">{formData.contentType}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-sm">
                {formData.content || "No content yet..."}
              </div>
              
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {formData.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">#{tag}</Badge>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between mt-4 pt-4 border-t text-sm text-muted-foreground">
                <div>
                  {formData.culturalOrigin && <span>Origin: {formData.culturalOrigin}</span>}
                </div>
                <div>
                  {formData.targetAudience && <span>Audience: {formData.targetAudience}</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => handleSubmit('draft')}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          {formData.publishNow ? (
            <Button onClick={() => handleSubmit('publish')}>
              <Send className="mr-2 h-4 w-4" />
              Publish Now
            </Button>
          ) : (
            <Button onClick={() => handleSubmit('schedule')}>
              <Calendar className="mr-2 h-4 w-4" />
              Schedule
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}