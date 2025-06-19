import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";

// Main Platform Pages
import Home from "@/pages/Home";
import Marketplace from "@/pages/Marketplace";
import TV from "@/pages/TV";
import Research from "@/pages/Research";
import LanguageHub from "@/pages/LanguageHub";
import Correspondents from "@/pages/Correspondents";
import TrueIdentity from "@/pages/TrueIdentity";

// Admin Portal Pages
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminUsers from "@/pages/admin/Users";
import AdminContent from "@/pages/admin/Content";
import AdminAnalytics from "@/pages/admin/Analytics";
import AdminSettings from "@/pages/admin/Settings";
import TvCms from "@/pages/admin/TvCms";

// Seller Portal Pages
import SellerDashboard from "@/pages/seller/Dashboard";
import SellerProducts from "@/pages/seller/Products";
import SellerOrders from "@/pages/seller/Orders";
import SellerAnalytics from "@/pages/seller/Analytics";
import SellerSettings from "@/pages/seller/Settings";

// Auth Pages
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";

// Utility Pages
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="myblak-theme">
        <div className="min-h-screen bg-background text-foreground">
          <Switch>
            {/* Main Platform Routes */}
            <Route path="/" component={Home} />
            <Route path="/marketplace" component={Marketplace} />
            <Route path="/tv" component={TV} />
            <Route path="/research" component={Research} />
            <Route path="/language" component={LanguageHub} />
            <Route path="/correspondents" component={Correspondents} />
            <Route path="/identity" component={TrueIdentity} />
            
            {/* Authentication Routes */}
            <Route path="/login" component={Login} />
            <Route path="/register" component={Register} />
            
            {/* Admin Portal Routes */}
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/tv-cms" component={TvCms} />
            <Route path="/admin/users" component={AdminUsers} />
            <Route path="/admin/content" component={AdminContent} />
            <Route path="/admin/analytics" component={AdminAnalytics} />
            <Route path="/admin/settings" component={AdminSettings} />
            
            {/* Seller Portal Routes */}
            <Route path="/seller" component={SellerDashboard} />
            <Route path="/seller/products" component={SellerProducts} />
            <Route path="/seller/orders" component={SellerOrders} />
            <Route path="/seller/analytics" component={SellerAnalytics} />
            <Route path="/seller/settings" component={SellerSettings} />
            
            {/* 404 Route */}
            <Route component={NotFound} />
          </Switch>
          <Toaster />
        </div>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;