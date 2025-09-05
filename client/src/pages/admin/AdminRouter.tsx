import { Switch, Route, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import Dashboard from "./Dashboard";
import TvContentManager from "./TvContentManager";
import Users from "./Users";
import Analytics from "./Analytics";
import Settings from "./Settings";
import Login from "./Login";
import ResearchCms from "./ResearchCms";
import LanguageCms from "./LanguageCms";
import CorrespondentsCms from "./CorrespondentsCms";
import MarketplaceCms from "./MarketplaceCms";

interface AdminUser {
  id: string;
  email: string;
  role: string;
  isAuthenticated: boolean;
}

export default function AdminRouter() {
  const [location] = useLocation();
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check admin authentication
  useEffect(() => {
    const checkAdminAuth = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        console.log("AdminRouter - checking auth with token:", token ? token.substring(0, 20) + "..." : "NO TOKEN");
        
        if (!token) {
          setIsLoading(false);
          return;
        }

        // Try to verify the token by fetching admin role
        const response = await fetch("/api/admin/role", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          console.log("AdminRouter - Admin verified:", data);
          // Get stored email from localStorage (set during login)
          const storedEmail = localStorage.getItem("admin_email") || "admin@myblak.com";
          setAdminUser({
            id: data.userId || data.id,
            email: storedEmail,
            role: data.adminType,
            isAuthenticated: true
          });
        } else {
          console.error("AdminRouter - Token verification failed");
          localStorage.removeItem("admin_token");
          localStorage.removeItem("admin_email");
        }
      } catch (error) {
        console.error("Admin auth check failed:", error);
        localStorage.removeItem("admin_token");
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminAuth();
  }, []);

  const handleAdminLogin = (userData: any, token: string) => {
    localStorage.setItem("admin_token", token);
    setAdminUser({
      id: userData.id,
      email: userData.email,
      role: userData.role,
      isAuthenticated: true
    });
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_email");
    setAdminUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading admin portal...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, show login
  if (!adminUser?.isAuthenticated) {
    return <Login onLogin={handleAdminLogin} />;
  }

  return (
    <AdminLayout user={adminUser} onLogout={handleAdminLogout}>
      <Switch>
        <Route path="/admin" component={Dashboard} />
        <Route path="/admin/dashboard" component={Dashboard} />
        <Route path="/admin/tv-content" component={TvContentManager} />
        <Route path="/admin/research" component={ResearchCms} />
        <Route path="/admin/languages" component={LanguageCms} />
        <Route path="/admin/correspondents" component={CorrespondentsCms} />
        <Route path="/admin/marketplace" component={MarketplaceCms} />
        <Route path="/admin/users" component={Users} />
        <Route path="/admin/analytics" component={Analytics} />
        <Route path="/admin/settings" component={Settings} />
        <Route>
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
              <p className="text-gray-600">The admin page you're looking for doesn't exist.</p>
            </div>
          </div>
        </Route>
      </Switch>
    </AdminLayout>
  );
}