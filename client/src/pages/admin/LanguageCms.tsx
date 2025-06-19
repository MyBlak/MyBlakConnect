import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Languages,
  BookOpen,
  Users,
  TrendingUp,
  Eye,
  Plus,
  Edit,
  Trash2,
  Star,
  Play,
} from "lucide-react";

const languageSchema = z.object({
  name: z.string().min(1, "Language name is required"),
  nativeName: z.string().min(1, "Native name is required"),
  region: z.string().min(1, "Region is required"),
  speakerCount: z.string().min(1, "Speaker count is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  difficultyLevel: z.string().min(1, "Difficulty level is required"),
  writingSystem: z.string().min(1, "Writing system is required"),
  isActive: z.boolean().default(true),
});

const lessonSchema = z.object({
  title: z.string().min(1, "Lesson title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  languageId: z.string().min(1, "Language selection is required"),
  level: z.string().min(1, "Level is required"),
  category: z.string().min(1, "Category is required"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  culturalContext: z.string().min(20, "Cultural context is required"),
  isPublished: z.boolean().default(false),
});

type LanguageForm = z.infer<typeof languageSchema>;
type LessonForm = z.infer<typeof lessonSchema>;

function LanguageCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedLanguage, setSelectedLanguage] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [createLanguageDialogOpen, setCreateLanguageDialogOpen] = useState(false);
  const [createLessonDialogOpen, setCreateLessonDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const languages = [
    {
      id: 1,
      name: "Yoruba",
      nativeName: "Èdè Yorùbá",
      region: "West Africa",
      speakerCount: "40 million",
      difficultyLevel: "Intermediate",
      writingSystem: "Latin script",
      isActive: true,
      totalLessons: 24,
      enrolledUsers: 1250,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Swahili",
      nativeName: "Kiswahili",
      region: "East Africa",
      speakerCount: "100 million",
      difficultyLevel: "Beginner",
      writingSystem: "Latin script",
      isActive: true,
      totalLessons: 32,
      enrolledUsers: 2100,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Amharic",
      nativeName: "አማርኛ",
      region: "Horn of Africa",
      speakerCount: "25 million",
      difficultyLevel: "Advanced",
      writingSystem: "Ge'ez script",
      isActive: true,
      totalLessons: 18,
      enrolledUsers: 580,
      rating: 4.6,
    },
    {
      id: 4,
      name: "Igbo",
      nativeName: "Asụsụ Igbo",
      region: "West Africa",
      speakerCount: "24 million",
      difficultyLevel: "Intermediate",
      writingSystem: "Latin script",
      isActive: false,
      totalLessons: 12,
      enrolledUsers: 340,
      rating: 4.5,
    },
  ];

  const lessons = [
    {
      id: 1,
      title: "Yoruba Greetings and Introductions",
      language: "Yoruba",
      level: "Beginner",
      category: "Conversation",
      views: 1245,
      completions: 890,
      rating: 4.8,
      isPublished: true,
      duration: "15 min",
    },
    {
      id: 2,
      title: "Swahili Numbers and Counting",
      language: "Swahili",
      level: "Beginner",
      category: "Vocabulary",
      views: 2150,
      completions: 1680,
      rating: 4.9,
      isPublished: true,
      duration: "12 min",
    },
    {
      id: 3,
      title: "Amharic Writing System Basics",
      language: "Amharic",
      level: "Beginner",
      category: "Writing",
      views: 680,
      completions: 420,
      rating: 4.7,
      isPublished: true,
      duration: "25 min",
    },
    {
      id: 4,
      title: "Yoruba Traditional Proverbs",
      language: "Yoruba",
      level: "Advanced",
      category: "Culture",
      views: 456,
      completions: 234,
      rating: 4.6,
      isPublished: false,
      duration: "20 min",
    },
  ];

  const stats = {
    totalLanguages: languages.length,
    activeLanguages: languages.filter(l => l.isActive).length,
    totalLessons: lessons.length,
    totalEnrollments: languages.reduce((sum, l) => sum + l.enrolledUsers, 0),
  };

  // Create language mutation
  const createLanguageMutation = useMutation({
    mutationFn: async (data: LanguageForm) => {
      return apiRequest("POST", "/api/admin/languages", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Language created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/languages'] });
      setCreateLanguageDialogOpen(false);
      languageForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create language",
        variant: "destructive",
      });
    },
  });

  // Create lesson mutation
  const createLessonMutation = useMutation({
    mutationFn: async (data: LessonForm) => {
      return apiRequest("POST", "/api/admin/lessons", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Lesson created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/lessons'] });
      setCreateLessonDialogOpen(false);
      lessonForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create lesson",
        variant: "destructive",
      });
    },
  });

  // Forms
  const languageForm = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      name: "",
      nativeName: "",
      region: "",
      speakerCount: "",
      description: "",
      difficultyLevel: "",
      writingSystem: "",
      isActive: true,
    },
  });

  const lessonForm = useForm<LessonForm>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      title: "",
      description: "",
      languageId: "",
      level: "",
      category: "",
      content: "",
      culturalContext: "",
      isPublished: false,
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Language Hub CMS</h1>
          <p className="text-muted-foreground">
            Manage African languages and learning content
          </p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={createLanguageDialogOpen} onOpenChange={setCreateLanguageDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Languages className="mr-2 h-4 w-4" />
                Add Language
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Language</DialogTitle>
                <DialogDescription>
                  Add a new African language to the learning platform
                </DialogDescription>
              </DialogHeader>
              <Form {...languageForm}>
                <form onSubmit={languageForm.handleSubmit((data) => createLanguageMutation.mutate(data))} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={languageForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Language Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Yoruba" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={languageForm.control}
                      name="nativeName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Native Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Èdè Yorùbá" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={languageForm.control}
                      name="region"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Region</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select region" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="west-africa">West Africa</SelectItem>
                              <SelectItem value="east-africa">East Africa</SelectItem>
                              <SelectItem value="central-africa">Central Africa</SelectItem>
                              <SelectItem value="southern-africa">Southern Africa</SelectItem>
                              <SelectItem value="north-africa">North Africa</SelectItem>
                              <SelectItem value="horn-of-africa">Horn of Africa</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={languageForm.control}
                      name="speakerCount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Speaker Count</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., 40 million" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={languageForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Brief description of the language and its cultural significance..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={languageForm.control}
                      name="difficultyLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Difficulty Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select difficulty" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={languageForm.control}
                      name="writingSystem"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Writing System</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Latin script, Arabic script" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={languageForm.control}
                    name="isActive"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="rounded border border-input"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Active Language</FormLabel>
                          <p className="text-xs text-muted-foreground">
                            Make language available for learning
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateLanguageDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createLanguageMutation.isPending}>
                      {createLanguageMutation.isPending ? "Creating..." : "Create Language"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          <Dialog open={createLessonDialogOpen} onOpenChange={setCreateLessonDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Lesson
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Lesson</DialogTitle>
                <DialogDescription>
                  Add a new lesson to the language learning platform
                </DialogDescription>
              </DialogHeader>
              <Form {...lessonForm}>
                <form onSubmit={lessonForm.handleSubmit((data) => createLessonMutation.mutate(data))} className="space-y-4">
                  <FormField
                    control={lessonForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lesson Title</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter lesson title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={lessonForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Brief description of what students will learn..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <FormField
                      control={lessonForm.control}
                      name="languageId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Language</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select language" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {languages.map((language) => (
                                <SelectItem key={language.id} value={language.id.toString()}>
                                  {language.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={lessonForm.control}
                      name="level"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={lessonForm.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="vocabulary">Vocabulary</SelectItem>
                              <SelectItem value="grammar">Grammar</SelectItem>
                              <SelectItem value="conversation">Conversation</SelectItem>
                              <SelectItem value="writing">Writing</SelectItem>
                              <SelectItem value="culture">Culture</SelectItem>
                              <SelectItem value="pronunciation">Pronunciation</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={lessonForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lesson Content</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={6} placeholder="Enter the detailed lesson content..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={lessonForm.control}
                    name="culturalContext"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cultural Context</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} placeholder="Provide cultural context and background for this lesson..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={lessonForm.control}
                    name="isPublished"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="rounded border border-input"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Publish Lesson</FormLabel>
                          <p className="text-xs text-muted-foreground">
                            Make lesson available to students
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateLessonDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createLessonMutation.isPending}>
                      {createLessonMutation.isPending ? "Creating..." : "Create Lesson"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Languages</CardTitle>
            <Languages className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLanguages}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeLanguages} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLessons}</div>
            <p className="text-xs text-muted-foreground">
              Learning content
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEnrollments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Active learners
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7</div>
            <p className="text-xs text-muted-foreground">
              Course quality
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="languages" className="w-full">
        <TabsList>
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="languages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Language Management</CardTitle>
              <CardDescription>
                Manage African languages and their learning modules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Language</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Speakers</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead>Lessons</TableHead>
                    <TableHead>Enrollments</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {languages.map((language) => (
                    <TableRow key={language.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{language.name}</div>
                          <div className="text-sm text-muted-foreground">{language.nativeName}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{language.region}</Badge>
                      </TableCell>
                      <TableCell>{language.speakerCount}</TableCell>
                      <TableCell>
                        <Badge variant={
                          language.difficultyLevel === 'Beginner' ? 'default' :
                          language.difficultyLevel === 'Intermediate' ? 'secondary' : 'destructive'
                        }>
                          {language.difficultyLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>{language.totalLessons}</TableCell>
                      <TableCell>{language.enrolledUsers.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {language.rating}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={language.isActive ? "default" : "secondary"}>
                          {language.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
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

        <TabsContent value="lessons" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lesson Management</CardTitle>
              <CardDescription>
                Manage language lessons and learning content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lesson</TableHead>
                    <TableHead>Language</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Completions</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lessons.map((lesson) => (
                    <TableRow key={lesson.id}>
                      <TableCell>
                        <div className="font-medium">{lesson.title}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{lesson.language}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          lesson.level === 'Beginner' ? 'default' :
                          lesson.level === 'Intermediate' ? 'secondary' : 'destructive'
                        }>
                          {lesson.level}
                        </Badge>
                      </TableCell>
                      <TableCell>{lesson.category}</TableCell>
                      <TableCell>{lesson.duration}</TableCell>
                      <TableCell>{lesson.views.toLocaleString()}</TableCell>
                      <TableCell>{lesson.completions.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {lesson.rating}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={lesson.isPublished ? "default" : "secondary"}>
                          {lesson.isPublished ? "Published" : "Draft"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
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

        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>
                Track student progress and completion rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Progress tracking dashboard coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Language Learning Analytics</CardTitle>
              <CardDescription>
                Performance metrics and learning insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Analytics dashboard coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default LanguageCms;