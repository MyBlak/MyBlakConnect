import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Eye, EyeOff, Shield } from "lucide-react";

interface LoginProps {
  onLogin: (userData: any, token: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("blakwears23@gmail.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/auth/login", {
        email,
        password
      });

      if (response.token) {
        // Store token immediately
        localStorage.setItem("admin_token", response.token);
        console.log("Login - Token stored:", response.token.substring(0, 20) + "...");
        
        // Verify admin role
        const roleResponse = await fetch("/api/admin/role", {
          headers: {
            'Authorization': `Bearer ${response.token}`
          }
        });
        
        if (roleResponse.ok) {
          const adminData = await roleResponse.json();
          console.log("Login - Admin data retrieved:", adminData);
          // Use email from login response, not from admin data
          const adminEmail = response.user?.email || email;
          // Store email for future page refreshes
          localStorage.setItem("admin_email", adminEmail);
          
          onLogin({
            id: adminData.userId || adminData.id,
            email: adminEmail,
            role: adminData.adminType
          }, response.token);
          toast({
            title: "Welcome to MyBlak Admin",
            description: "You have successfully logged in to the admin portal."
          });
        } else {
          throw new Error("Access denied. Admin privileges required.");
        }
      } else {
        throw new Error("Login failed - no token received.");
      }
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials or insufficient privileges.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">MyBlak Admin Portal</CardTitle>
          <CardDescription>
            Sign in to access the administration dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@myblak.com"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Admin: blakwears23@gmail.com</p>
            <p className="text-xs text-gray-500 mt-1">Contact support for access credentials</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}