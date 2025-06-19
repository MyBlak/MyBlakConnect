import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Menu,
  LogOut,
  Store,
  Languages,
  BookOpen,
  Camera,
  MessageSquare,
  Shield,
  Crown,
  Bell,
  Search,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    description: "Overview and analytics",
  },
  {
    name: "Marketplace CMS",
    href: "/admin/marketplace",
    icon: Store,
    description: "Manage vendors and products",
  },
  {
    name: "TV Content",
    href: "/admin/tv",
    icon: Camera,
    description: "Manage video content",
  },
  {
    name: "Language Hub",
    href: "/admin/language",
    icon: Languages,
    description: "Manage languages and lessons",
  },
  {
    name: "Research Portal",
    href: "/admin/research",
    icon: BookOpen,
    description: "Manage research content",
  },
  {
    name: "Correspondents",
    href: "/admin/correspondents",
    icon: FileText,
    description: "Manage community correspondents",
  },
  {
    name: "Community",
    href: "/admin/community",
    icon: MessageSquare,
    description: "Moderate community content",
  },
  {
    name: "User Management",
    href: "/admin/users",
    icon: Users,
    description: "Manage platform users",
  },
  {
    name: "Role Management",
    href: "/admin/roles",
    icon: Shield,
    description: "Manage admin roles and permissions",
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
    description: "System configuration",
  },
];

function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mock admin user data
  const adminUser = {
    firstName: "Super",
    lastName: "Admin",
    email: "blakwears23@gmail.com",
    role: "super_admin",
    profileImageUrl: null,
  };

  const isActivePath = (path: string) => {
    if (path === "/admin" && location === "/admin") return true;
    if (path !== "/admin" && location.startsWith(path)) return true;
    return false;
  };

  const Sidebar = ({ mobile = false }) => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center px-6 border-b">
        <Link href="/admin">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Crown className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">MyBlak</div>
              <div className="text-xs text-muted-foreground">Admin Portal</div>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4 pt-6">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link href={item.href}>
                <Button
                  variant={isActivePath(item.href) ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => mobile && setMobileMenuOpen(false)}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">{item.name}</div>
                    {!mobile && (
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    )}
                  </div>
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User info at bottom */}
      <div className="border-t p-4">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={adminUser.profileImageUrl || ""} alt={adminUser.email} />
            <AvatarFallback>{adminUser.firstName?.[0]}{adminUser.lastName?.[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">
              {adminUser.firstName} {adminUser.lastName}
            </div>
            <div className="text-xs text-muted-foreground">{adminUser.email}</div>
            <div className="text-xs text-muted-foreground capitalize">{adminUser.role?.replace('_', ' ')}</div>
          </div>
          {adminUser.role === 'super_admin' && (
            <Crown className="h-4 w-4 text-yellow-500" />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="border-r bg-card">
          <Sidebar />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <Sidebar mobile />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center space-x-4">
              {/* Mobile menu button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="md:hidden">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
              </Sheet>

              {/* Breadcrumb */}
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Admin Portal</span>
                {location !== "/admin" && (
                  <>
                    <span>/</span>
                    <span className="font-medium text-foreground">
                      {navigation.find(item => isActivePath(item.href))?.name || "Unknown"}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4" />
              </Button>

              {/* Notifications */}
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>

              {/* User menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={adminUser.profileImageUrl || ""} alt={adminUser.email} />
                      <AvatarFallback>{adminUser.firstName?.[0]}{adminUser.lastName?.[0]}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {adminUser.firstName} {adminUser.lastName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {adminUser.email}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground capitalize">
                        {adminUser.role?.replace('_', ' ')}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Account Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;