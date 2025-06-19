import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Phone, User, Lock, ArrowRight, Users, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaGoogle, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [userType, setUserType] = useState<"buyer" | "seller">("buyer");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // For multi-step signup

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    region: "",
    culturalBackground: "",
    preferredLanguage: "English",
    // Seller specific
    storeName: "",
    storeDescription: "",
    culturalIdentity: "",
    specializations: [] as string[],
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleSpecialization = (spec: string) => {
    setFormData(prev => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter(s => s !== spec)
        : [...prev.specializations, spec]
    }));
  };

  const productCategories = [
    "Fashion & Clothing", "Beauty & Wellness", "Food & Spices", 
    "Art & Craft", "Jewelry & Adornments", "Books & Literature",
    "Cultural Instruments", "Home & Lifestyle", "Gift Sets"
  ];

  const countries = [
    "Nigeria", "Ghana", "Kenya", "South Africa", "Ethiopia", "Morocco",
    "Egypt", "Tanzania", "Uganda", "Senegal", "Cameroon", "Ivory Coast"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sandy-brown/10 via-white to-burnt-orange/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-dark-brown mb-2">
            Welcome to MyBlak
          </h1>
          <p className="text-gray-600">
            {mode === "login" 
              ? "Sign in to access your account and explore authentic African marketplace"
              : "Join our community of African artisans and culture enthusiasts"
            }
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mode Selection */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-center">
                    {mode === "login" ? "Sign In" : "Create Account"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Login/Signup Toggle */}
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setMode("login")}
                      className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                        mode === "login"
                          ? "bg-white text-burnt-orange shadow-sm"
                          : "text-gray-600"
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setMode("signup")}
                      className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                        mode === "signup"
                          ? "bg-white text-burnt-orange shadow-sm"
                          : "text-gray-600"
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* User Type Selection for Signup */}
                  {mode === "signup" && (
                    <div className="space-y-4">
                      <h3 className="font-semibold text-center text-dark-brown">I want to...</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setUserType("buyer")}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            userType === "buyer"
                              ? "border-burnt-orange bg-burnt-orange/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <Users className="h-8 w-8 mx-auto mb-2 text-burnt-orange" />
                          <p className="font-medium">Buy Products</p>
                          <p className="text-sm text-gray-600">Explore authentic African goods</p>
                        </button>
                        <button
                          onClick={() => setUserType("seller")}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            userType === "seller"
                              ? "border-burnt-orange bg-burnt-orange/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <Store className="h-8 w-8 mx-auto mb-2 text-burnt-orange" />
                          <p className="font-medium">Sell Products</p>
                          <p className="text-sm text-gray-600">Share your cultural crafts</p>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Social Login */}
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full" size="lg">
                      <FaGoogle className="mr-2 h-4 w-4" />
                      Continue with Google
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      <FaFacebook className="mr-2 h-4 w-4 text-blue-600" />
                      Continue with Facebook
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      <FaWhatsapp className="mr-2 h-4 w-4 text-green-600" />
                      Continue with WhatsApp
                    </Button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-gray-500">Or</span>
                    </div>
                  </div>

                  {/* Email/Password Form */}
                  <form className="space-y-4">
                    {mode === "signup" && step === 1 && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">First Name</label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                              <input
                                type="text"
                                value={formData.firstName}
                                onChange={(e) => handleInputChange("firstName", e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burnt-orange focus:border-transparent"
                                placeholder="John"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Last Name</label>
                            <input
                              type="text"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange("lastName", e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burnt-orange focus:border-transparent"
                              placeholder="Doe"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burnt-orange focus:border-transparent"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burnt-orange focus:border-transparent"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {mode === "signup" && (
                      <div>
                        <label className="block text-sm font-medium mb-1">Confirm Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <input
                            type="password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burnt-orange focus:border-transparent"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>
                    )}

                    {mode === "login" && (
                      <div className="text-right">
                        <a href="#" className="text-sm text-burnt-orange hover:underline">
                          Forgot password?
                        </a>
                      </div>
                    )}

                    <Button className="w-full bg-burnt-orange hover:bg-firebrick" size="lg">
                      {mode === "login" ? "Sign In" : "Continue"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>

                  <p className="text-center text-sm text-gray-600">
                    {mode === "login" ? (
                      <>
                        Don't have an account?{" "}
                        <button
                          onClick={() => setMode("signup")}
                          className="text-burnt-orange hover:underline font-medium"
                        >
                          Sign up
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <button
                          onClick={() => setMode("login")}
                          className="text-burnt-orange hover:underline font-medium"
                        >
                          Sign in
                        </button>
                      </>
                    )}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Cultural Context & Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    {userType === "buyer" ? "Discover Authentic Africa" : "Share Your Heritage"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {userType === "buyer" ? (
                    <>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Connect with artisans across 54 African countries</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Discover products rooted in ancestral traditions</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Support sustainable cultural preservation</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Learn the stories behind every purchase</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Reach global customers seeking authentic African goods</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Share your cultural heritage and craftsmanship</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Access tools for storytelling and cultural context</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full mt-2"></div>
                        <p className="text-gray-600">Secure payments and global shipping support</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Cultural Identity Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Cultural Connections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {["Yoruba", "Igbo", "Hausa", "Akan", "Zulu", "Amhara", "Swahili", "Berber"].map((culture) => (
                      <Badge key={culture} variant="outline" className="justify-center">
                        {culture}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    Connect with your cultural roots and discover products from your heritage
                  </p>
                </CardContent>
              </Card>

              {/* Security Notice */}
              <Card className="bg-sandy-brown/5 border-sandy-brown/20">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Lock className="h-4 w-4 text-burnt-orange" />
                    <span className="font-medium text-dark-brown">Secure & Verified</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Your data is protected with bank-level encryption. All sellers undergo cultural authenticity verification.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}