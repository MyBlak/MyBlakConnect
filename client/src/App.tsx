import { Switch, Route, useLocation } from "wouter";
import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";

// Platform Pages
const Home = lazy(() => import("./pages/home"));
const TV = lazy(() => import("./pages/platforms/tv"));
const Marketplace = lazy(() => import("./pages/platforms/marketplace"));
const Research = lazy(() => import("./pages/platforms/research"));
const LanguageHub = lazy(() => import("./pages/platforms/language-hub"));
const Correspondents = lazy(() => import("./pages/platforms/correspondents"));
const TrueIdentity = lazy(() => import("./pages/platforms/true-identity"));

// User & Auth Pages
const Auth = lazy(() => import("./pages/auth/Auth"));
const UserProfile = lazy(() => import("./pages/user-profile"));

// Admin Portal
const AdminRouter = lazy(() => import("./pages/admin/AdminRouter"));

// Seller Dashboard
const SellerDashboard = lazy(() => import("./pages/seller/Dashboard"));

// Correspondent Portal
const CorrespondentPortal = lazy(() => import("./pages/platforms/correspondent-portal"));

// Error Pages
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30 * 1000, // 30 seconds
    },
  },
});

// Loading Component
function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-600 border-t-transparent mx-auto mb-4"></div>
        <p className="text-orange-600 font-medium">Loading MyBlak...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [location] = useLocation();
  
  // Determine if we're on an admin route
  const isAdminRoute = location.startsWith("/admin");
  const isSellerRoute = location.startsWith("/seller");
  
  return (
    <QueryClientProvider client={queryClient}>
      <div className={cn(
        "min-h-screen",
        isAdminRoute && "bg-gray-50",
        isSellerRoute && "bg-blue-50",
        !isAdminRoute && !isSellerRoute && "bg-white"
      )}>
        <Suspense fallback={<LoadingSpinner />}>
          <Switch>
            {/* Main Platform Routes */}
            <Route path="/" component={Home} />
            <Route path="/tv" component={TV} />
            <Route path="/marketplace" component={Marketplace} />
            <Route path="/research" component={Research} />
            <Route path="/language-hub" component={LanguageHub} />
            <Route path="/correspondents" component={Correspondents} />
            <Route path="/true-identity" component={TrueIdentity} />
            
            {/* Authentication Routes */}
            <Route path="/auth/*" component={Auth} />
            <Route path="/login" component={Auth} />
            <Route path="/register" component={Auth} />
            
            {/* User Profile Routes */}
            <Route path="/profile" component={UserProfile} />
            <Route path="/profile/*" component={UserProfile} />
            
            {/* Admin Portal Routes */}
            <Route path="/admin" component={AdminRouter} />
            <Route path="/admin/*" component={AdminRouter} />
            
            {/* Seller Dashboard Routes */}
            <Route path="/seller/*" component={SellerDashboard} />
            
            {/* Correspondent Portal Routes */}
            <Route path="/correspondent-portal" component={CorrespondentPortal} />
            
            {/* 404 Route */}
            <Route component={NotFound} />
          </Switch>
        </Suspense>
        
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}