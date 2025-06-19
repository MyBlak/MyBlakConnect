import { Route, Switch } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

// Admin Pages
import AdminLogin from "./Login";
import AdminDashboard from "./Dashboard";
import AdminUsers from "./Users";
import AdminContent from "./Content";
import AdminAnalytics from "./Analytics";
import AdminSettings from "./Settings";
import TvCms from "./TvCms";
import MarketplaceCms from "./MarketplaceCms";
import LanguageCms from "./LanguageCms";
import ResearchCms from "./ResearchCms";
import CorrespondentsCms from "./CorrespondentsCms";
import CommunityManager from "./CommunityManager";
import CulturalMapManager from "./CulturalMapManager";
import RoleManager from "./RoleManager";
import AdminLayout from "./AdminLayout";

function AdminRouter() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Access Denied",
        description: "You must be logged in to access the admin portal.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/auth/login";
      }, 1000);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Check admin role
  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      const hasAdminRole = user.role && ['admin', 'super_admin'].includes(user.role);
      if (!hasAdminRole) {
        toast({
          title: "Access Denied",
          description: "You don't have permission to access the admin portal.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
        return;
      }
    }
  }, [user, isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/admin/users" component={AdminUsers} />
        <Route path="/admin/roles" component={RoleManager} />
        <Route path="/admin/content" component={AdminContent} />
        <Route path="/admin/analytics" component={AdminAnalytics} />
        <Route path="/admin/settings" component={AdminSettings} />
        
        {/* Platform CMS Routes */}
        <Route path="/admin/tv-cms" component={TvCms} />
        <Route path="/admin/marketplace-cms" component={MarketplaceCms} />
        <Route path="/admin/language-cms" component={LanguageCms} />
        <Route path="/admin/research-cms" component={ResearchCms} />
        <Route path="/admin/correspondents-cms" component={CorrespondentsCms} />
        
        {/* Community & Cultural Management */}
        <Route path="/admin/community" component={CommunityManager} />
        <Route path="/admin/cultural-map" component={CulturalMapManager} />
        
        {/* Default fallback */}
        <Route component={AdminDashboard} />
      </Switch>
    </AdminLayout>
  );
}

export default AdminRouter;