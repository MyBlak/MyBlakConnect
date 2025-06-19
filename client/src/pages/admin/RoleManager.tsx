import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Shield,
  Users,
  UserPlus,
  Settings,
  Key,
  Eye,
  Edit,
  Trash2,
  Crown,
  Lock,
} from "lucide-react";

const createAdminSchema = z.object({
  email: z.string().email("Valid email is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  role: z.string().min(1, "Role is required"),
  permissions: z.array(z.string()).min(1, "At least one permission is required"),
});

type CreateAdminForm = z.infer<typeof createAdminSchema>;

const adminRoles = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full system access with ability to manage all users and settings',
    permissions: ['all'],
    level: 10,
  },
  {
    id: 'content_admin',
    name: 'Content Admin',
    description: 'Manage all platform content and moderate community interactions',
    permissions: ['content.manage', 'community.moderate', 'users.view'],
    level: 8,
  },
  {
    id: 'marketplace_admin',
    name: 'Marketplace Admin',
    description: 'Oversee marketplace operations, vendors, and transactions',
    permissions: ['marketplace.manage', 'vendors.manage', 'orders.manage'],
    level: 7,
  },
  {
    id: 'tv_content_admin',
    name: 'TV Content Admin',
    description: 'Curate and manage MyBlak TV content and streaming',
    permissions: ['tv.manage', 'content.create', 'media.upload'],
    level: 6,
  },
  {
    id: 'language_admin',
    name: 'Language Hub Admin',
    description: 'Manage language learning content and curriculum',
    permissions: ['language.manage', 'lessons.create', 'content.moderate'],
    level: 6,
  },
  {
    id: 'research_admin',
    name: 'Research Admin',
    description: 'Oversee research publications and academic content',
    permissions: ['research.manage', 'publications.review', 'scholars.verify'],
    level: 6,
  },
  {
    id: 'correspondent_admin',
    name: 'Correspondent Admin',
    description: 'Manage community correspondents and story submissions',
    permissions: ['correspondents.manage', 'stories.review', 'payments.process'],
    level: 5,
  },
  {
    id: 'community_moderator',
    name: 'Community Moderator',
    description: 'Moderate user interactions and enforce community guidelines',
    permissions: ['community.moderate', 'posts.review', 'users.warn'],
    level: 4,
  },
];

function RoleManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [createAdminDialogOpen, setCreateAdminDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<any>(null);

  // Mock data - replace with real API calls
  const adminUsers = [
    {
      id: 1,
      email: "blakwears23@gmail.com",
      firstName: "Super",
      lastName: "Admin",
      role: "super_admin",
      status: "active",
      lastLogin: "2024-03-15T10:30:00Z",
      createdAt: "2024-01-01T00:00:00Z",
    },
    {
      id: 2,
      email: "content@myblak.com",
      firstName: "Sarah",
      lastName: "Johnson",
      role: "content_admin",
      status: "active",
      lastLogin: "2024-03-14T15:45:00Z",
      createdAt: "2024-02-15T10:00:00Z",
    },
    {
      id: 3,
      email: "marketplace@myblak.com",
      firstName: "Michael",
      lastName: "Chen",
      role: "marketplace_admin",
      status: "active",
      lastLogin: "2024-03-13T09:20:00Z",
      createdAt: "2024-02-20T14:30:00Z",
    },
  ];

  const adminLogs = [
    {
      id: 1,
      adminId: 1,
      adminEmail: "blakwears23@gmail.com",
      action: "User Created",
      target: "content@myblak.com",
      details: "Created new Content Admin user",
      timestamp: "2024-03-15T10:30:00Z",
      ipAddress: "192.168.1.1",
    },
    {
      id: 2,
      adminId: 2,
      adminEmail: "content@myblak.com",
      action: "Content Moderated",
      target: "Post #12345",
      details: "Removed inappropriate content",
      timestamp: "2024-03-14T15:45:00Z",
      ipAddress: "192.168.1.5",
    },
  ];

  const stats = {
    totalAdmins: adminUsers.length,
    activeAdmins: adminUsers.filter(u => u.status === 'active').length,
    totalRoles: adminRoles.length,
    recentActions: adminLogs.length,
  };

  // Create admin mutation
  const createAdminMutation = useMutation({
    mutationFn: async (data: CreateAdminForm) => {
      return apiRequest("POST", "/api/admin/create-admin", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Admin user created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      setCreateAdminDialogOpen(false);
      createAdminForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create admin user",
        variant: "destructive",
      });
    },
  });

  // Form
  const createAdminForm = useForm<CreateAdminForm>({
    resolver: zodResolver(createAdminSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      role: "",
      permissions: [],
    },
  });

  const getRoleInfo = (roleId: string) => {
    return adminRoles.find(role => role.id === roleId) || adminRoles[0];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Role & User Management</h1>
          <p className="text-muted-foreground">
            Manage admin roles, permissions, and user access controls
          </p>
        </div>
        <Dialog open={createAdminDialogOpen} onOpenChange={setCreateAdminDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Create Admin User
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Admin User</DialogTitle>
              <DialogDescription>
                Add a new administrator with specific role and permissions
              </DialogDescription>
            </DialogHeader>
            <Form {...createAdminForm}>
              <form onSubmit={createAdminForm.handleSubmit((data) => createAdminMutation.mutate(data))} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createAdminForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter first name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createAdminForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter last name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={createAdminForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="admin@myblak.com" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={createAdminForm.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Admin Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select admin role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {adminRoles.map((role) => (
                            <SelectItem key={role.id} value={role.id}>
                              <div className="flex items-center">
                                {role.level >= 8 && <Crown className="mr-2 h-3 w-3" />}
                                {role.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {createAdminForm.watch("role") && (
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="font-medium">{getRoleInfo(createAdminForm.watch("role")).name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {getRoleInfo(createAdminForm.watch("role")).description}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Permissions: {getRoleInfo(createAdminForm.watch("role")).permissions.join(', ')}
                    </div>
                  </div>
                )}
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setCreateAdminDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createAdminMutation.isPending}>
                    {createAdminMutation.isPending ? "Creating..." : "Create Admin"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Admins</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAdmins}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeAdmins} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRoles}</div>
            <p className="text-xs text-muted-foreground">
              Available roles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Actions</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentActions}</div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Level</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">High</div>
            <p className="text-xs text-muted-foreground">
              System security
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList>
          <TabsTrigger value="users">Admin Users</TabsTrigger>
          <TabsTrigger value="roles">Role Definitions</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Admin Users</CardTitle>
              <CardDescription>
                Manage administrator accounts and their access levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminUsers.map((user) => {
                    const roleInfo = getRoleInfo(user.role);
                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium flex items-center">
                              {user.firstName} {user.lastName}
                              {roleInfo.level >= 8 && <Crown className="ml-2 h-3 w-3 text-yellow-500" />}
                            </div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={roleInfo.level >= 8 ? "default" : "secondary"}>
                            {roleInfo.name}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.status === 'active' ? "default" : "secondary"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.lastLogin).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {user.role !== 'super_admin' && (
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {adminRoles.map((role) => (
              <Card key={role.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {role.level >= 8 && <Crown className="mr-2 h-4 w-4 text-yellow-500" />}
                    {role.name}
                    <Badge variant="outline" className="ml-auto">
                      Level {role.level}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Permissions:</div>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.map((permission) => (
                        <Badge key={permission} variant="secondary" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>
                Overview of permissions across different admin roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Permission matrix visualization coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Admin Activity Logs</CardTitle>
              <CardDescription>
                Track administrative actions and system changes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Admin</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>{log.adminEmail}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{log.action}</Badge>
                      </TableCell>
                      <TableCell>{log.target}</TableCell>
                      <TableCell>{log.details}</TableCell>
                      <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                      <TableCell>{log.ipAddress}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default RoleManager;