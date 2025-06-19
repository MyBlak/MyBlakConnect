import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import Home from "@/pages/home";
import Marketplace from "@/pages/marketplace";
import EnhancedMarketplace from "@/pages/enhanced-marketplace";
import VendorDashboard from "@/pages/vendor-dashboard";
import Auth from "@/pages/auth";
import NotFound from "@/pages/not-found";
// Platform components are defined within their own files
import TvPlatform from "@/pages/platforms/tv";
import ResearchPortal from "@/pages/platforms/research";
import LanguageHub from "@/pages/platforms/language-hub";
import CorrespondentsPortal from "@/pages/platforms/correspondents";
import TrueIdentity from "@/pages/platforms/true-identity";
import AdminPortal from "@/pages/admin-portal";
import ContentManagement from "@/pages/content-management";
import MediaManagement from "@/pages/media-management";
import UserProfilePage from "@/pages/user-profile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/marketplace" component={EnhancedMarketplace} />
      <Route path="/vendor-dashboard" component={VendorDashboard} />
      <Route path="/tv" component={TvPlatform} />
      <Route path="/research" component={ResearchPortal} />
      <Route path="/language-hub" component={LanguageHub} />
      <Route path="/correspondents" component={CorrespondentsPortal} />
      <Route path="/true-identity" component={TrueIdentity} />
      <Route path="/admin" component={AdminPortal} />
      <Route path="/admin/:section" component={AdminPortal} />
      <Route path="/content-management" component={ContentManagement} />
      <Route path="/media-management" component={MediaManagement} />
      <Route path="/profile/:userId?" component={UserProfilePage} />
      <Route path="/auth" component={Auth} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
