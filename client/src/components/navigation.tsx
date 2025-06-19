import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X, ShoppingCart, User, Globe, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", active: location === "/" },
    { href: "/marketplace", label: "Marketplace", active: location === "/marketplace" },
    { href: "/tv", label: "TV", active: location === "/tv" },
    { href: "/research", label: "Research", active: location === "/research" },
    { href: "/language-hub", label: "Language Hub", active: location === "/language-hub" },
    { href: "/correspondents", label: "Correspondents", active: location === "/correspondents" },
    { href: "/true-identity", label: "True Identity", active: location === "/true-identity" }
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-burnt-orange to-firebrick rounded-lg flex items-center justify-center">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-dark-brown">
              MyBlak
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={`${item.href}-${index}`}
                href={item.href}
                className={`font-medium transition-colors ${
                  item.active
                    ? "text-burnt-orange border-b-2 border-burnt-orange"
                    : "text-gray-700 hover:text-burnt-orange"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Wishlist
              <Badge className="ml-2 bg-red-500 text-white">3</Badge>
            </Button>
            <Button variant="ghost" size="sm">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart
              <Badge className="ml-2 bg-burnt-orange text-white">2</Badge>
            </Button>
            <Link href="/auth">
              <Button className="bg-burnt-orange hover:bg-firebrick">
                <User className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            </Link>
            <Link href="/admin" className="ml-2">
              <Button variant="outline" size="sm">
                Admin
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={`mobile-${item.href}-${index}`}
                  href={item.href}
                  className={`font-medium py-2 px-4 rounded-lg transition-colors ${
                    item.active
                      ? "text-burnt-orange bg-burnt-orange/5"
                      : "text-gray-700 hover:text-burnt-orange hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Button variant="outline" size="sm" className="justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Wishlist (3)
                </Button>
                <Button variant="outline" size="sm" className="justify-start">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart (2)
                </Button>
                <Link href="/auth">
                  <Button className="w-full bg-burnt-orange hover:bg-firebrick">
                    <User className="h-4 w-4 mr-2" />
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}