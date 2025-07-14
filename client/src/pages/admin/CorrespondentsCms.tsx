import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  FileText,
  MapPin,
  DollarSign,
  Plus,
  Eye,
  Edit,
  CheckCircle,
} from "lucide-react";

function CorrespondentsCms() {
  const correspondents = [
    { id: "1", name: "Amara Okafor", location: "Lagos, Nigeria", status: "active", stories: 24, rating: 4.9 },
    { id: "2", name: "Kwame Asante", location: "Accra, Ghana", status: "active", stories: 18, rating: 4.8 },
    { id: "3", name: "Fatima Hassan", location: "Cairo, Egypt", status: "pending", stories: 12, rating: 4.7 },
    { id: "4", name: "Jabari Mwangi", location: "Nairobi, Kenya", status: "active", stories: 31, rating: 4.9 },
  ];

  const recentStories = [
    { id: "1", title: "Traditional Markets of West Africa", correspondent: "Amara Okafor", status: "published", views: 2850 },
    { id: "2", title: "Ancient Libraries of Timbuktu", correspondent: "Kwame Asante", status: "review", views: 0 },
    { id: "3", title: "Ethiopian Coffee Ceremonies", correspondent: "Fatima Hassan", status: "draft", views: 0 },
    { id: "4", title: "Maasai Cultural Traditions", correspondent: "Jabari Mwangi", status: "published", views: 4120 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Correspondents CMS</h1>
          <p className="text-muted-foreground">
            Manage community correspondents and submitted content
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Invite Correspondent
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Correspondents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{correspondents.filter(c => c.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">
              Verified contributors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stories Submitted</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentStories.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regions Covered</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(correspondents.map(c => c.location.split(', ')[1])).size}</div>
            <p className="text-xs text-muted-foreground">
              African countries
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Earnings Paid</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${recentStories.reduce((sum, story) => sum + story.views, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="correspondents" className="w-full">
        <TabsList>
          <TabsTrigger value="correspondents">Correspondents</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="regions">Regions</TabsTrigger>
          <TabsTrigger value="earnings">Earnings</TabsTrigger>
        </TabsList>

        <TabsContent value="correspondents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Correspondent Management</CardTitle>
              <CardDescription>Manage community correspondents and contributors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Amara Kofi", region: "Ghana", stories: 45, rating: 4.8, status: "active" },
                  { name: "Fatima Hassan", region: "Nigeria", stories: 38, rating: 4.9, status: "active" },
                  { name: "David Mwangi", region: "Kenya", stories: 52, rating: 4.7, status: "active" },
                  { name: "Sarah Banda", region: "Zambia", stories: 29, rating: 4.6, status: "pending" },
                ].map((correspondent, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{correspondent.name}</h3>
                        <p className="text-sm text-muted-foreground">{correspondent.region}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="font-semibold">{correspondent.stories}</div>
                        <div className="text-xs text-muted-foreground">Stories</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{correspondent.rating}</div>
                        <div className="text-xs text-muted-foreground">Rating</div>
                      </div>
                      <Badge variant={correspondent.status === "active" ? "default" : "secondary"}>
                        {correspondent.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="submissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Submissions</CardTitle>
              <CardDescription>Review and manage submitted stories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Content submission management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional Coverage</CardTitle>
              <CardDescription>Manage correspondent coverage by region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Regional coverage management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="earnings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Earnings & Payments</CardTitle>
              <CardDescription>Manage correspondent payments and earnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Payment management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default CorrespondentsCms;
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="earnings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Earnings Management</CardTitle>
              <CardDescription>Manage correspondent payments and earnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Earnings management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default CorrespondentsCms;