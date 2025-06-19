import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Compass, 
  Map,
  Search,
  MapPin,
  Clock,
  Star,
  ArrowLeft,
  Plus,
  Users,
  Heart,
  Share,
  BookOpen,
  Camera,
  Award,
  Globe,
  Flag,
  TreePine
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";

interface CulturalJourney {
  id: string;
  title: string;
  description: string;
  region: string;
  tribe: string;
  country: string;
  completionPercentage: number;
  discoveries: number;
  connections: number;
  lastActivity: string;
  featured: boolean;
}

interface Discovery {
  id: string;
  title: string;
  type: "ancestry" | "tradition" | "language" | "location" | "connection";
  description: string;
  region: string;
  tribe: string;
  confidence: number;
  evidence: string[];
  dateDiscovered: string;
  verified: boolean;
}

interface Connection {
  id: string;
  name: string;
  relationship: string;
  tribe: string;
  location: string;
  sharedAncestry: string;
  verified: boolean;
  connectionStrength: number;
}

const sampleJourneys: CulturalJourney[] = [
  {
    id: "1",
    title: "Yoruba Heritage Discovery",
    description: "Exploring ancestral connections to the Yoruba people of Western Nigeria",
    region: "West Africa",
    tribe: "Yoruba",
    country: "Nigeria",
    completionPercentage: 73,
    discoveries: 12,
    connections: 8,
    lastActivity: "2 days ago",
    featured: true
  },
  {
    id: "2", 
    title: "Akan Cultural Journey",
    description: "Tracing roots through Ghana's rich Akan cultural traditions",
    region: "West Africa",
    tribe: "Akan",
    country: "Ghana",
    completionPercentage: 45,
    discoveries: 7,
    connections: 3,
    lastActivity: "1 week ago",
    featured: false
  }
];

const recentDiscoveries: Discovery[] = [
  {
    id: "1",
    title: "Ancestral Village Connection",
    type: "location",
    description: "DNA markers suggest strong ancestral ties to the village of Ife in Osun State",
    region: "West Africa", 
    tribe: "Yoruba",
    confidence: 87,
    evidence: ["DNA Analysis", "Oral History", "Cultural Practices"],
    dateDiscovered: "2024-01-15",
    verified: true
  },
  {
    id: "2",
    title: "Traditional Naming Pattern",
    type: "tradition",
    description: "Family naming conventions match traditional Yoruba naming practices",
    region: "West Africa",
    tribe: "Yoruba", 
    confidence: 94,
    evidence: ["Family Records", "Cultural Analysis"],
    dateDiscovered: "2024-01-12",
    verified: true
  }
];

const potentialConnections: Connection[] = [
  {
    id: "1",
    name: "Adunni Olatunji",
    relationship: "Potential 4th cousin",
    tribe: "Yoruba",
    location: "Lagos, Nigeria",
    sharedAncestry: "Ogundimu lineage from Ife",
    verified: false,
    connectionStrength: 78
  },
  {
    id: "2",
    name: "Marcus Thompson",
    relationship: "Potential distant relative",
    tribe: "Yoruba",
    location: "Atlanta, USA",
    sharedAncestry: "Shared ancestral markers",
    verified: true,
    connectionStrength: 65
  }
];

