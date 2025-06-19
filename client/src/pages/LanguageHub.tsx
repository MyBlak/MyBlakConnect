import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Star, 
  Trophy, 
  Target,
  Users,
  BookOpen,
  Headphones,
  Award,
  Clock,
  Zap
} from "lucide-react";
import myBlakLogo from "@assets/Blak logo _1750303556251.png";

export default function LanguageHub() {
  const [selectedLanguage, setSelectedLanguage] = useState("yoruba");

  const languages = [
    {
      id: "yoruba",
      name: "Yoruba",
      flag: "🇳🇬",
      speakers: "45M+",
      difficulty: "Beginner",
      progress: 35,
      lessons: 120,
      description: "Learn the melodic tones of Yoruba, spoken by millions across West Africa",
      color: "bg-green-500",
    },
    {
      id: "swahili",
      name: "Swahili",
      flag: "🇹🇿",
      speakers: "100M+",
      difficulty: "Beginner",
      progress: 0,
      lessons: 150,
      description: "Master the lingua franca of East Africa",
      color: "bg-blue-500",
    },
    {
      id: "amharic",
      name: "Amharic",
      flag: "🇪🇹",
      speakers: "57M+",
      difficulty: "Intermediate",
      progress: 0,
      lessons: 90,
      description: "Discover the ancient script and sounds of Ethiopia",
      color: "bg-red-500",
    },
    {
      id: "hausa",
      name: "Hausa",
      flag: "🇳🇬",
      speakers: "70M+",
      difficulty: "Beginner",
      progress: 15,
      lessons: 110,
      description: "Explore the language of trade across the Sahel",
      color: "bg-orange-500",
    },
    {
      id: "igbo",
      name: "Igbo",
      flag: "🇳🇬",
      speakers: "27M+",
      difficulty: "Intermediate",
      progress: 0,
      lessons: 85,
      description: "Learn the tonal language of southeastern Nigeria",
      color: "bg-purple-500",
    },
    {
      id: "akan",
      name: "Akan (Twi)",
      flag: "🇬🇭",
      speakers: "20M+",
      difficulty: "Beginner",
      progress: 0,
      lessons: 95,
      description: "Master the language of Ghana's gold coast",
      color: "bg-yellow-500",
    },
  ];

  const achievements = [
    { id: 1, title: "First Lesson", icon: "🌟", unlocked: true },
    { id: 2, title: "7-Day Streak", icon: "🔥", unlocked: true },
    { id: 3, title: "50 Words Learned", icon: "📚", unlocked: true },
    { id: 4, title: "Cultural Explorer", icon: "🗺️", unlocked: false },
    { id: 5, title: "Pronunciation Master", icon: "🎯", unlocked: false },
    { id: 6, title: "Story Teller", icon: "📖", unlocked: false },
  ];

  const currentLanguage = languages.find(lang => lang.id === selectedLanguage);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
              <span className="font-bold text-xl text-amber-600">MyBlak Languages</span>
            </div>
          </Link>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-orange-500" />
              <span className="font-semibold">7</span>
              <span className="text-sm text-muted-foreground">day streak</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">1,240</span>
              <span className="text-sm text-muted-foreground">XP</span>
            </div>
            <Button variant="outline">Profile</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Learn <span className="text-purple-600">African Languages</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Master African languages through interactive lessons, cultural stories, and gamified learning. 
              Connect with your heritage and unlock new opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <BookOpen className="h-3 w-3 mr-1" />
                12 Languages Available
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <Users className="h-3 w-3 mr-1" />
                50K+ Active Learners
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Award className="h-3 w-3 mr-1" />
                Cultural Context Included
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="learn" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="learn">Learn</TabsTrigger>
              <TabsTrigger value="practice">Practice</TabsTrigger>
              <TabsTrigger value="stories">Stories</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
            </TabsList>

            <TabsContent value="learn" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Language Selection */}
                <div className="lg:col-span-1">
                  <Card className="mb-6">
                    <CardHeader>
                      <CardTitle>Choose Your Language</CardTitle>
                      <CardDescription>
                        Select a language to start your learning journey
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {languages.map((language) => (
                        <div
                          key={language.id}
                          onClick={() => setSelectedLanguage(language.id)}
                          className={`p-4 rounded-lg border cursor-pointer transition-all ${
                            selectedLanguage === language.id
                              ? "border-purple-500 bg-purple-50 dark:bg-purple-950/20"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{language.flag}</span>
                              <div>
                                <h3 className="font-semibold">{language.name}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {language.speakers} speakers
                                </p>
                              </div>
                            </div>
                            <Badge variant="outline">{language.difficulty}</Badge>
                          </div>
                          {language.progress > 0 && (
                            <div className="mt-2">
                              <div className="flex justify-between text-sm mb-1">
                                <span>Progress</span>
                                <span>{language.progress}%</span>
                              </div>
                              <Progress value={language.progress} className="h-2" />
                            </div>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Current Language Content */}
                <div className="lg:col-span-2">
                  {currentLanguage && (
                    <motion.div
                      key={currentLanguage.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card className="mb-6">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4 mb-6">
                            <span className="text-4xl">{currentLanguage.flag}</span>
                            <div>
                              <h2 className="text-2xl font-bold">{currentLanguage.name}</h2>
                              <p className="text-muted-foreground">{currentLanguage.description}</p>
                            </div>
                          </div>

                          {currentLanguage.progress > 0 ? (
                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold">Continue Learning</h3>
                                <Badge className={currentLanguage.color}>{currentLanguage.progress}% Complete</Badge>
                              </div>
                              <Progress value={currentLanguage.progress} className="h-3" />
                              <Button size="lg" className="w-full bg-purple-600 hover:bg-purple-700">
                                <Play className="mr-2 h-5 w-5" />
                                Continue Lesson
                              </Button>
                            </div>
                          ) : (
                            <div className="text-center py-8">
                              <h3 className="text-xl font-semibold mb-4">Start Your Journey</h3>
                              <p className="text-muted-foreground mb-6">
                                Begin with basic greetings and essential phrases
                              </p>
                              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                                <Play className="mr-2 h-5 w-5" />
                                Start First Lesson
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      {/* Lesson Categories */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <BookOpen className="h-5 w-5 text-green-600" />
                              </div>
                              <h3 className="font-semibold">Basic Vocabulary</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              Learn essential words and phrases for daily conversation
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">25 lessons</span>
                              <Button size="sm" variant="outline">Start</Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Headphones className="h-5 w-5 text-blue-600" />
                              </div>
                              <h3 className="font-semibold">Pronunciation</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              Master the sounds and tones with native speaker audio
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">15 lessons</span>
                              <Button size="sm" variant="outline">Start</Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                <Users className="h-5 w-5 text-orange-600" />
                              </div>
                              <h3 className="font-semibold">Cultural Context</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              Understand the cultural significance behind the language
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">20 lessons</span>
                              <Button size="sm" variant="outline">Start</Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                <Star className="h-5 w-5 text-purple-600" />
                              </div>
                              <h3 className="font-semibold">Proverbs & Wisdom</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              Discover traditional sayings and their meanings
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">18 lessons</span>
                              <Button size="sm" variant="outline">Start</Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="practice" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Daily Challenge</h3>
                    <p className="text-muted-foreground mb-4">
                      Complete today's vocabulary challenge to earn XP
                    </p>
                    <Button className="w-full">Start Challenge</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Headphones className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Listening Practice</h3>
                    <p className="text-muted-foreground mb-4">
                      Test your comprehension with native speaker audio
                    </p>
                    <Button className="w-full" variant="outline">Practice</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Conversation</h3>
                    <p className="text-muted-foreground mb-4">
                      Practice speaking with AI or community members
                    </p>
                    <Button className="w-full" variant="outline">Join</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="stories" className="mt-8">
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-4">Cultural Stories</h3>
                <p className="text-muted-foreground mb-6">
                  Learn languages through traditional African stories and folktales
                </p>
                <Button size="lg">Explore Stories</Button>
              </div>
            </TabsContent>

            <TabsContent value="progress" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Learning Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total XP</span>
                      <span className="font-bold">1,240</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Days Studied</span>
                      <span className="font-bold">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Words Learned</span>
                      <span className="font-bold">157</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Lessons Completed</span>
                      <span className="font-bold">12</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Achievements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {achievements.map((achievement) => (
                        <div
                          key={achievement.id}
                          className={`p-4 rounded-lg border text-center ${
                            achievement.unlocked
                              ? "border-green-200 bg-green-50 dark:bg-green-950/20"
                              : "border-gray-200 bg-gray-50 dark:bg-gray-950/20 opacity-50"
                          }`}
                        >
                          <div className="text-2xl mb-2">{achievement.icon}</div>
                          <h4 className="font-medium text-sm">{achievement.title}</h4>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={myBlakLogo} alt="MyBlak" className="h-8 w-8" />
                <span className="font-bold text-xl text-amber-600">MyBlak Languages</span>
              </div>
              <p className="text-muted-foreground">
                Learn African languages with cultural context and community support.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Languages</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/language/yoruba">Yoruba</Link></li>
                <li><Link href="/language/swahili">Swahili</Link></li>
                <li><Link href="/language/amharic">Amharic</Link></li>
                <li><Link href="/language/hausa">Hausa</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Learning</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/language/lessons">Lessons</Link></li>
                <li><Link href="/language/practice">Practice</Link></li>
                <li><Link href="/language/stories">Stories</Link></li>
                <li><Link href="/language/community">Community</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/language/teachers">Find Teachers</Link></li>
                <li><Link href="/language/resources">Resources</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MyBlak Language Hub. Connecting cultures through language.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}