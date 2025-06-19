import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PlatformGrid from "@/components/platform-grid";
import StoriesCarousel from "@/components/stories-carousel";
import InteractiveMap from "@/components/interactive-map";
import CommunityHighlights from "@/components/community-highlights";
import NewsletterSignup from "@/components/newsletter-signup";
import Footer from "@/components/footer";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="font-body bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-display font-bold text-burnt-orange">MyBlak</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button onClick={() => scrollToSection('home')} className="text-dark-brown hover:text-burnt-orange px-3 py-2 text-sm font-medium transition-colors">Home</button>
                <button onClick={() => scrollToSection('platforms')} className="text-dark-brown hover:text-burnt-orange px-3 py-2 text-sm font-medium transition-colors">Platforms</button>
                <button onClick={() => scrollToSection('stories')} className="text-dark-brown hover:text-burnt-orange px-3 py-2 text-sm font-medium transition-colors">Stories</button>
                <button onClick={() => scrollToSection('explore')} className="text-dark-brown hover:text-burnt-orange px-3 py-2 text-sm font-medium transition-colors">Explore</button>
                <button onClick={() => scrollToSection('community')} className="text-dark-brown hover:text-burnt-orange px-3 py-2 text-sm font-medium transition-colors">Community</button>
              </div>
            </div>
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-dark-brown hover:text-burnt-orange"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block px-3 py-2 text-base font-medium text-dark-brown hover:text-burnt-orange">Home</button>
              <button onClick={() => scrollToSection('platforms')} className="block px-3 py-2 text-base font-medium text-dark-brown hover:text-burnt-orange">Platforms</button>
              <button onClick={() => scrollToSection('stories')} className="block px-3 py-2 text-base font-medium text-dark-brown hover:text-burnt-orange">Stories</button>
              <button onClick={() => scrollToSection('explore')} className="block px-3 py-2 text-base font-medium text-dark-brown hover:text-burnt-orange">Explore</button>
              <button onClick={() => scrollToSection('community')} className="block px-3 py-2 text-base font-medium text-dark-brown hover:text-burnt-orange">Community</button>
            </div>
          </div>
        )}
      </nav>

      <main>
        <HeroSection />
        <PlatformGrid />
        <StoriesCarousel />
        <InteractiveMap />
        <CommunityHighlights />
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
