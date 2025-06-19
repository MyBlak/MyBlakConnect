import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  BookOpen,
  Globe,
  Users,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Play,
  Award,
  Languages,
} from "lucide-react";

const lessonSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  language: z.string().min(1, "Language is required"),
  level: z.string().min(1, "Level is required"),
  content: z.string().min(1, "Content is required"),
  audioUrl: z.string().optional(),
  videoUrl: z.string().optional(),
});

type LessonForm = z.infer<typeof lessonSchema>;

const languages = [
  { value: "swahili", label: "Swahili", region: "East Africa" },
  { value: "yoruba", label: "Yoruba", region: "West Africa" },
  { value: "amharic", label: "Amharic", region: "Ethiopia" },
  { value: "zulu", label: "Zulu", region: "Southern Africa" },
  { value: "igbo", label: "Igbo", region: "West Africa" },
  { value: "hausa", label: "Hausa", region: "West/Central Africa" },
  { value: "oromo", label: "Oromo", region: "Ethiopia" },
  { value: "arabic", label: "Arabic", region: "North Africa" },
  { value: "twi", label: "Twi", region: "Ghana" },
  { value: "wolof", label: "Wolof", region: "Senegal" },
];

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "native", label: "Native Speaker" },
];

function LanguageCms() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // Mock data - in real implementation, fetch from API
  const lessons = [
    {
      id: 1,
      title: "Basic Swahili Greetings",
      language: "swahili",
      level: "beginner",
      description: "Learn essential greetings in Swahili",
      enrollments: 245,
      completions: 198,
      rating: 4.8,
      isPublished: true,
    },
    {
      id: 2,
      title: "Yoruba Cultural Expressions",
      language: "yoruba",
      level: "intermediate",
      description: "Understanding cultural context in Yoruba language",
      enrollments: 167,
      completions: 134,
      rating: 4.9,
      isPublished: true,
    },
    {
      id: 3,
      title: "Ethiopian Coffee Ceremony in Amharic",
      language: "amharic",
      level: "advanced",
      description: "Traditional coffee ceremony vocabulary and phrases",
      enrollments: 89,
      completions: 67,
      rating: 4.7,
      isPublished: false,
    },
  ];

  const stats = {
    totalLessons: lessons.length,
    totalEnrollments: lessons.reduce((sum, lesson) => sum + lesson.enrollments, 0),
    averageRating: lessons.reduce((sum, lesson) => sum + lesson.rating, 0) / lessons.length,
    activeLanguages: new Set(lessons.map(lesson => lesson.language)).size,
  };

  // Create lesson mutation
  const createLessonMutation = useMutation({
    mutationFn: async (data: LessonForm) => {
      return apiRequest("POST", "/api/admin/language-lessons", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Lesson created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/language-lessons'] });
      setCreateDialogOpen(false);
      createForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create lesson",
        variant: "destructive",
      });
    },
  });

  // Update lesson mutation
  const updateLessonMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: LessonForm }) => {
      return apiRequest("PUT", `/api/admin/language-lessons/${id}`, data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Lesson updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/language-lessons'] });
      setEditDialogOpen(false);
      setSelectedLesson(null);
      updateForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update lesson",
        variant: "destructive",
      });
    },
  });

  // Forms
  const createForm = useForm<LessonForm>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      title: "",
      description: "",
      language: "",
      level: "",
      content: "",
      audioUrl: "",
      videoUrl: "",
    },
  });

  const updateForm = useForm<LessonForm>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      title: "",
      description: "",
      language: "",
      level: "",
      content: "",
      audioUrl: "",
      videoUrl: "",
    },
  });

  // Handle edit lesson
  const handleEditLesson = (lesson: any) => {
    setSelectedLesson(lesson);
    updateForm.reset({
      title: lesson.title,
      description: lesson.description,
      language: lesson.language,
      level: lesson.level,
      content: lesson.content || "",
      audioUrl: lesson.audioUrl || "",
      videoUrl: lesson.videoUrl || "",
    });
    setEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Language Hub CMS</h1>
          <p className="text-muted-foreground">
            Manage language lessons, courses, and learning content
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Lesson
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Language Lesson</DialogTitle>
              <DialogDescription>
                Create a new lesson for the Language Hub
              </DialogDescription>
            </DialogHeader>
            <Form {...createForm}>
              <form onSubmit={createForm.handleSubmit((data) => createLessonMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={createForm.control}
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
                <FormField
                  control={createForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="language"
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
                            {languages.map((lang) => (
                              <SelectItem key={lang.value} value={lang.value}>
                                <div>
                                  <div className="font-medium">{lang.label}</div>
                                  <div className="text-xs text-muted-foreground">{lang.region}</div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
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
                            {levels.map((level) => (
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
                  control={createForm.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lesson Content</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={6} placeholder="Enter lesson content, vocabulary, phrases, etc." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="audioUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Audio URL (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="https://..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="videoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Video URL (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="https://..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setCreateDialogOpen(false)}>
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

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLessons}</div>
            <p className="text-xs text-muted-foreground">
              Published lessons
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEnrollments}</div>
            <p className="text-xs text-muted-foreground">
              Active learners
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              Lesson quality score
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Languages</CardTitle>
            <Languages className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeLanguages}</div>
            <p className="text-xs text-muted-foreground">
              African languages
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="lessons" className="w-full">
        <TabsList>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="progress">Progress Tracking</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lesson Management</CardTitle>
              <CardDescription>
                Manage language lessons and educational content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lesson</TableHead>
                    <TableHead>Language</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Enrollments</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lessons.map((lesson) => (
                    <TableRow key={lesson.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{lesson.title}</div>
                          <div className="text-sm text-muted-foreground truncate max-w-xs">
                            {lesson.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {languages.find(l => l.value === lesson.language)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          lesson.level === 'beginner' ? 'secondary' :
                          lesson.level === 'intermediate' ? 'default' :
                          lesson.level === 'advanced' ? 'destructive' : 'outline'
                        }>
                          {lesson.level}
                        </Badge>
                      </TableCell>
                      <TableCell>{lesson.enrollments}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Award className="h-3 w-3 text-yellow-500" />
                          <span>{lesson.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={lesson.isPublished ? 'default' : 'secondary'}>
                          {lesson.isPublished ? 'Published' : 'Draft'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditLesson(lesson)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                          >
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

        <TabsContent value="languages" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {languages.map((language) => (
              <Card key={language.value}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-4 w-4" />
                    <span>{language.label}</span>
                  </CardTitle>
                  <CardDescription>{language.region}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Lessons:</span>
                      <span>{lessons.filter(l => l.language === language.value).length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Learners:</span>
                      <span>
                        {lessons
                          .filter(l => l.language === language.value)
                          .reduce((sum, l) => sum + l.enrollments, 0)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Learning Progress Tracking</CardTitle>
              <CardDescription>
                Monitor learner progress and completion rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">{lesson.title}</h4>
                      <Badge variant="outline">
                        {Math.round((lesson.completions / lesson.enrollments) * 100)}% completion
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${(lesson.completions / lesson.enrollments) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{lesson.completions} completed</span>
                      <span>{lesson.enrollments} enrolled</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Popular Languages</CardTitle>
                <CardDescription>Most enrolled languages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    lessons.reduce((acc: any, lesson) => {
                      const lang = languages.find(l => l.value === lesson.language)?.label || lesson.language;
                      acc[lang] = (acc[lang] || 0) + lesson.enrollments;
                      return acc;
                    }, {})
                  )
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .map(([language, enrollments]) => (
                      <div key={language} className="flex justify-between items-center">
                        <span className="font-medium">{language}</span>
                        <Badge variant="secondary">{enrollments} learners</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Difficulty Distribution</CardTitle>
                <CardDescription>Lessons by difficulty level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {levels.map((level) => {
                    const count = lessons.filter(l => l.level === level.value).length;
                    return (
                      <div key={level.value} className="flex justify-between items-center">
                        <span className="font-medium">{level.label}</span>
                        <Badge variant="outline">{count} lessons</Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Lesson Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Language Lesson</DialogTitle>
            <DialogDescription>
              Update lesson information and content
            </DialogDescription>
          </DialogHeader>
          <Form {...updateForm}>
            <form onSubmit={updateForm.handleSubmit((data) => 
              updateLessonMutation.mutate({ id: selectedLesson?.id, data })
            )} className="space-y-4">
              <FormField
                control={updateForm.control}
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
              <FormField
                control={updateForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={updateForm.control}
                  name="language"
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
                          {languages.map((lang) => (
                            <SelectItem key={lang.value} value={lang.value}>
                              <div>
                                <div className="font-medium">{lang.label}</div>
                                <div className="text-xs text-muted-foreground">{lang.region}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={updateForm.control}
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
                          {levels.map((level) => (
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
                control={updateForm.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lesson Content</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={6} placeholder="Enter lesson content, vocabulary, phrases, etc." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={updateForm.control}
                  name="audioUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Audio URL (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={updateForm.control}
                  name="videoUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video URL (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={updateLessonMutation.isPending}>
                  {updateLessonMutation.isPending ? "Updating..." : "Update Lesson"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LanguageCms;