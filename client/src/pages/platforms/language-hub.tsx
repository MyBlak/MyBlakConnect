import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Languages, 
  Trophy,
  Star,
  Play,
  Volume2,
  Mic,
  BookOpen,
  Award,
  ArrowLeft,
  CheckCircle,
  Clock,
  Users,
  Globe,
  Target,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";

interface Language {
  id: string;
  name: string;
  flag: string;
  region: string;
  speakers: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  lessons: number;
  progress: number;
  unlocked: boolean;
  featured: boolean;
}

interface Lesson {
  id: string;
  title: string;
  type: "vocabulary" | "grammar" | "pronunciation" | "culture" | "story";
  duration: number;
  completed: boolean;
  locked: boolean;
  xp: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
}

const languages: Language[] = [
  {
    id: "yoruba",
    name: "Yoruba",
    flag: "🇳🇬",
    region: "West Africa",
    speakers: "20M+ speakers",
    difficulty: "Beginner",
    lessons: 45,
    progress: 65,
    unlocked: true,
    featured: true
  },
  {
    id: "swahili",
    name: "Swahili",
    flag: "🇰🇪",
    region: "East Africa",
    speakers: "100M+ speakers",
    difficulty: "Beginner",
    lessons: 52,
    progress: 0,
    unlocked: true,
    featured: true
  },
  {
    id: "amharic",
    name: "Amharic",
    flag: "🇪🇹",
    region: "East Africa",
    speakers: "25M+ speakers",
    difficulty: "Intermediate",
    lessons: 38,
    progress: 0,
    unlocked: false,
    featured: false
  },
  {
    id: "wolof",
    name: "Wolof",
    flag: "🇸🇳",
    region: "West Africa",
    speakers: "5M+ speakers",
    difficulty: "Beginner",
    lessons: 35,
    progress: 0,
    unlocked: false,
    featured: false
  }
];

const currentLessons: Lesson[] = [
  {
    id: "1",
    title: "Basic Greetings",
    type: "vocabulary",
    duration: 15,
    completed: true,
    locked: false,
    xp: 50
  },
  {
    id: "2",
    title: "Family Members",
    type: "vocabulary",
    duration: 20,
    completed: true,
    locked: false,
    xp: 75
  },
  {
    id: "3",
    title: "Numbers 1-20",
    type: "vocabulary",
    duration: 18,
    completed: false,
    locked: false,
    xp: 60
  },
  {
    id: "4",
    title: "Pronunciation Practice",
    type: "pronunciation",
    duration: 25,
    completed: false,
    locked: true,
    xp: 100
  }
];

const achievements: Achievement[] = [
  {
    id: "1",
    title: "First Steps",
    description: "Complete your first lesson",
    icon: "🎯",
    unlocked: true,
    date: "2024-01-15"
  },
  {
    id: "2",
    title: "Week Warrior",
    description: "Learn for 7 days in a row",
    icon: "🔥",
    unlocked: true,
    date: "2024-01-10"
  },
  {
    id: "3",
    title: "Voice Master",
    description: "Complete 5 pronunciation exercises",
    icon: "🎙️",
    unlocked: false
  }
];

