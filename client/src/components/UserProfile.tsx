import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Edit3, 
  Camera, 
  MapPin, 
  Globe, 
  Heart, 
  Star, 
  Settings,
  Save,
  Upload,
  Eye,
  EyeOff,
  Calendar,
  Languages as LanguagesIcon,
  Award,
  BookOpen,
  Music,
  Palette,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";

interface UserProfileData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  avatar?: string;
  bio: string;
  location: {
    country: string;
    city: string;
    coordinates?: { lat: number; lng: number };
  };
  culturalBackground: {
    primaryHeritage: string;
    secondaryHeritage?: string;
    tribalAffiliation?: string;
    languages: string[];
    region: string;
  };
  interests: string[];
  preferences: {
    contentLanguages: string[];
    contentTypes: string[];
    privacyLevel: 'public' | 'friends' | 'private';
    notifications: {
      email: boolean;
      push: boolean;
      newContent: boolean;
      socialActivity: boolean;
      marketplaceUpdates: boolean;
    };
    theme: 'light' | 'dark' | 'auto';
    accessibility: {
      highContrast: boolean;
      largeText: boolean;
      reducedMotion: boolean;
    };
  };
  activity: {
    joinDate: Date;
    lastActive: Date;
    contentViewed: number;
    contentCreated: number;
    communitiesJoined: number;
    achievements: string[];
  };
  social: {
    following: number;
    followers: number;
    friends: number;
  };
}

interface UserProfileProps {
  userId?: string;
  isOwnProfile?: boolean;
  onProfileUpdate?: (profile: UserProfileData) => void;
}

