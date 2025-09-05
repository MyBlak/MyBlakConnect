import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Home,
  Users,
  FileText,
  BarChart3,
  Settings,
  Menu,
  LogOut,
  User,
  Tv,
  Store,
  BookOpen,
  Globe,
  MessageSquare,
  Shield,
  X,
  ChevronLeft,
  Search,
  Bell,
  Moon,
  Sun,
  DollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MyBlakLogo } from "@/components/Logo";

interface AdminLayoutProps {
  children: React.ReactNode;
  user: {
    id: string;
    email: string;
    role: string;
  };
  onLogout: () => void;
}

export default function AdminLayout({ children, user, onLogout }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [location] = useLocation();
  const [adminRole, setAdminRole] = useState<any>(null);

  // Fetch admin role details
  useEffect(() => {
    const fetchAdminRole = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        console.log('AdminLayout - Fetching admin role with token:', token ? token.substring(0, 20) + '...' : 'NO TOKEN');
        
        if (!token) {
          console.error('No admin_token found in localStorage');
          return;
        }
        
        const response = await fetch('/api/admin/role', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Admin role data:', data);
          setAdminRole(data);
        } else {
          console.error('Failed to fetch admin role:', response.status, await response.text());
        }
      } catch (error) {
        console.error('Failed to fetch admin role:', error);
      }
    };
    fetchAdminRole();
  }, []);

  // Define all possible navigation items
  const allNavigation = [
    { name: "Dashboard", href: "/admin", icon: Home, description: "Overview & statistics", platform: "dashboard" },
    { name: "TV Content", href: "/admin/tv-content", icon: Tv, description: "Manage video content", platform: "tv" },
    { name: "Marketplace", href: "/admin/marketplace", icon: Store, description: "Products & vendors", platform: "marketplace" },
    { name: "Research", href: "/admin/research", icon: BookOpen, description: "Academic content", platform: "research" },
    { name: "Languages", href: "/admin/languages", icon: Globe, description: "Language courses", platform: "language" },
    { name: "Correspondents", href: "/admin/correspondents", icon: MessageSquare, description: "Community content", platform: "correspondents" },
    { name: "True Identity", href: "/admin/true-identity", icon: Shield, description: "Heritage profiles", platform: "true_identity" },
    { name: "Finance", href: "/admin/finance", icon: DollarSign, description: "Payments & payouts", platform: "finance" },
    { name: "Users", href: "/admin/users", icon: Users, description: "User management", platform: "users" },
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3, description: "Platform insights", platform: "dashboard" },
    { name: "Settings", href: "/admin/settings", icon: Settings, description: "System settings", platform: "settings" },
  ];

  // Filter navigation based on admin role
  const navigation = allNavigation.filter(item => {
    // Dashboard is available to all admins
    if (item.platform === "dashboard") return true;
    
    // Super admin sees everything
    if (adminRole?.adminType === "super_admin") return true;
    
    // Analytics is part of dashboard access
    if (item.platform === "dashboard" && adminRole?.platforms?.includes("dashboard")) return true;
    
    // Settings might be included in the platforms list
    if (item.platform === "settings" && adminRole?.platforms?.includes("settings")) return true;
    
    // Check if admin has access to this platform
    return adminRole?.platforms?.includes(item.platform);
  });

  return (
    <TooltipProvider>
      <div className={cn("min-h-screen bg-gray-50", darkMode && "dark")}>
        <div className="flex h-screen overflow-hidden">
          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 z-40 lg:hidden bg-black/20 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Sidebar */}
          <aside className={cn(
            "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-gray-200 transition-all duration-300 lg:relative lg:z-auto",
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
            sidebarCollapsed ? "lg:w-20" : "lg:w-64"
          )}>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
              <div className={cn(
                "flex items-center gap-3 transition-opacity duration-200",
                sidebarCollapsed && "lg:opacity-0 lg:pointer-events-none"
              )}>
                <MyBlakLogo size="md" />
                <span className="text-sm font-medium text-gray-600">Admin Portal</span>
              </div>
              <div className="flex items-center gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                      className="hidden lg:flex"
                    >
                      <ChevronLeft className={cn(
                        "h-4 w-4 transition-transform",
                        sidebarCollapsed && "rotate-180"
                      )} />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    {sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                  </TooltipContent>
                </Tooltip>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-3">
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const isActive = location === item.href || 
                    (item.href !== "/admin" && location.startsWith(item.href));
                  
                  return (
                    <li key={item.name}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link 
                            href={item.href}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all",
                              isActive
                                ? "bg-orange-50 text-orange-700 shadow-sm"
                                : "text-gray-700 hover:bg-gray-100",
                              sidebarCollapsed && "lg:justify-center"
                            )}>
                            <item.icon className={cn(
                              "h-5 w-5 flex-shrink-0",
                              isActive ? "text-orange-600" : "text-gray-500"
                            )} />
                            <span className={cn(
                              "flex-1",
                              sidebarCollapsed && "lg:hidden"
                            )}>
                              {item.name}
                            </span>
                            {isActive && !sidebarCollapsed && (
                              <div className="w-1 h-5 bg-orange-600 rounded-full lg:block hidden" />
                            )}
                          </Link>
                        </TooltipTrigger>
                        {sidebarCollapsed && (
                          <TooltipContent side="right">
                            <p>{item.name}</p>
                            <p className="text-xs text-gray-500">{item.description}</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* User menu */}
            <div className="border-t border-gray-200 p-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className={cn(
                      "w-full justify-start gap-3 hover:bg-gray-100",
                      sidebarCollapsed && "lg:justify-center"
                    )}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-orange-100 text-orange-700">
                        {user.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className={cn(
                      "flex-1 text-left",
                      sidebarCollapsed && "lg:hidden"
                    )}>
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {user.email}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {adminRole?.adminType ? adminRole.adminType.replace(/_/g, ' ') : user.role.replace('_', ' ')}
                      </p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </aside>

          {/* Main content area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top header bar */}
            <header className="bg-white border-b border-gray-200">
              <div className="flex items-center justify-between h-16 px-4 lg:px-8">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                  <div className="relative lg:w-96">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="search"
                      placeholder="Search..."
                      className="pl-10 bg-gray-50 border-gray-200 focus:bg-white"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Notifications</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDarkMode(!darkMode)}
                      >
                        {darkMode ? (
                          <Sun className="h-5 w-5" />
                        ) : (
                          <Moon className="h-5 w-5" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {darkMode ? "Light mode" : "Dark mode"}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </header>

            {/* Page content */}
            <main className="flex-1 overflow-y-auto bg-gray-50 p-4 lg:p-8">
              <div className="mx-auto max-w-7xl">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}