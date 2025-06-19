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
  Users,
  BookOpen,
  Award,
  Plus,
  Edit,
  Trash2,
  Eye,
  Play,
  Volume2,
} from "lucide-react";

const languageSchema = z.object({
  name: z.string().min(1, "Language name is required"),
  nativeName: z.string().min(1, "Native name is required"),
  region: z.string().min(1, "Region is required"),
  family: z.string().min(1, "Language family is required"),
  speakers: z.string().min(1, "Number of speakers is required"),
  difficulty: z.string().min(1, "Difficulty level is required"),
  description: z.string().min(50, "Description must be at least 50 characters"),
  status: z.string().min(1, "Status is required"),
});

const lessonSchema = z.object({
  title: z.string().min(1, "Lesson title is required"),
  languageId: z.string().min(1, "Language is required"),
  level: z.string().min(1, "Level is required"),
  category: z.string().min(1, "Category is required"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  audioFile: z.string().optional(),
  exercises: z.string().optional(),
});

type LanguageForm = z.infer<typeof languageSchema>;
type LessonForm = z.infer<typeof lessonSchema>;

const difficultyLevels = [
  { value: "beginner", label: "Beginner", color: "default" },
  { value: "intermediate", label: "Intermediate", color: "secondary" },
  { value: "advanced", label: "Advanced", color: "destructive" },
];

const lessonCategories = [
  "Basic Vocabulary",
  "Grammar Basics",
  "Pronunciation",
  "Cultural Context",
  "Conversation",
  "Writing System",
  "Traditional Stories",
  "Proverbs & Sayings",
];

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
      family: "Niger-Congo",
      speakers: "20 million",
      difficulty: "intermediate",
      totalLessons: 45,
      activeLearners: 1250,
      completionRate: 78,
      status: "active",
      description: "One of the most widely spoken languages in Nigeria and West Africa.",
    },
    {
      id: 2,
      name: "Swahili",
      nativeName: "Kiswahili",
      region: "East Africa",
      family: "Niger-Congo",
      speakers: "100 million",
      difficulty: "beginner",
      totalLessons: 38,
      activeLearners: 2100,
      completionRate: 85,
      status: "active",
      description: "A Bantu language widely spoken across East Africa and beyond.",
    },
    {
      id: 3,
      name: "Amharic",
      nativeName: "አማርኛ",
      region: "Ethiopia",
      family: "Afroasiatic",
      speakers: "25 million",
      difficulty: "advanced",
      totalLessons: 28,
      activeLearners: 680,
      completionRate: 65,
      status: "active",
      description: "The official language of Ethiopia with its own unique script.",
    },
    {
      id: 4,
      name: "Zulu",
      nativeName: "isiZulu",
      region: "Southern Africa",
      family: "Niger-Congo",
      speakers: "12 million",
      difficulty: "intermediate",
      totalLessons: 22,
      activeLearners: 450,
      completionRate: 72,
      status: "development",
      description: "A Bantu language spoken primarily in South Africa.",
    },
  ];

  const lessons = [
    {
      id: 1,
      title: "Basic Greetings in Yoruba",
      languageName: "Yoruba",
      level: "beginner",
      category: "Basic Vocabulary",
      duration: "15 min",
      completions: 1580,
      rating: 4.8,
      hasAudio: true,
      status: "published",
    },
    {
      id: 2,
      title: "Swahili Family Terms",
      languageName: "Swahili",
      level: "beginner",
      category: "Basic Vocabulary",
      duration: "20 min",
      completions: 2340,
      rating: 4.9,
      hasAudio: true,
      status: "published",
    },
    {
      id: 3,
      title: "Amharic Script Introduction",
      languageName: "Amharic",
      level: "beginner",
      category: "Writing System",
      duration: "30 min",
      completions: 890,
      rating: 4.6,
      hasAudio: false,
      status: "review",
    },
    {
      id: 4,
      title: "Zulu Click Sounds",
      languageName: "Zulu",
      level: "intermediate",
      category: "Pronunciation",
      duration: "25 min",
      completions: 670,
      rating: 4.7,
      hasAudio: true,
      status: "draft",
    },
  ];

  const stats = {
    totalLanguages: languages.length,
    totalLessons: lessons.length,
    activeLearners: languages.reduce((sum, l) => sum + l.activeLearners, 0),
    avgCompletionRate: languages.reduce((sum, l) => sum + l.completionRate, 0) / languages.length,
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
      family: "",
      speakers: "",
      difficulty: "beginner",
      description: "",
      status: "development",
    },
  });

  const lessonForm = useForm<LessonForm>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      title: "",
      languageId: "",
      level: "beginner",
      category: "",
      content: "",
      audioFile: "",
      exercises: "",
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Language Hub CMS</h1>
          <p className="text-muted-foreground">
            Manage languages, lessons, and learning content
          </p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={createLessonDialogOpen} onOpenChange={setCreateLessonDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Lesson
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Lesson</DialogTitle>
                <DialogDescription>
                  Add a new lesson to the language hub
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
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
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
                                  {language.name} ({language.nativeName})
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
                              {difficultyLevels.map((level) => (
                                <SelectItem key={level.value} value={level.value}>
                                  {level.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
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
                            {lessonCategories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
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
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lesson Content</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={6} placeholder="Enter lesson content..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={lessonForm.control}
                    name="audioFile"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Audio File URL (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="https://example.com/audio.mp3" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={lessonForm.control}
                    name="exercises"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Exercises (JSON format, Optional)</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} placeholder="Enter exercises in JSON format..." />
                        </FormControl>
                        <FormMessage />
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
          <Dialog open={createLanguageDialogOpen} onOpenChange={setCreateLanguageDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Language
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Language</DialogTitle>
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
                          <FormLabel>Language Name (English)</FormLabel>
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
                          <FormControl>
                            <Input {...field} placeholder="e.g., West Africa" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={languageForm.control}
                      name="family"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Language Family</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Niger-Congo" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={languageForm.control}
                      name="speakers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Number of Speakers</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., 20 million" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={languageForm.control}
                      name="difficulty"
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
                              {difficultyLevels.map((level) => (
                                <SelectItem key={level.value} value={level.value}>
                                  {level.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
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
                          <Textarea {...field} rows={3} placeholder="Brief description of the language..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={languageForm.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="development">In Development</SelectItem>
                            <SelectItem value="planning">Planning</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setCreateLanguageDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createLanguageMutation.isPending}>
                      {createLanguageMutation.isPending ? "Creating..." : "Add Language"}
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
              Available for learning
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
            <CardTitle className="text-sm font-medium">Active Learners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeLearners.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Currently enrolled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(stats.avgCompletionRate)}%</div>
            <p className="text-xs text-muted-foreground">
              Average success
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
                Manage available languages and their status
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
                    <TableHead>Learners</TableHead>
                    <TableHead>Completion</TableHead>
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
                      <TableCell>{language.region}</TableCell>
                      <TableCell>{language.speakers}</TableCell>
                      <TableCell>
                        <Badge variant={
                          difficultyLevels.find(d => d.value === language.difficulty)?.color as any
                        }>
                          {difficultyLevels.find(d => d.value === language.difficulty)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>{language.totalLessons}</TableCell>
                      <TableCell>{language.activeLearners.toLocaleString()}</TableCell>
                      <TableCell>{language.completionRate}%</TableCell>
                      <TableCell>
                        <Badge variant={
                          language.status === 'active' ? 'default' :
                          language.status === 'development' ? 'secondary' : 'outline'
                        }>
                          {language.status}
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
                Manage language lessons and content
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
                        <div className="flex items-center space-x-2">
                          <div>
                            <div className="font-medium">{lesson.title}</div>
                            <div className="text-sm text-muted-foreground flex items-center">
                              {lesson.hasAudio && <Volume2 className="mr-1 h-3 w-3" />}
                              {lesson.duration}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{lesson.languageName}</TableCell>
                      <TableCell>
                        <Badge variant={
                          difficultyLevels.find(d => d.value === lesson.level)?.color as any
                        }>
                          {difficultyLevels.find(d => d.value === lesson.level)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{lesson.category}</Badge>
                      </TableCell>
                      <TableCell>{lesson.duration}</TableCell>
                      <TableCell>{lesson.completions.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Award className="mr-1 h-3 w-3 text-yellow-500" />
                          {lesson.rating}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          lesson.status === 'published' ? 'default' :
                          lesson.status === 'review' ? 'secondary' : 'outline'
                        }>
                          {lesson.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Play className="h-4 w-4" />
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
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Languages</CardTitle>
                <CardDescription>Based on learner engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {languages
                    .sort((a, b) => b.activeLearners - a.activeLearners)
                    .map((language) => (
                      <div key={language.id} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{language.name}</span>
                          <div className="text-sm text-muted-foreground">{language.nativeName}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{language.activeLearners} learners</Badge>
                          <div className="text-sm text-muted-foreground">{language.completionRate}% completion</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Lesson Categories</CardTitle>
                <CardDescription>Distribution by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    lessons.reduce((acc: any, lesson) => {
                      acc[lesson.category] = (acc[lesson.category] || 0) + 1;
                      return acc;
                    }, {})
                  ).map(([category, count]) => (
                    <div key={category} className="flex justify-between items-center">
                      <span className="font-medium">{category}</span>
                      <Badge variant="outline">{count} lessons</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress Analytics</CardTitle>
                <CardDescription>Detailed learning statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {languages.map((language) => (
                    <div key={language.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium">{language.name}</h4>
                        <Badge variant={
                          language.status === 'active' ? 'default' : 'secondary'
                        }>
                          {language.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Lessons</div>
                          <div className="font-medium">{language.totalLessons}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Learners</div>
                          <div className="font-medium">{language.activeLearners}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Completion</div>
                          <div className="font-medium">{language.completionRate}%</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Content Performance</CardTitle>
                <CardDescription>Lesson engagement metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lessons
                    .sort((a, b) => b.completions - a.completions)
                    .map((lesson) => (
                      <div key={lesson.id} className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{lesson.title}</span>
                          <div className="text-sm text-muted-foreground">{lesson.languageName}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{lesson.completions} completions</div>
                          <div className="text-sm text-muted-foreground">Rating: {lesson.rating}</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default LanguageCms;