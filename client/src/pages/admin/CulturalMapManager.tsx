import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Globe, 
  Plus, 
  Edit3, 
  Trash2, 
  MapPin, 
  Users, 
  BookOpen,
  Languages,
  Home,
  Save,
  X
} from "lucide-react";

interface CulturalRegion {
  id: string;
  name: string;
  slug: string;
  description: string;
  countries: string[];
  position: { x: number; y: number };
  color: string;
  majorTribes: string[];
  languages: string[];
  livelihoods: string[];
  culturalPractices: string[];
  population: string;
  climate: string;
  famousFor: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function CulturalMapManager() {
  const [selectedRegion, setSelectedRegion] = useState<CulturalRegion | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<CulturalRegion>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: regions, isLoading } = useQuery({
    queryKey: ["/api/cultural-regions"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: Partial<CulturalRegion>) => 
      apiRequest("POST", "/api/cultural-regions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cultural-regions"] });
      toast({
        title: "Success",
        description: "Cultural region created successfully",
      });
      setIsDialogOpen(false);
      setFormData({});
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create cultural region",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CulturalRegion> }) =>
      apiRequest("PUT", `/api/cultural-regions/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cultural-regions"] });
      toast({
        title: "Success",
        description: "Cultural region updated successfully",
      });
      setIsDialogOpen(false);
      setFormData({});
      setSelectedRegion(null);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update cultural region",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => apiRequest("DELETE", `/api/cultural-regions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cultural-regions"] });
      toast({
        title: "Success",
        description: "Cultural region deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete cultural region",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRegion) {
      updateMutation.mutate({ id: selectedRegion.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (region: CulturalRegion) => {
    setSelectedRegion(region);
    setFormData(region);
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedRegion(null);
    setFormData({
      name: "",
      slug: "",
      description: "",
      countries: [],
      position: { x: 50, y: 50 },
      color: "bg-blue-500",
      majorTribes: [],
      languages: [],
      livelihoods: [],
      culturalPractices: [],
      population: "",
      climate: "",
      famousFor: [],
      isActive: true
    });
    setIsDialogOpen(true);
  };

  const handleArrayFieldChange = (field: string, value: string) => {
    const array = value.split(',').map(item => item.trim()).filter(Boolean);
    setFormData(prev => ({ ...prev, [field]: array }));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Globe className="h-8 w-8 text-blue-600" />
            Cultural Map Manager
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage African cultural regions, tribes, and heritage information
          </p>
        </div>
        <Button onClick={handleCreate} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Region
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Regions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{regions?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Regions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {regions?.filter((r: any) => r.isActive).length || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Countries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {regions?.reduce((acc: number, r: any) => acc + (r.countries?.length || 0), 0) || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cultural Groups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {regions?.reduce((acc: number, r: any) => acc + (r.majorTribes?.length || 0), 0) || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          regions?.map((region: CulturalRegion) => (
            <motion.div
              key={region.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 ${region.color} rounded-full`}></div>
                      <CardTitle className="text-lg">{region.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(region)}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteMutation.mutate(region.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {region.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span>{region.countries?.length || 0} countries</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span>{region.majorTribes?.length || 0} tribes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Languages className="h-3 w-3 text-muted-foreground" />
                      <span>{region.languages?.length || 0} languages</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Home className="h-3 w-3 text-muted-foreground" />
                      <span>{region.livelihoods?.length || 0} livelihoods</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">Countries:</div>
                    <div className="flex flex-wrap gap-1">
                      {region.countries?.slice(0, 3).map((country) => (
                        <Badge key={country} variant="outline" className="text-xs">
                          {country}
                        </Badge>
                      ))}
                      {region.countries?.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{region.countries.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="text-xs text-muted-foreground">
                      Population: {region.population}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedRegion ? "Edit Cultural Region" : "Create Cultural Region"}
            </DialogTitle>
            <DialogDescription>
              {selectedRegion ? "Update" : "Add"} information about African cultural regions, tribes, and heritage.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="people">People & Culture</TabsTrigger>
                <TabsTrigger value="livelihood">Livelihood</TabsTrigger>
                <TabsTrigger value="heritage">Heritage</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Region Name</Label>
                    <Input
                      id="name"
                      value={formData.name || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., West Africa"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <Input
                      id="slug"
                      value={formData.slug || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="e.g., west-africa"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the cultural region..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="population">Population</Label>
                    <Input
                      id="population"
                      value={formData.population || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, population: e.target.value }))}
                      placeholder="e.g., 400+ million"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="climate">Climate</Label>
                    <Input
                      id="climate"
                      value={formData.climate || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, climate: e.target.value }))}
                      placeholder="e.g., Tropical savanna"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Color Class</Label>
                    <Input
                      id="color"
                      value={formData.color || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                      placeholder="e.g., bg-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="countries">Countries (comma-separated)</Label>
                  <Textarea
                    id="countries"
                    value={formData.countries?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("countries", e.target.value)}
                    placeholder="Nigeria, Ghana, Senegal..."
                    rows={2}
                  />
                </div>
              </TabsContent>

              <TabsContent value="people" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="majorTribes">Major Tribes & Ethnicities (comma-separated)</Label>
                  <Textarea
                    id="majorTribes"
                    value={formData.majorTribes?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("majorTribes", e.target.value)}
                    placeholder="Yoruba, Igbo, Hausa..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="languages">Languages (comma-separated)</Label>
                  <Textarea
                    id="languages"
                    value={formData.languages?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("languages", e.target.value)}
                    placeholder="Yoruba, Igbo, Hausa, English..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="culturalPractices">Cultural Practices (comma-separated)</Label>
                  <Textarea
                    id="culturalPractices"
                    value={formData.culturalPractices?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("culturalPractices", e.target.value)}
                    placeholder="Kente Weaving, Griots Storytelling..."
                    rows={3}
                  />
                </div>
              </TabsContent>

              <TabsContent value="livelihood" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="livelihoods">Traditional Livelihoods (comma-separated)</Label>
                  <Textarea
                    id="livelihoods"
                    value={formData.livelihoods?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("livelihoods", e.target.value)}
                    placeholder="Agriculture, Trading, Fishing..."
                    rows={3}
                  />
                </div>
              </TabsContent>

              <TabsContent value="heritage" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="famousFor">Famous For (comma-separated)</Label>
                  <Textarea
                    id="famousFor"
                    value={formData.famousFor?.join(", ") || ""}
                    onChange={(e) => handleArrayFieldChange("famousFor", e.target.value)}
                    placeholder="Ancient Mali Empire, Nollywood..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="positionX">Map Position X (%)</Label>
                    <Input
                      id="positionX"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.position?.x || 50}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        position: { ...prev.position, x: parseInt(e.target.value) } as { x: number; y: number }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="positionY">Map Position Y (%)</Label>
                    <Input
                      id="positionY"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.position?.y || 50}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        position: { ...prev.position, y: parseInt(e.target.value) } as { x: number; y: number }
                      }))}
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                <Save className="h-4 w-4 mr-2" />
                {selectedRegion ? "Update" : "Create"} Region
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}