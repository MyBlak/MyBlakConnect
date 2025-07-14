import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Languages,
  BookOpen,
  Users,
  Trophy,
  Plus,
  Play,
  Edit,
  Globe,
} from "lucide-react";

function LanguageCms() {
  const languages = [
    { id: "1", name: "Yoruba", region: "West Africa", speakers: "40M+", courses: 12, status: "active" },
    { id: "2", name: "Swahili", region: "East Africa", speakers: "100M+", courses: 18, status: "active" },
    { id: "3", name: "Amharic", region: "East Africa", speakers: "32M+", courses: 8, status: "active" },
    { id: "4", name: "Igbo", region: "West Africa", speakers: "27M+", courses: 10, status: "pending" },
    { id: "5", name: "Hausa", region: "West Africa", speakers: "70M+", courses: 15, status: "active" },
  ];

  const courses = [
    { id: "1", title: "Yoruba Basics", language: "Yoruba", level: "Beginner", students: 1250, rating: 4.8 },
    { id: "2", title: "Swahili Grammar", language: "Swahili", level: "Intermediate", students: 980, rating: 4.9 },
    { id: "3", title: "Amharic Conversations", language: "Amharic", level: "Advanced", students: 520, rating: 4.7 },
    { id: "4", title: "Hausa for Business", language: "Hausa", level: "Intermediate", students: 750, rating: 4.6 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Language Hub CMS</h1>
          <p className="text-muted-foreground">
            Manage African language courses and learning content
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Course
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Languages</CardTitle>
            <Languages className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{languages.length}</div>
            <p className="text-xs text-muted-foreground">
              African languages available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
            <p className="text-xs text-muted-foreground">
              Total learning courses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.reduce((sum, course) => sum + course.students, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Active language learners
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8</div>
            <p className="text-xs text-muted-foreground">
              Course satisfaction
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="languages" className="w-full">
        <TabsList>
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="languages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Language Management</CardTitle>
              <CardDescription>Manage available African languages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "Yoruba", speakers: "50M", courses: 12, flag: "🇳🇬" },
                  { name: "Swahili", speakers: "200M", courses: 18, flag: "🇹🇿" },
                  { name: "Amharic", speakers: "57M", courses: 8, flag: "🇪🇹" },
                  { name: "Igbo", speakers: "27M", courses: 10, flag: "🇳🇬" },
                  { name: "Hausa", speakers: "70M", courses: 14, flag: "🇳🇬" },
                  { name: "Zulu", speakers: "12M", courses: 9, flag: "🇿🇦" },
                ].map((lang) => (
                  <div key={lang.name} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{lang.flag}</span>
                        <h3 className="font-semibold">{lang.name}</h3>
                      </div>
                      <Badge variant="outline">{lang.courses} courses</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{lang.speakers} speakers</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Management</CardTitle>
              <CardDescription>Create and manage language courses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Course management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lessons" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lesson Management</CardTitle>
              <CardDescription>Manage individual lessons and content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Lesson management interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>Track learner progress and completion rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Progress tracking interface coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default LanguageCms;

export default LanguageCms;