import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-display font-bold text-goldenrod mb-4">MyBlak</h3>
            <p className="text-white/80 mb-6 max-w-md">
              Celebrating and preserving African culture while building bridges for global understanding and economic opportunity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-goldenrod transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-goldenrod transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-goldenrod transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-goldenrod transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-goldenrod transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Platforms</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">MyBlak TV</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Marketplace</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Language Hub</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Research Center</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Correspondents</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Help Center</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/80 hover:text-goldenrod transition-colors">Community Guidelines</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60">
            © 2024 MyBlak. All rights reserved. Proudly celebrating African excellence worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
