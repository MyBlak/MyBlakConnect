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
import TvContentCRM from "./TvContent";
// import MarketplaceCms from "./MarketplaceCms";
// import LanguageCms from "./LanguageCms"; 
// import ResearchCms from "./ResearchCms";
// import CorrespondentsCms from "./CorrespondentsCms";
import CommunityManager from "./CommunityManager";
import CulturalMapManager from "./CulturalMapManager";
import RoleManager from "./RoleManager";
import AdminLayout from "./AdminLayout";

function AdminRouter() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Check if user has admin token
  const hasAdminAccess = () => {
    const adminToken = localStorage.getItem("admin_token");
    console.log("Checking admin access, token exists:", !!adminToken);
    return adminToken !== null;
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // Show login page if no admin access
  if (!hasAdminAccess()) {
    return <AdminLogin />;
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
        <Route path="/admin/tv" component={lazy(() => import("./TvContentManager"))} />
        <Route path="/admin/tv-cms" component={lazy(() => import("./TvContentManager"))} />
        {/* <Route path="/admin/marketplace-cms" component={MarketplaceCms} />
        <Route path="/admin/language-cms" component={LanguageCms} />
        <Route path="/admin/research-cms" component={ResearchCms} />
        <Route path="/admin/correspondents-cms" component={CorrespondentsCms} /> */}
        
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