export default function TrueIdentity() {
  const { user, isAuthenticated, hasTier } = useAuth();
  const [activeJourney, setActiveJourney] = useState<CulturalJourney>(sampleJourneys[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  const canAccessDNA = hasTier("premium");
  const canAccessConnections = hasTier("basic");
  const canAccessAdvanced = hasTier("legacy");

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ancestry": return <TreePine className="h-4 w-4" />;
      case "tradition": return <Flag className="h-4 w-4" />;
      case "language": return <Globe className="h-4 w-4" />;
      case "location": return <MapPin className="h-4 w-4" />;
      case "connection": return <Users className="h-4 w-4" />;
      default: return <Compass className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "ancestry": return "bg-green-100 text-green-800";
      case "tradition": return "bg-purple-100 text-purple-800";
      case "language": return "bg-blue-100 text-blue-800";
      case "location": return "bg-orange-100 text-orange-800";
      case "connection": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <h1 className="font-display text-3xl font-bold text-dark-brown">
                True Identity
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              {!isAuthenticated ? (
                <Link href="/auth">
                  <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
                    Begin Your Journey
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-emerald-600">
                    {user?.tier === 'free' ? 'Basic Discovery' : 
                     user?.tier === 'basic' ? 'Family Connections' :
                     user?.tier === 'premium' ? 'DNA Analysis' : 'Full Heritage'}
                  </Badge>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Discovery
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Search */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search tribes, regions, cultural practices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="West Africa">West Africa</SelectItem>
                  <SelectItem value="East Africa">East Africa</SelectItem>
                  <SelectItem value="Central Africa">Central Africa</SelectItem>
                  <SelectItem value="Southern Africa">Southern Africa</SelectItem>
                  <SelectItem value="North Africa">North Africa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Active Journey */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    Active Journey
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-emerald-700">{activeJourney.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{activeJourney.description}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">{activeJourney.completionPercentage}%</span>
                      </div>
                      <Progress value={activeJourney.completionPercentage} className="h-3" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-emerald-600">{activeJourney.discoveries}</div>
                        <div className="text-xs text-gray-600">Discoveries</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-emerald-600">{activeJourney.connections}</div>
                        <div className="text-xs text-gray-600">Connections</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Journey Selection */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    Your Journeys
                  </h3>
                  <div className="space-y-3">
                    {sampleJourneys.map(journey => (
                      <button
                        key={journey.id}
                        onClick={() => setActiveJourney(journey)}
                        className={`w-full text-left p-3 rounded-lg transition-colors border ${
                          activeJourney.id === journey.id 
                            ? "border-emerald-500 bg-emerald-50" 
                            : "border-gray-200 hover:border-emerald-200 hover:bg-emerald-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sm">{journey.tribe}</span>
                          {journey.featured && (
                            <Badge className="bg-yellow-100 text-yellow-800 text-xs">Featured</Badge>
                          )}
                        </div>
                        <div className="text-xs text-gray-600 mb-2">{journey.region}</div>
                        <Progress value={journey.completionPercentage} className="h-2" />
                      </button>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Start New Journey
                  </Button>
                </CardContent>
              </Card>

              {/* Access Levels */}
              {!canAccessDNA && (
                <Card className="border-emerald-600">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Unlock DNA Analysis</h4>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div>• Advanced ancestry tracking</div>
                      <div>• Genetic heritage mapping</div>
                      <div>• Scientific verification</div>
                      <div>• Regional specificity</div>
                    </div>
                    <Button className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                      Upgrade to Premium
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Recent Discoveries */}
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-dark-brown mb-6">
                Recent Discoveries
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {recentDiscoveries.map((discovery, index) => (
                  <motion.div
                    key={discovery.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(discovery.type)}`}>
                              {getTypeIcon(discovery.type)}
                            </div>
                            <div>
                              <h4 className="font-semibold">{discovery.title}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <span>{discovery.tribe}</span>
                                <span>•</span>
                                <span>{discovery.confidence}% confidence</span>
                              </div>
                            </div>
                          </div>
                          {discovery.verified && (
                            <Award className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                        <p className="text-gray-600 mb-4">{discovery.description}</p>
                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {discovery.evidence.map(evidence => (
                              <Badge key={evidence} variant="outline" className="text-xs">
                                {evidence}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex justify-between items-center text-sm text-gray-500">
                            <span>Discovered {discovery.dateDiscovered}</span>
                            <Badge className={getTypeColor(discovery.type)}>
                              {discovery.type}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Potential Connections */}
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-dark-brown mb-6">
                Potential Family Connections
              </h3>
              {!canAccessConnections ? (
                <Card className="border-dashed border-2 border-emerald-300">
                  <CardContent className="p-8 text-center">
                    <Users className="h-12 w-12 text-emerald-400 mx-auto mb-4" />
                    <h4 className="font-bold text-dark-brown mb-2">Unlock Family Connections</h4>
                    <p className="text-gray-600 mb-4">
                      Discover potential relatives and build your family tree with verified connections.
                    </p>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                      Upgrade to Basic
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {potentialConnections.map((connection, index) => (
                    <motion.div
                      key={connection.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="grid md:grid-cols-4 gap-4">
                            <div className="md:col-span-2">
                              <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                  <Users className="h-5 w-5 text-emerald-600" />
                                </div>
                                <div>
                                  <h4 className="font-semibold">{connection.name}</h4>
                                  <p className="text-sm text-gray-600">{connection.relationship}</p>
                                </div>
                                {connection.verified && (
                                  <Award className="h-5 w-5 text-green-500" />
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{connection.sharedAncestry}</p>
                              <div className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span>{connection.location}</span>
                              </div>
                            </div>
                            <div className="md:col-span-1">
                              <div className="text-center">
                                <div className="text-lg font-bold text-emerald-600">
                                  {connection.connectionStrength}%
                                </div>
                                <div className="text-xs text-gray-600">Match</div>
                                <Progress value={connection.connectionStrength} className="h-2 mt-2" />
                              </div>
                            </div>
                            <div className="md:col-span-1 flex flex-col gap-2">
                              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                Connect
                              </Button>
                              <Button size="sm" variant="outline">
                                <Share className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Cultural Map */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                  Your Cultural Heritage Map
                </h3>
                <div className="aspect-video bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center relative">
                  <Map className="h-16 w-16 text-emerald-600/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h4 className="font-semibold text-dark-brown mb-2">Interactive Heritage Map</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Explore your ancestral regions and cultural connections
                      </p>
                      {!canAccessAdvanced ? (
                        <Badge variant="outline">Available with Legacy+ subscription</Badge>
                      ) : (
                        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                          <Compass className="h-4 w-4 mr-2" />
                          Explore Map
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}