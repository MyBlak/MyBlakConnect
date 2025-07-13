import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  User, Mail, MapPin, Globe, Heart, Star, 
  Settings, Crown, Award, TrendingUp, Eye,
  Edit, Save, X, Plus, Languages, Compass
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  tier: string;
  profile?: {
    bio?: string;
    culturalBackground?: string;
    location?: string;
    interests: string[];
    languages: string[];
    achievements: string[];
  };
}

export default function UserProfile() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    culturalBackground: "",
    location: "",
    interests: [] as string[],
    languages: [] as string[],
  });

  // Fetch user data
  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    queryFn: () => apiRequest("GET", "/api/auth/user"),
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/auth/profile", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully.",
      });
      setIsEditing(false);
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update profile.",
        variant: "destructive",
      });
    },
  });

  const handleEdit = () => {
    if (user) {
      setEditForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        bio: user.profile?.bio || "",
        culturalBackground: user.profile?.culturalBackground || "",
        location: user.profile?.location || "",
        interests: user.profile?.interests || [],
        languages: user.profile?.languages || [],
      });
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    updateProfileMutation.mutate(editForm);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({
      firstName: "",
      lastName: "",
      bio: "",
      culturalBackground: "",
      location: "",
      interests: [],
      languages: [],
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-orange-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader className="text-center">
            <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <CardTitle>Not Authenticated</CardTitle>
            <CardDescription>Please sign in to view your profile.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full bg-gradient-to-r from-orange-600 to-amber-600">
              <a href="/auth">Sign In</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <div className="bg-white border-b border-orange-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center">
                <User className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Mail className="h-4 w-4" />
                  {user.email}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="text-orange-600 border-orange-200">
                    <Crown className="h-3 w-3 mr-1" />
                    {user.tier} tier
                  </Badge>
                  <Badge variant="outline" className="text-blue-600 border-blue-200">
                    {user.role}
                  </Badge>
                </div>
              </div>
            </div>
            
            {!isEditing ? (
              <Button onClick={handleEdit} variant="outline" className="border-orange-200 hover:bg-orange-50">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button 
                  onClick={handleSave} 
                  disabled={updateProfileMutation.isPending}
                  className="bg-gradient-to-r from-orange-600 to-amber-600"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border border-orange-100">
            <TabsTrigger value="overview" className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">
              Overview
            </TabsTrigger>
            <TabsTrigger value="cultural" className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">
              Cultural Background
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">
              Activity
            </TabsTrigger>
            <TabsTrigger value="preferences" className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">
              Preferences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-orange-600" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isEditing ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={editForm.firstName}
                            onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                            className="border-orange-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={editForm.lastName}
                            onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                            className="border-orange-200"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                          id="bio"
                          value={editForm.bio}
                          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                          placeholder="Tell us about yourself..."
                          className="border-orange-200"
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={editForm.location}
                          onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                          placeholder="Your city, country"
                          className="border-orange-200"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <h4 className="font-medium text-gray-900">Bio</h4>
                        <p className="text-gray-600 mt-1">
                          {user.profile?.bio || "No bio provided yet."}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          Location
                        </h4>
                        <p className="text-gray-600 mt-1">
                          {user.profile?.location || "Location not specified"}
                        </p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Cultural Background */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-orange-600" />
                    Cultural Heritage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isEditing ? (
                    <div className="space-y-2">
                      <Label htmlFor="culturalBackground">Cultural Background</Label>
                      <Input
                        id="culturalBackground"
                        value={editForm.culturalBackground}
                        onChange={(e) => setEditForm({ ...editForm, culturalBackground: e.target.value })}
                        placeholder="e.g., Nigerian, Ghanaian, Kenyan"
                        className="border-orange-200"
                      />
                    </div>
                  ) : (
                    <>
                      <div>
                        <h4 className="font-medium text-gray-900">Heritage</h4>
                        <p className="text-gray-600 mt-1">
                          {user.profile?.culturalBackground || "Not specified"}
                        </p>
                      </div>
                      
                      {user.profile?.languages && user.profile.languages.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 flex items-center gap-2 mb-2">
                            <Languages className="h-4 w-4" />
                            Languages
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {user.profile.languages.map((language, index) => (
                              <Badge key={index} variant="outline" className="text-orange-600 border-orange-200">
                                {language}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="cultural">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-orange-600" />
                  Cultural Journey
                </CardTitle>
                <CardDescription>
                  Explore and track your African heritage connections
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Compass className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Discover Your Heritage
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Use our True Identity platform to explore your African roots and cultural connections.
                  </p>
                  <Button asChild className="bg-gradient-to-r from-orange-600 to-amber-600">
                    <a href="/true-identity">
                      <Compass className="h-4 w-4 mr-2" />
                      Start Heritage Journey
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-blue-600" />
                    TV Watching
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-3xl font-bold text-blue-600">0</div>
                    <p className="text-gray-600 text-sm">Videos Watched</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Learning Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-3xl font-bold text-green-600">0</div>
                    <p className="text-gray-600 text-sm">Courses Enrolled</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-600" />
                    Community
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-3xl font-bold text-red-600">0</div>
                    <p className="text-gray-600 text-sm">Posts Created</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Achievements */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-orange-600" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No Achievements Yet
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Start engaging with our platforms to earn achievements and badges.
                  </p>
                  <Button asChild variant="outline" className="border-orange-200 hover:bg-orange-50">
                    <a href="/">
                      Explore Platforms
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-orange-600" />
                  Account Preferences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Content Preferences</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-orange-200" />
                        <span className="text-gray-700">Receive content recommendations</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-orange-200" />
                        <span className="text-gray-700">Newsletter updates</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-orange-200" />
                        <span className="text-gray-700">Community notifications</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Privacy Settings</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-orange-200" />
                        <span className="text-gray-700">Make profile public</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-orange-200" />
                        <span className="text-gray-700">Show activity status</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button className="bg-gradient-to-r from-orange-600 to-amber-600">
                      Save Preferences
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}