export function UserProfile({ userId, isOwnProfile = true, onProfileUpdate }: UserProfileProps) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfileData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [avatarUploading, setAvatarUploading] = useState(false);

  // Sample profile data
  useEffect(() => {
    const sampleProfile: UserProfileData = {
      id: userId || user?.id || '1',
      email: user?.email || 'kwame.asante@example.com',
      firstName: 'Kwame',
      lastName: 'Asante',
      displayName: 'Kwame Asante',
      avatar: '/api/placeholder/150/150',
      bio: 'Cultural preservationist and Kente weaving master from Kumasi, Ghana. Passionate about sharing traditional Ashanti crafts and stories with the global community.',
      location: {
        country: 'Ghana',
        city: 'Kumasi',
        coordinates: { lat: 6.6666, lng: -1.6163 }
      },
      culturalBackground: {
        primaryHeritage: 'Ashanti',
        secondaryHeritage: 'Akan',
        tribalAffiliation: 'Ashanti Kingdom',
        languages: ['Twi', 'English', 'Akan'],
        region: 'West Africa'
      },
      interests: ['Traditional Crafts', 'Kente Weaving', 'African History', 'Cultural Education', 'Storytelling'],
      preferences: {
        contentLanguages: ['English', 'Twi'],
        contentTypes: ['Stories', 'Videos', 'Tutorials', 'Cultural Events'],
        privacyLevel: 'public',
        notifications: {
          email: true,
          push: true,
          newContent: true,
          socialActivity: false,
          marketplaceUpdates: true
        },
        theme: 'light',
        accessibility: {
          highContrast: false,
          largeText: false,
          reducedMotion: false
        }
      },
      activity: {
        joinDate: new Date('2023-06-15'),
        lastActive: new Date(),
        contentViewed: 1247,
        contentCreated: 89,
        communitiesJoined: 12,
        achievements: ['Cultural Ambassador', 'Master Craftsperson', 'Community Builder', 'Story Keeper']
      },
      social: {
        following: 234,
        followers: 1847,
        friends: 67
      }
    };

    setProfile(sampleProfile);
    setEditedProfile(sampleProfile);
  }, [userId, user]);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
      setEditedProfile(profile);
    }
  };

  const handleSave = () => {
    if (editedProfile) {
      setProfile(editedProfile);
      onProfileUpdate?.(editedProfile);
      setIsEditing(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setAvatarUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      const newAvatarUrl = URL.createObjectURL(file);
      if (editedProfile) {
        setEditedProfile({ ...editedProfile, avatar: newAvatarUrl });
      }
      setAvatarUploading(false);
    }, 2000);
  };

  const updateProfileField = (field: string, value: any) => {
    if (!editedProfile) return;
    
    const keys = field.split('.');
    let updated = { ...editedProfile };
    let current: any = updated;
    
    for (let i = 0; i < keys.length - 1; i++) {
      if (!(keys[i] in current)) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setEditedProfile(updated);
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-burnt-orange border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="w-32 h-32">
                <AvatarImage src={isEditing ? editedProfile?.avatar : profile.avatar} />
                <AvatarFallback className="bg-burnt-orange text-white text-2xl">
                  {profile.firstName[0]}{profile.lastName[0]}
                </AvatarFallback>
              </Avatar>
              
              {isEditing && (
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                  <label htmlFor="avatar-upload" className="cursor-pointer">
                    {avatarUploading ? (
                      <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                      <Camera className="w-6 h-6 text-white" />
                    )}
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>
              )}
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  {isEditing ? (
                    <div className="space-y-2">
                      <div className="flex space-x-2">
                        <Input
                          value={editedProfile?.firstName || ''}
                          onChange={(e) => updateProfileField('firstName', e.target.value)}
                          placeholder="First Name"
                          className="w-32"
                        />
                        <Input
                          value={editedProfile?.lastName || ''}
                          onChange={(e) => updateProfileField('lastName', e.target.value)}
                          placeholder="Last Name"
                          className="w-32"
                        />
                      </div>
                      <Input
                        value={editedProfile?.displayName || ''}
                        onChange={(e) => updateProfileField('displayName', e.target.value)}
                        placeholder="Display Name"
                        className="w-64"
                      />
                    </div>
                  ) : (
                    <>
                      <h1 className="text-3xl font-bold text-dark-brown">{profile.displayName}</h1>
                      <p className="text-gray-600">{profile.email}</p>
                    </>
                  )}
                </div>

                {isOwnProfile && (
                  <div className="flex space-x-2">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button onClick={handleEditToggle} variant="outline">
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={handleEditToggle} variant="outline">
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    )}
                  </div>
                )}
              </div>

              {/* Bio */}
              {isEditing ? (
                <Textarea
                  value={editedProfile?.bio || ''}
                  onChange={(e) => updateProfileField('bio', e.target.value)}
                  placeholder="Tell the community about yourself..."
                  className="mb-4"
                  rows={3}
                />
              ) : (
                <p className="text-gray-700 mb-4">{profile.bio}</p>
              )}

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center space-x-1 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.location.city}, {profile.location.country}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600">
                  <Globe className="w-4 h-4" />
                  <span>{profile.culturalBackground.primaryHeritage}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {profile.activity.joinDate.toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Social Stats */}
            <div className="flex md:flex-col space-x-6 md:space-x-0 md:space-y-4 text-center">
              <div>
                <div className="text-2xl font-bold text-burnt-orange">{profile.social.followers.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Followers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-burnt-orange">{profile.social.following.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Following</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-burnt-orange">{profile.activity.contentCreated}</div>
                <div className="text-sm text-gray-600">Content</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="cultural">Cultural</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Interests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-burnt-orange" />
                  Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <div className="space-y-2">
                    <Label>Add your interests (press Enter to add)</Label>
                    <div className="flex flex-wrap gap-2">
                      {editedProfile?.interests.map((interest, index) => (
                        <Badge key={index} variant="outline" className="cursor-pointer" 
                               onClick={() => {
                                 const newInterests = editedProfile.interests.filter((_, i) => i !== index);
                                 updateProfileField('interests', newInterests);
                               }}>
                          {interest} ×
                        </Badge>
                      ))}
                    </div>
                    <Input
                      placeholder="Add interest..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                          const newInterests = [...(editedProfile?.interests || []), e.currentTarget.value.trim()];
                          updateProfileField('interests', newInterests);
                          e.currentTarget.value = '';
                        }
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest, index) => (
                      <Badge key={index} variant="outline">{interest}</Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-golden-yellow" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {profile.activity.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-golden-yellow/20 rounded-full flex items-center justify-center">
                        <Star className="w-4 h-4 text-golden-yellow" />
                      </div>
                      <span className="font-medium">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cultural" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cultural Background</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isEditing ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Primary Heritage</Label>
                    <Input
                      value={editedProfile?.culturalBackground.primaryHeritage || ''}
                      onChange={(e) => updateProfileField('culturalBackground.primaryHeritage', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Secondary Heritage</Label>
                    <Input
                      value={editedProfile?.culturalBackground.secondaryHeritage || ''}
                      onChange={(e) => updateProfileField('culturalBackground.secondaryHeritage', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Tribal Affiliation</Label>
                    <Input
                      value={editedProfile?.culturalBackground.tribalAffiliation || ''}
                      onChange={(e) => updateProfileField('culturalBackground.tribalAffiliation', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Region</Label>
                    <Select
                      value={editedProfile?.culturalBackground.region || ''}
                      onValueChange={(value) => updateProfileField('culturalBackground.region', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="West Africa">West Africa</SelectItem>
                        <SelectItem value="East Africa">East Africa</SelectItem>
                        <SelectItem value="Central Africa">Central Africa</SelectItem>
                        <SelectItem value="Southern Africa">Southern Africa</SelectItem>
                        <SelectItem value="North Africa">North Africa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-600">Primary Heritage</Label>
                    <p className="font-medium">{profile.culturalBackground.primaryHeritage}</p>
                  </div>
                  {profile.culturalBackground.secondaryHeritage && (
                    <div>
                      <Label className="text-gray-600">Secondary Heritage</Label>
                      <p className="font-medium">{profile.culturalBackground.secondaryHeritage}</p>
                    </div>
                  )}
                  {profile.culturalBackground.tribalAffiliation && (
                    <div>
                      <Label className="text-gray-600">Tribal Affiliation</Label>
                      <p className="font-medium">{profile.culturalBackground.tribalAffiliation}</p>
                    </div>
                  )}
                  <div>
                    <Label className="text-gray-600">Region</Label>
                    <p className="font-medium">{profile.culturalBackground.region}</p>
                  </div>
                </div>
              )}

              <div>
                <Label className="text-gray-600">Languages</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.culturalBackground.languages.map((language, index) => (
                    <Badge key={index} className="bg-blue-100 text-blue-800">
                      <LanguagesIcon className="w-3 h-3 mr-1" />
                      {language}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Content Viewed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-burnt-orange mb-2">
                  {profile.activity.contentViewed.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Stories, videos, and articles</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Content Created
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-burnt-orange mb-2">
                  {profile.activity.contentCreated}
                </div>
                <p className="text-sm text-gray-600">Original contributions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Communities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-burnt-orange mb-2">
                  {profile.activity.communitiesJoined}
                </div>
                <p className="text-sm text-gray-600">Active memberships</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          {isEditing && (
            <Card>
              <CardHeader>
                <CardTitle>Content Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Preferred Content Languages</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['English', 'Swahili', 'Yoruba', 'Amharic', 'Arabic', 'French', 'Portuguese'].map(lang => (
                      <Badge
                        key={lang}
                        variant={editedProfile?.preferences.contentLanguages.includes(lang) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const current = editedProfile?.preferences.contentLanguages || [];
                          const updated = current.includes(lang)
                            ? current.filter(l => l !== lang)
                            : [...current, lang];
                          updateProfileField('preferences.contentLanguages', updated);
                        }}
                      >
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Preferred Content Types</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Stories', 'Videos', 'Audio', 'Articles', 'Events', 'Tutorials', 'Music'].map(type => (
                      <Badge
                        key={type}
                        variant={editedProfile?.preferences.contentTypes.includes(type) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const current = editedProfile?.preferences.contentTypes || [];
                          const updated = current.includes(type)
                            ? current.filter(t => t !== type)
                            : [...current, type];
                          updateProfileField('preferences.contentTypes', updated);
                        }}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Theme Preference</Label>
                  <Select
                    value={editedProfile?.preferences.theme || 'light'}
                    onValueChange={(value) => updateProfileField('preferences.theme', value)}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {!isEditing && (
            <Card>
              <CardHeader>
                <CardTitle>Your Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-gray-600">Content Languages</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.preferences.contentLanguages.map(lang => (
                      <Badge key={lang}>{lang}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-gray-600">Content Types</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.preferences.contentTypes.map(type => (
                      <Badge key={type} variant="outline">{type}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy & Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditing ? (
                <>
                  <div>
                    <Label>Profile Visibility</Label>
                    <Select
                      value={editedProfile?.preferences.privacyLevel || 'public'}
                      onValueChange={(value) => updateProfileField('preferences.privacyLevel', value)}
                    >
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="friends">Friends Only</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label>Notification Preferences</Label>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-gray-600">Receive updates via email</p>
                      </div>
                      <Switch
                        checked={editedProfile?.preferences.notifications.email || false}
                        onCheckedChange={(checked) => updateProfileField('preferences.notifications.email', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>New Content Alerts</Label>
                        <p className="text-sm text-gray-600">Get notified about new content in your interests</p>
                      </div>
                      <Switch
                        checked={editedProfile?.preferences.notifications.newContent || false}
                        onCheckedChange={(checked) => updateProfileField('preferences.notifications.newContent', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Social Activity</Label>
                        <p className="text-sm text-gray-600">Notifications about likes, comments, and follows</p>
                      </div>
                      <Switch
                        checked={editedProfile?.preferences.notifications.socialActivity || false}
                        onCheckedChange={(checked) => updateProfileField('preferences.notifications.socialActivity', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Marketplace Updates</Label>
                        <p className="text-sm text-gray-600">New products and vendor announcements</p>
                      </div>
                      <Switch
                        checked={editedProfile?.preferences.notifications.marketplaceUpdates || false}
                        onCheckedChange={(checked) => updateProfileField('preferences.notifications.marketplaceUpdates', checked)}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-600">Profile Visibility</Label>
                    <p className="font-medium capitalize">{profile.preferences.privacyLevel}</p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-600">Notifications</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Email Notifications</span>
                        <span className={profile.preferences.notifications.email ? 'text-green-600' : 'text-gray-400'}>
                          {profile.preferences.notifications.email ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>New Content Alerts</span>
                        <span className={profile.preferences.notifications.newContent ? 'text-green-600' : 'text-gray-400'}>
                          {profile.preferences.notifications.newContent ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}