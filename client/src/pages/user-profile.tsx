import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { 
  ArrowLeft, 
  Settings, 
  Share2, 
  MessageCircle,
  UserPlus,
  MoreVertical,
  Flag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserProfile } from "@/components/UserProfile";
import { PersonalizedDashboard } from "@/components/PersonalizedDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";

export default function UserProfilePage() {
  const { user } = useAuth();
  const [match, params] = useRoute("/profile/:userId?");
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOwnProfile, setIsOwnProfile] = useState(true);
  const [profileUser, setProfileUser] = useState<any>(null);

  useEffect(() => {
    const userId = params?.userId;
    const isOwn = !userId || userId === user?.id;
    setIsOwnProfile(isOwn);
    
    // In a real app, you'd fetch the user data here
    setProfileUser(user);
  }, [params, user]);

  const handleFollow = () => {
    // Handle follow/unfollow logic
    console.log('Follow/unfollow user');
  };

  const handleMessage = () => {
    // Handle messaging logic
    console.log('Send message to user');
  };

  const handleShare = () => {
    // Handle profile sharing
    if (navigator.share) {
      navigator.share({
        title: `${profileUser?.displayName}'s Profile`,
        text: `Check out ${profileUser?.displayName}'s profile on MyBlak`,
        url: window.location.href
      });
    }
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
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-dark-brown">
                  {isOwnProfile ? 'Your Profile' : `${profileUser?.displayName}'s Profile`}
                </h1>
                <p className="text-gray-600">
                  {isOwnProfile 
                    ? 'Manage your account and preferences' 
                    : 'View profile and cultural background'
                  }
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {!isOwnProfile && (
                <>
                  <Button onClick={handleFollow} className="bg-burnt-orange hover:bg-burnt-orange/90">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Follow
                  </Button>
                  <Button variant="outline" onClick={handleMessage}>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </>
              )}
              
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {isOwnProfile ? (
                    <>
                      <DropdownMenuItem>
                        <Settings className="w-4 h-4 mr-2" />
                        Account Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Privacy Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Export Data
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem>
                        <Flag className="w-4 h-4 mr-2" />
                        Report Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Block User
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-4 w-full max-w-md">
                  <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                </TabsList>

                <div className="mt-6">
                  <TabsContent value="dashboard" className="mt-0">
                    {isOwnProfile ? (
                      <PersonalizedDashboard userId={profileUser?.id} />
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-gray-600 mb-4">
                          This user's dashboard is private
                        </p>
                        <Button variant="outline" onClick={() => setActiveTab('profile')}>
                          View Public Profile
                        </Button>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="profile" className="mt-0">
                    <UserProfile 
                      userId={profileUser?.id}
                      isOwnProfile={isOwnProfile}
                      onProfileUpdate={(updatedProfile) => {
                        console.log('Profile updated:', updatedProfile);
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="content" className="mt-0">
                    <div className="space-y-6">
                      <div className="text-center py-12">
                        <h3 className="text-xl font-semibold text-dark-brown mb-2">
                          {isOwnProfile ? 'Your Content' : `${profileUser?.displayName}'s Content`}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {isOwnProfile 
                            ? 'Stories, videos, and content you\'ve created'
                            : 'Public content shared by this user'
                          }
                        </p>
                        <Button className="bg-burnt-orange hover:bg-burnt-orange/90">
                          {isOwnProfile ? 'Create Content' : 'View All Content'}
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="activity" className="mt-0">
                    <div className="space-y-6">
                      <div className="text-center py-12">
                        <h3 className="text-xl font-semibold text-dark-brown mb-2">
                          {isOwnProfile ? 'Your Activity' : 'Activity'}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {isOwnProfile 
                            ? 'Your interactions, likes, and community activity'
                            : 'This user\'s public activity and contributions'
                          }
                        </p>
                        {!isOwnProfile && (
                          <p className="text-sm text-gray-500">
                            Activity visibility depends on privacy settings
                          </p>
                        )}
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}