import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Crown, Users, Star, ChevronRight, Play, BookOpen, ShoppingBag, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const journeySteps = [
  { id: 1, title: "Your Town", description: "Where your story begins", icon: "🏘️", active: true, completed: true },
  { id: 2, title: "Local Government", description: "Regional connections", icon: "🏛️", active: true, completed: true },
  { id: 3, title: "State", description: "Cultural heritage", icon: "🗺️", active: true, completed: false },
  { id: 4, title: "Country", description: "National identity", icon: "🇳🇬", active: false, completed: false },
  { id: 5, title: "Region", description: "Continental roots", icon: "🌍", active: false, completed: false }
];

const townProfile = {
  name: "Ilorin",
  state: "Kwara State",
  country: "Nigeria",
  region: "West Africa",
  population: "1.2M+",
  founded: "1450s",
  meaning: "Land of Warriors",
  majorEthnic: ["Yoruba", "Hausa", "Fulani", "Nupe"],
  languages: ["Yoruba", "Hausa", "Arabic", "English"],
  traditions: ["Egungun Festival", "Durbar Festival", "Traditional Wrestling"],
  notableFigures: [
    { name: "Alimi Abdulsalami", role: "Founder of Modern Ilorin", period: "1450-1470" },
    { name: "Emir Zubairu", role: "Traditional Ruler", period: "1995-Present" }
  ],
  kingdoms: [
    { name: "Ilorin Emirate", period: "1824-Present", significance: "Islamic Kingdom established by Fulani conquest" }
  ]
};