export default function LanguageHub() {
  const { user, isAuthenticated, hasTier } = useAuth();
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);
  const [streak, setStreak] = useState(7);
  const [totalXP, setTotalXP] = useState(1450);
  const [currentLevel, setCurrentLevel] = useState(5);

  const canAccessMultipleLanguages = hasTier("basic");
  const canAccessAdvanced = hasTier("premium");
  const canAccessNativeSpeakers = hasTier("legacy");

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "vocabulary": return <BookOpen className="h-4 w-4" />;
      case "grammar": return <Languages className="h-4 w-4" />;
      case "pronunciation": return <Volume2 className="h-4 w-4" />;
      case "culture": return <Globe className="h-4 w-4" />;
      case "story": return <Play className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "vocabulary": return "bg-blue-100 text-blue-800";
      case "grammar": return "bg-green-100 text-green-800";
      case "pronunciation": return "bg-purple-100 text-purple-800";
      case "culture": return "bg-orange-100 text-orange-800";
      case "story": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <h1 className="font-display text-3xl font-bold text-dark-brown">
                Language Hub
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              {!isAuthenticated ? (
                <Link href="/auth">
                  <Button className="bg-rose-500 text-white hover:bg-rose-600">
                    Start Learning
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-orange-500" />
                    <span className="font-bold text-orange-500">{streak}</span>
                    <span className="text-sm text-gray-600">day streak</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="font-bold text-yellow-600">{totalXP}</span>
                    <span className="text-sm text-gray-600">XP</span>
                  </div>
                  <Badge className="bg-purple-100 text-purple-800">
                    Level {currentLevel}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Language Selection */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    My Languages
                  </h3>
                  <div className="space-y-3">
                    {languages.map(language => (
                      <div key={language.id}>
                        <button
                          onClick={() => setCurrentLanguage(language)}
                          disabled={!language.unlocked && !canAccessMultipleLanguages}
                          className={`w-full text-left p-3 rounded-lg transition-colors border ${
                            currentLanguage.id === language.id 
                              ? "border-rose-500 bg-rose-50" 
                              : language.unlocked || canAccessMultipleLanguages
                                ? "border-gray-200 hover:border-rose-200 hover:bg-rose-50"
                                : "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{language.flag}</span>
                              <span className="font-semibold">{language.name}</span>
                              {language.featured && (
                                <Badge className="bg-yellow-100 text-yellow-800 text-xs">Featured</Badge>
                              )}
                            </div>
                            {!language.unlocked && !canAccessMultipleLanguages && (
                              <Badge variant="outline" className="text-xs">Locked</Badge>
                            )}
                          </div>
                          <div className="text-sm text-gray-600 mb-2">
                            {language.region} • {language.speakers}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">{language.lessons} lessons</span>
                            <span className="text-xs font-medium">{language.progress}%</span>
                          </div>
                          <Progress value={language.progress} className="h-2 mt-2" />
                        </button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                    Achievements
                  </h3>
                  <div className="space-y-3">
                    {achievements.map(achievement => (
                      <div 
                        key={achievement.id}
                        className={`p-3 rounded-lg border ${
                          achievement.unlocked 
                            ? "border-golden-yellow bg-golden-yellow/10" 
                            : "border-gray-200 bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{achievement.icon}</span>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{achievement.title}</h4>
                            <p className="text-xs text-gray-600">{achievement.description}</p>
                            {achievement.date && (
                              <p className="text-xs text-gray-500 mt-1">Earned {achievement.date}</p>
                            )}
                          </div>
                          {achievement.unlocked && (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tier Upgrade */}
              {!canAccessMultipleLanguages && (
                <Card className="border-rose-500">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-dark-brown mb-2">Unlock More Languages</h4>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div>• Learn multiple languages</div>
                      <div>• Advanced grammar lessons</div>
                      <div>• Voice recognition practice</div>
                      <div>• Cultural context stories</div>
                    </div>
                    <Button className="w-full bg-rose-500 text-white hover:bg-rose-600">
                      Upgrade to Basic
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Current Language Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-4xl">{currentLanguage.flag}</span>
                <div>
                  <h2 className="font-display text-3xl font-bold text-dark-brown">
                    {currentLanguage.name}
                  </h2>
                  <p className="text-gray-600">{currentLanguage.region} • {currentLanguage.speakers}</p>
                </div>
                <Badge className={`${
                  currentLanguage.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                  currentLanguage.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {currentLanguage.difficulty}
                </Badge>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-gray-600">{currentLanguage.progress}% complete</span>
              </div>
              <Progress value={currentLanguage.progress} className="h-3" />
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Continue Learning</h3>
                  <p className="text-sm text-gray-600">Pick up where you left off</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Mic className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Practice Speaking</h3>
                  <p className="text-sm text-gray-600">Improve your pronunciation</p>
                  {!canAccessAdvanced && (
                    <Badge variant="outline" className="mt-2 text-xs">Premium</Badge>
                  )}
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Native Speakers</h3>
                  <p className="text-sm text-gray-600">Chat with native speakers</p>
                  {!canAccessNativeSpeakers && (
                    <Badge variant="outline" className="mt-2 text-xs">Legacy+</Badge>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Current Lessons */}
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-dark-brown mb-6">
                Current Lessons
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {currentLessons.map((lesson, index) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className={`hover:shadow-lg transition-all duration-300 ${
                      lesson.locked && !canAccessAdvanced 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'cursor-pointer hover:scale-105'
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(lesson.type)}`}>
                              {getTypeIcon(lesson.type)}
                            </div>
                            <div>
                              <h4 className="font-semibold">{lesson.title}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Clock className="h-3 w-3" />
                                <span>{lesson.duration} min</span>
                                <span>•</span>
                                <Star className="h-3 w-3 text-yellow-500" />
                                <span>{lesson.xp} XP</span>
                              </div>
                            </div>
                          </div>
                          {lesson.completed ? (
                            <CheckCircle className="h-6 w-6 text-green-500" />
                          ) : lesson.locked && !canAccessAdvanced ? (
                            <Badge variant="outline" className="text-xs">Locked</Badge>
                          ) : (
                            <Button size="sm" className="bg-rose-500 hover:bg-rose-600 text-white">
                              <Play className="h-4 w-4 mr-2" />
                              Start
                            </Button>
                          )}
                        </div>
                        <Badge className={getTypeColor(lesson.type)}>
                          {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}
                        </Badge>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Cultural Context */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-bold text-dark-brown mb-4">
                  Cultural Context: {currentLanguage.name}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Did You Know?</h4>
                    <p className="text-gray-600 text-sm">
                      {currentLanguage.name === "Yoruba" && 
                        "Yoruba is a tonal language with three basic tones: high, mid, and low. The meaning of words can change completely based on the tone used."
                      }
                      {currentLanguage.name === "Swahili" && 
                        "Swahili, meaning 'coastal' in Arabic, is a Bantu language with significant Arabic influence due to centuries of trade along the East African coast."
                      }
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Cultural Proverb</h4>
                    <p className="text-gray-600 text-sm italic">
                      {currentLanguage.name === "Yoruba" && 
                        "\"Bi a ba n gun igi, a o le ri oke.\" - When we climb a tree, we cannot see the top."
                      }
                      {currentLanguage.name === "Swahili" && 
                        "\"Haraka haraka haina baraka.\" - Hurry hurry has no blessings."
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Daily Challenge */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-xl font-bold text-dark-brown">
                    Daily Challenge
                  </h3>
                  <Badge className="bg-orange-100 text-orange-800">
                    <Target className="h-3 w-3 mr-1" />
                    +100 XP
                  </Badge>
                </div>
                <p className="text-gray-600 mb-4">
                  Complete today's challenge to earn bonus XP and maintain your streak!
                </p>
                <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-4 rounded-lg mb-4">
                  <h4 className="font-semibold mb-2">Translate this greeting:</h4>
                  <p className="text-lg font-medium text-dark-brown">
                    "Bawo ni?" (Yoruba)
                  </p>
                </div>
                <Button className="bg-gradient-to-r from-rose-500 to-purple-500 text-white hover:from-rose-600 hover:to-purple-600">
                  <Trophy className="h-4 w-4 mr-2" />
                  Take Challenge
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}