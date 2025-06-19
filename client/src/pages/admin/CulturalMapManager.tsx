import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Map,
  Globe,
  Users,
  Plus,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Heart,
  Star,
} from "lucide-react";

const culturalRegionSchema = z.object({
  name: z.string().min(1, "Region name is required"),
  description: z.string().min(1, "Description is required"),
  coordinates: z.string().min(1, "Coordinates are required"),
  population: z.string().optional(),
  languages: z.string().optional(),
  traditions: z.string().optional(),
});

type CulturalRegionForm = z.infer<typeof culturalRegionSchema>;

// Mock data for cultural regions
const mockRegions = [
  {
    id: "1",
    name: "West Africa",
    description: "Home to diverse cultures including Yoruba, Igbo, and Hausa peoples",
    coordinates: "8.0°N, 2.0°W",
    population: "400 million",
    languages: "Yoruba, Igbo, Hausa, French, English",
    traditions: "Kente weaving, talking drums, oral storytelling",
    countries: ["Nigeria", "Ghana", "Senegal", "Mali", "Burkina Faso"],
    status: "active",
  },
  {
    id: "2",
    name: "East Africa",
    description: "Known for the Great Rift Valley and Maasai culture",
    coordinates: "0.0°N, 35.0°E",
    population: "450 million",
    languages: "Swahili, Amharic, Oromo, English",
    traditions: "Maasai beadwork, coffee ceremonies, traditional dances",
    countries: ["Kenya", "Tanzania", "Ethiopia", "Uganda", "Rwanda"],
    status: "active",
  },
  {
    id: "3",
    name: "Southern Africa",
    description: "Rich in mineral resources and diverse ethnic groups",
    coordinates: "25.0°S, 25.0°E",
    population: "200 million",
    languages: "Zulu, Xhosa, Afrikaans, English, Shona",
    traditions: "Ubuntu philosophy, traditional healing, praise singing",
    countries: ["South Africa", "Zimbabwe", "Botswana", "Zambia", "Namibia"],
    status: "active",
  },
];

function CulturalMapManager() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRegion, setEditingRegion] = useState<any>(null);

  const stats = {
    totalRegions: mockRegions.length,
    activeRegions: mockRegions.filter(r => r.status === 'active').length,
    totalCountries: mockRegions.reduce((acc, region) => acc + region.countries.length, 0),
    totalPopulation: "1.05 billion",
  };

  const form = useForm<CulturalRegionForm>({
    resolver: zodResolver(culturalRegionSchema),
    defaultValues: {
      name: "",
      description: "",
      coordinates: "",
      population: "",
      languages: "",
      traditions: "",
    },
  });

  const onSubmit = (data: CulturalRegionForm) => {
    console.log("Cultural region data:", data);
    setIsDialogOpen(false);
    form.reset();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cultural Map Management</h1>
          <p className="text-muted-foreground">
            Manage African cultural regions, ethnicities, and heritage information
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Cultural Region
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Cultural Region</DialogTitle>
              <DialogDescription>
                Add a new cultural region to the interactive map
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Region Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., West Africa" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Brief description of the cultural region" rows={3} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="coordinates"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Coordinates</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="e.g., 8.0°N, 2.0°W" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="population"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Population</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="e.g., 400 million" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="languages"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Languages</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., Yoruba, Igbo, Hausa, French, English" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="traditions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Traditions</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Traditional practices and cultural elements" rows={2} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Region</Button>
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
            <CardTitle className="text-sm font-medium">Cultural Regions</CardTitle>
            <Map className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRegions}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeRegions} active regions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Countries</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCountries}</div>
            <p className="text-xs text-muted-foreground">
              Across all regions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Population</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPopulation}</div>
            <p className="text-xs text-muted-foreground">
              Estimated population
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cultural Heritage</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">500+</div>
            <p className="text-xs text-muted-foreground">
              Documented traditions
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="regions" className="w-full">
        <TabsList>
          <TabsTrigger value="regions">Cultural Regions</TabsTrigger>
          <TabsTrigger value="ethnicities">Ethnicities</TabsTrigger>
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="traditions">Traditions</TabsTrigger>
        </TabsList>

        <TabsContent value="regions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cultural Regions</CardTitle>
              <CardDescription>
                Manage African cultural regions and their information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Region</TableHead>
                    <TableHead>Coordinates</TableHead>
                    <TableHead>Population</TableHead>
                    <TableHead>Countries</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockRegions.map((region) => (
                    <TableRow key={region.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{region.name}</div>
                          <div className="text-sm text-muted-foreground">{region.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="mr-1 h-3 w-3" />
                          {region.coordinates}
                        </div>
                      </TableCell>
                      <TableCell>{region.population}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {region.countries.slice(0, 3).map((country) => (
                            <Badge key={country} variant="outline" className="text-xs">
                              {country}
                            </Badge>
                          ))}
                          {region.countries.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{region.countries.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={region.status === 'active' ? "default" : "secondary"}>
                          {region.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ethnicities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ethnic Groups</CardTitle>
              <CardDescription>Manage African ethnic groups and tribes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Ethnic groups management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="languages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>African Languages</CardTitle>
              <CardDescription>Manage African languages and dialects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Languages management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="traditions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cultural Traditions</CardTitle>
              <CardDescription>Manage traditional practices and heritage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Traditions management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default CulturalMapManager;