const recommendations = {
  marketplace: [
    { id: 1, title: "Traditional Aso Oke from Ilorin Weavers", price: "$45", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=150&fit=crop" },
    { id: 2, title: "Fulani Leather Crafts", price: "$32", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=150&fit=crop" }
  ],
  tv: [
    { id: 1, title: "The Story of Ilorin Emirate", duration: "28:45", image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73162?w=200&h=150&fit=crop" },
    { id: 2, title: "Egungun Masquerade Festival", duration: "15:30", image: "https://images.unsplash.com/photo-1594736797933-d0c4d17a7215?w=200&h=150&fit=crop" }
  ],
  language: [
    { id: 1, title: "Yoruba Basics for Ilorin Dialect", progress: 35, level: "Beginner" },
    { id: 2, title: "Hausa Greetings & Market Terms", progress: 0, level: "Start Now" }
  ],
  research: [
    { id: 1, title: "The Fulani Conquest of Ilorin", author: "Dr. Abubakar Imam", citations: 23 },
    { id: 2, title: "Traditional Architecture of Kwara State", author: "Prof. Fatima Adamu", citations: 18 }
  ]
};

export default function TrueIdentity() {
  const [currentStep, setCurrentStep] = useState(1);
  const [searchTown, setSearchTown] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleTownSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTown.toLowerCase() === "ilorin") {
      setShowResults(true);
    }
  };

  const nextStep = () => {
    if (currentStep < journeySteps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  if (!showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80 mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to MyBlak
            </Button>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-6xl mb-6">🧭</div>
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-burnt-orange to-deep-gold bg-clip-text text-transparent">
              Discover Your True Identity
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl">
              Enter your town or village of origin and embark on a personalized journey through your cultural heritage, 
              ancestral connections, and the rich history that shaped your identity.
            </p>
            
            <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 border-burnt-orange/20">
              <h2 className="text-2xl font-bold mb-6">Where Does Your Story Begin?</h2>
              <form onSubmit={handleTownSearch} className="space-y-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    value={searchTown}
                    onChange={(e) => setSearchTown(e.target.value)}
                    placeholder="Enter your town, village, or city of origin..."
                    className="pl-12 h-14 text-lg"
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-burnt-orange hover:bg-burnt-orange/90 text-white h-14 text-lg"
                >
                  Begin My Journey
                </Button>
              </form>
              
              <div className="mt-8 text-sm text-gray-600">
                <p className="mb-2">Popular searches:</p>
                <div className="flex flex-wrap gap-2">
                  {["Lagos", "Accra", "Nairobi", "Dakar", "Cape Town", "Addis Ababa"].map((city) => (
                    <Button
                      key={city}
                      variant="outline"
                      size="sm"
                      onClick={() => { setSearchTown(city); setShowResults(true); }}
                      className="text-xs"
                    >
                      {city}
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6">
                <div className="text-3xl mb-3">🏛️</div>
                <h3 className="font-semibold mb-2">Historical Depth</h3>
                <p className="text-sm text-gray-600">Explore kingdoms, empires, and ancient civilizations connected to your origin</p>
              </div>
              <div className="p-6">
                <div className="text-3xl mb-3">👥</div>
                <h3 className="font-semibold mb-2">Cultural Connections</h3>
                <p className="text-sm text-gray-600">Discover ethnic groups, languages, and traditions that shape your heritage</p>
              </div>
              <div className="p-6">
                <div className="text-3xl mb-3">🌍</div>
                <h3 className="font-semibold mb-2">Modern Relevance</h3>
                <p className="text-sm text-gray-600">Connect with contemporary culture, language learning, and community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <div className="text-2xl font-bold text-burnt-orange">True Identity</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowResults(false)}
              >
                🔍 Search New Location
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Journey Progress */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-center mb-8">Your Cultural Journey</h1>
          <div className="flex justify-center">
            <div className="flex items-center space-x-4 bg-white p-6 rounded-2xl shadow-lg">
              {journeySteps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    onClick={() => step.active && setCurrentStep(step.id)}
                    className={`flex flex-col items-center cursor-pointer ${
                      currentStep === step.id ? 'scale-110' : ''
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all ${
                      step.completed 
                        ? 'bg-green-100 border-2 border-green-500' 
                        : step.active 
                          ? 'bg-burnt-orange text-white' 
                          : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step.completed ? '✓' : step.icon}
                    </div>
                    <div className={`mt-2 text-center ${currentStep === step.id ? 'font-bold text-burnt-orange' : 'text-gray-600'}`}>
                      <div className="text-sm font-medium">{step.title}</div>
                      <div className="text-xs">{step.description}</div>
                    </div>
                  </motion.div>
                  {index < journeySteps.length - 1 && (
                    <ChevronRight className={`w-6 h-6 mx-2 ${step.active ? 'text-burnt-orange' : 'text-gray-300'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Profile */}
                <div className="lg:col-span-2">
                  <Card className="p-8 bg-white shadow-xl">
                    <div className="text-center mb-8">
                      <div className="text-6xl mb-4">🏘️</div>
                      <h2 className="text-4xl font-bold text-burnt-orange mb-2">{townProfile.name}</h2>
                      <p className="text-xl text-gray-600">{townProfile.meaning}</p>
                      <div className="flex justify-center space-x-4 mt-4">
                        <Badge variant="secondary">{townProfile.state}</Badge>
                        <Badge variant="secondary">{townProfile.country}</Badge>
                        <Badge variant="secondary">{townProfile.region}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-gray-800 mb-2">Quick Facts</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Population:</span>
                              <span className="font-medium">{townProfile.population}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Founded:</span>
                              <span className="font-medium">{townProfile.founded}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Major Ethnic Groups:</span>
                              <span className="font-medium">{townProfile.majorEthnic.slice(0, 2).join(', ')}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-gray-800 mb-2">Languages</h3>
                          <div className="flex flex-wrap gap-2">
                            {townProfile.languages.map((lang) => (
                              <Badge key={lang} variant="outline" className="text-xs">
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-gray-800 mb-2">Cultural Traditions</h3>
                          <div className="space-y-2">
                            {townProfile.traditions.map((tradition, index) => (
                              <div key={index} className="flex items-center space-x-2 text-sm">
                                <div className="w-2 h-2 bg-burnt-orange rounded-full"></div>
                                <span>{tradition}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-gray-800 mb-2">Historical Significance</h3>
                          <div className="space-y-2">
                            {townProfile.kingdoms.map((kingdom, index) => (
                              <div key={index} className="text-sm">
                                <div className="font-medium">{kingdom.name}</div>
                                <div className="text-gray-600">{kingdom.period}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="font-semibold text-gray-800 mb-4">Notable Figures</h3>
                      <div className="space-y-3">
                        {townProfile.notableFigures.map((figure, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <div className="font-medium">{figure.name}</div>
                              <div className="text-sm text-gray-600">{figure.role}</div>
                            </div>
                            <div className="text-sm text-gray-500">{figure.period}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 text-center">
                      <Button 
                        onClick={nextStep}
                        size="lg" 
                        className="bg-burnt-orange hover:bg-burnt-orange/90 text-white"
                      >
                        Explore Regional Heritage
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </Card>
                </div>

                {/* Recommendations Sidebar */}
                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <ShoppingBag className="w-5 h-5 mr-2 text-burnt-orange" />
                      Marketplace
                    </h3>
                    <div className="space-y-3">
                      {recommendations.marketplace.map((item) => (
                        <div key={item.id} className="flex space-x-3">
                          <img src={item.image} alt={item.title} className="w-16 h-12 object-cover rounded" />
                          <div className="flex-1">
                            <div className="font-medium text-sm line-clamp-2">{item.title}</div>
                            <div className="text-burnt-orange font-semibold">{item.price}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href="/marketplace">
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        View All from Ilorin
                      </Button>
                    </Link>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <Play className="w-5 h-5 mr-2 text-burnt-orange" />
                      MyBlak TV
                    </h3>
                    <div className="space-y-3">
                      {recommendations.tv.map((video) => (
                        <div key={video.id} className="flex space-x-3">
                          <img src={video.image} alt={video.title} className="w-16 h-12 object-cover rounded" />
                          <div className="flex-1">
                            <div className="font-medium text-sm line-clamp-2">{video.title}</div>
                            <div className="text-gray-600 text-xs">{video.duration}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href="/tv">
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        Watch Ilorin Stories
                      </Button>
                    </Link>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <Volume2 className="w-5 h-5 mr-2 text-burnt-orange" />
                      Language Hub
                    </h3>
                    <div className="space-y-3">
                      {recommendations.language.map((course) => (
                        <div key={course.id} className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div className="font-medium text-sm">{course.title}</div>
                            <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                          </div>
                          {course.progress > 0 && (
                            <Progress value={course.progress} className="h-2" />
                          )}
                        </div>
                      ))}
                    </div>
                    <Link href="/language-hub">
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        Learn Local Languages
                      </Button>
                    </Link>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <BookOpen className="w-5 h-5 mr-2 text-burnt-orange" />
                      Research
                    </h3>
                    <div className="space-y-3">
                      {recommendations.research.map((article) => (
                        <div key={article.id} className="space-y-1">
                          <div className="font-medium text-sm line-clamp-2">{article.title}</div>
                          <div className="text-xs text-gray-600">
                            by {article.author} • {article.citations} citations
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href="/research">
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        Read More Research
                      </Button>
                    </Link>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Sharing Section */}
        <div className="mt-12 text-center">
          <Card className="p-8 bg-gradient-to-r from-burnt-orange/10 to-deep-gold/10">
            <h3 className="text-2xl font-bold mb-4">Share Your Cultural Journey</h3>
            <p className="text-gray-600 mb-6">
              Create a personalized identity card to share your heritage story with friends and family
            </p>
            <div className="flex justify-center space-x-4">
              <Button variant="outline">
                📱 Create Identity Card
              </Button>
              <Button variant="outline">
                📧 Email Journey
              </Button>
              <Button variant="outline">
                🌐 Share on Social
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default TrueIdentity;