import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Users,
  FileText,
  Award,
  Plus,
  Eye,
  Edit,
  Search,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";

function ResearchCms() {
  const researchPapers = [
    { id: "1", title: "Ancient African Civilizations", author: "Dr. Amina Kone", category: "History", status: "published", citations: 145 },
    { id: "2", title: "Yoruba Philosophy and Ethics", author: "Prof. Olumide Adeyemi", category: "Philosophy", status: "review", citations: 98 },
    { id: "3", title: "Traditional African Medicine", author: "Dr. Fatima Al-Rashid", category: "Medicine", status: "published", citations: 203 },
    { id: "4", title: "Pre-Colonial Trade Networks", author: "Dr. Kwame Asante", category: "Economics", status: "draft", citations: 67 },
  ];

  const researchers = [
    { id: "1", name: "Dr. Amina Kone", institution: "University of Dakar", papers: 24, specialization: "Ancient History" },
    { id: "2", name: "Prof. Olumide Adeyemi", institution: "University of Ibadan", papers: 18, specialization: "Philosophy" },
    { id: "3", name: "Dr. Fatima Al-Rashid", institution: "Cairo University", papers: 31, specialization: "Traditional Medicine" },
    { id: "4", name: "Dr. Kwame Asante", institution: "University of Ghana", papers: 15, specialization: "Economics" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Research Center CMS</h1>
          <p className="text-muted-foreground">
            Manage research papers, academic content, and knowledge base
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Research
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published Papers</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{researchPapers.filter(p => p.status === 'published').length}</div>
            <p className="text-xs text-muted-foreground">
              Academic research papers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Researchers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{researchers.length}</div>
            <p className="text-xs text-muted-foreground">
              Contributing scholars
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Citations</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{researchPapers.reduce((sum, paper) => sum + paper.citations, 0)}</div>
            <p className="text-xs text-muted-foreground">
              Academic citations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Knowledge Areas</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(researchPapers.map(p => p.category)).size}</div>
            <p className="text-xs text-muted-foreground">
              Research categories
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="papers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="papers">Research Papers</TabsTrigger>
          <TabsTrigger value="researchers">Researchers</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="reviews">Peer Review</TabsTrigger>
        </TabsList>

        <TabsContent value="papers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Papers</CardTitle>
              <CardDescription>Manage academic research papers and publications</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {researchPapers.map((paper) => (
                  <div key={paper.id} className="p-4 flex items-center justify-between hover:bg-muted/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{paper.title}</h3>
                        <p className="text-sm text-muted-foreground">by {paper.author}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right text-sm">
                        <div>{paper.citations} citations</div>
                        <Badge variant="outline">{paper.category}</Badge>
                      </div>
                      <Badge variant={paper.status === 'published' ? 'default' : paper.status === 'review' ? 'secondary' : 'outline'}>
                        {paper.status === 'published' ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : (
                          <Clock className="h-3 w-3 mr-1" />
                        )}
                        {paper.status}
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="researchers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Academic Researchers</CardTitle>
              <CardDescription>Manage researcher profiles and contributions</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {researchers.map((researcher) => (
                  <div key={researcher.id} className="p-4 flex items-center justify-between hover:bg-muted/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{researcher.name}</h3>
                        <p className="text-sm text-muted-foreground">{researcher.institution}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right text-sm">
                        <div>{researcher.papers} papers</div>
                        <div className="text-xs text-muted-foreground">{researcher.specialization}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Categories</CardTitle>
              <CardDescription>Manage knowledge areas and research fields</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Research category management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Peer Review System</CardTitle>
              <CardDescription>Manage academic peer review process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Peer review management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ResearchCms;