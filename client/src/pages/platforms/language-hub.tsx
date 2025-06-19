import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Trophy, Target, Clock, Volume2, Users, Award, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const languages = [
  {
    id: "yoruba",
    name: "Yoruba",
    nativeName: "Èdè Yorùbá",
    flag: "🇳🇬",
    speakers: "45M+",
    region: "West Africa",
    difficulty: "Beginner Friendly",
    modules: 8,
    progress: 65,
    color: "from-green-500 to-emerald-600",
    description: "Learn the language of the Yoruba people, rich in proverbs and cultural wisdom"
  },
  {
    id: "swahili",
    name: "Swahili",
    nativeName: "Kiswahili",
    flag: "🇰🇪",
    speakers: "200M+",
    region: "East Africa",
    difficulty: "Intermediate",
    modules: 10,
    progress: 32,
    color: "from-blue-500 to-cyan-600",
    description: "The lingua franca of East Africa, blending Bantu and Arabic influences"
  },
  {
    id: "hausa",
    name: "Hausa",
    nativeName: "Harshen Hausa",
    flag: "🇳🇬",
    speakers: "80M+",
    region: "West Africa",
    difficulty: "Beginner Friendly",
    modules: 7,
    progress: 0,
    color: "from-orange-500 to-red-600",
    description: "Major trade language of West Africa with rich oral traditions"
  },
  {
    id: "amharic",
    name: "Amharic",
    nativeName: "አማርኛ",
    flag: "🇪🇹",
    speakers: "32M+",
    region: "East Africa",
    difficulty: "Advanced",
    modules: 12,
    progress: 0,
    color: "from-purple-500 to-pink-600",
    description: "Ancient language of Ethiopia with unique script and royal heritage"
  },
  {
    id: "wolof",
    name: "Wolof",
    nativeName: "Wollof",
    flag: "🇸🇳",
    speakers: "12M+",
    region: "West Africa",
    difficulty: "Intermediate",
    modules: 6,
    progress: 18,
    color: "from-yellow-500 to-orange-600",
    description: "The heart of Senegalese culture and Teranga hospitality"
  },
  {
    id: "twi",
    name: "Twi (Akan)",
    nativeName: "Twi",
    flag: "🇬🇭",
    speakers: "18M+",
    region: "West Africa",
    difficulty: "Beginner Friendly",
    modules: 5,
    progress: 0,
    color: "from-teal-500 to-green-600",
    description: "Language of the Akan people, renowned for goldsmithing and wisdom"
  }
];

const achievements = [
  { id: 1, name: "First Steps", description: "Complete your first lesson", icon: "🎯", earned: true },
  { id: 2, name: "Week Warrior", description: "7-day learning streak", icon: "🔥", earned: true },
  { id: 3, name: "Cultural Explorer", description: "Learn cultural context in 5 lessons", icon: "🌍", earned: true },
  { id: 4, name: "Pronunciation Pro", description: "Perfect pronunciation in 10 exercises", icon: "🎤", earned: false },
  { id: 5, name: "Proverb Master", description: "Learn 20 traditional proverbs", icon: "📜", earned: false },
  { id: 6, name: "Community Helper", description: "Help 5 other learners", icon: "🤝", earned: false }
];

const dailyStreak = 12;
const totalXP = 2340;
const level = 8;

export default function LanguageHub() {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-burnt-orange hover:text-burnt-orange/80">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to MyBlak
                </Button>
              </Link>
              <div className="text-2xl font-bold text-burnt-orange">Language Hub</div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm font-medium">
                <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full">
                  🔥 {dailyStreak} day streak
                </div>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  ⭐ {totalXP} XP
                </div>
                <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                  🏆 Level {level}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-burnt-orange to-deep-gold bg-clip-text text-transparent">
            Master African Languages
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Connect with your heritage through language learning. From Yoruba proverbs to Swahili poetry, 
            discover the wisdom embedded in African tongues.
          </p>
        </div>

        <Tabs defaultValue="languages" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="languages">Languages</TabsTrigger>
            <TabsTrigger value="progress">My Progress</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Languages Tab */}
          <TabsContent value="languages" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {languages.map((language) => (
                <motion.div
                  key={language.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: languages.indexOf(language) * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedLanguage(language)}
                >
                  <Card className={`overflow-hidden bg-gradient-to-br ${language.color} text-white hover:shadow-xl transition-all duration-300`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-4xl">{language.flag}</div>
                        <Badge variant="secondary" className="bg-white/20 text-white border-none">
                          {language.difficulty}
                        </Badge>
                      </div>
                      <h3 className="text-2xl font-bold">{language.name}</h3>
                      <p className="text-lg opacity-90">{language.nativeName}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm opacity-90 mb-4">{language.description}</p>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{language.progress}%</span>
                        </div>
                        <Progress value={language.progress} className="h-2 bg-white/20" />
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="opacity-75">Speakers</div>
                            <div className="font-semibold">{language.speakers}</div>
                          </div>
                          <div>
                            <div className="opacity-75">Modules</div>
                            <div className="font-semibold">{language.modules}</div>
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full bg-white/20 hover:bg-white/30 text-white border-none mt-4"
                          size="sm"
                        >
                          {language.progress > 0 ? "Continue Learning" : "Start Learning"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Featured Language Deep Dive */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-6">Featured: {selectedLanguage.name} Learning Path</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: "Basic Greetings", duration: "15 min", type: "Vocabulary", completed: true },
                      { title: "Family & Relations", duration: "20 min", type: "Grammar", completed: true },
                      { title: "Market Conversations", duration: "25 min", type: "Practical", completed: false },
                      { title: "Traditional Proverbs", duration: "18 min", type: "Culture", completed: false }
                    ].map((lesson, index) => (
                      <Card key={index} className={`p-4 ${lesson.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant={lesson.completed ? "default" : "secondary"} className="text-xs">
                            {lesson.type}
                          </Badge>
                          {lesson.completed && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                        <h4 className="font-semibold mb-1">{lesson.title}</h4>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{lesson.duration}</span>
                          <Button size="sm" variant={lesson.completed ? "outline" : "default"}>
                            {lesson.completed ? "Review" : "Start"}
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Cultural Context</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full"></div>
                        <span className="text-sm">Traditional ceremonies</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full"></div>
                        <span className="text-sm">Storytelling traditions</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full"></div>
                        <span className="text-sm">Musical heritage</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-burnt-orange rounded-full"></div>
                        <span className="text-sm">Regional variations</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Practice Tools</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Volume2 className="w-4 h-4 mr-2" />
                        Pronunciation Practice
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        Conversation Partner
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Target className="w-4 h-4 mr-2" />
                        Daily Challenges
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h3 className="text-2xl font-bold mb-6">Weekly Progress</h3>
                  <div className="space-y-4">
                    {languages.filter(l => l.progress > 0).map((lang) => (
                      <div key={lang.id} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">{lang.name}</span>
                          <span className="text-sm text-gray-600">{lang.progress}%</span>
                        </div>
                        <Progress value={lang.progress} className="h-3" />
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Recent Activities</h3>
                  <div className="space-y-4">
                    {[
                      { activity: "Completed 'Yoruba Greetings' lesson", time: "2 hours ago", xp: "+50 XP" },
                      { activity: "Practiced Swahili pronunciation", time: "Yesterday", xp: "+25 XP" },
                      { activity: "Learned 5 new Hausa phrases", time: "2 days ago", xp: "+75 XP" },
                      { activity: "Joined Wolof study group", time: "3 days ago", xp: "+10 XP" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                        <div>
                          <div className="font-medium">{item.activity}</div>
                          <div className="text-sm text-gray-600">{item.time}</div>
                        </div>
                        <Badge variant="secondary">{item.xp}</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6 text-center">
                  <Trophy className="w-12 h-12 text-burnt-orange mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Level {level}</h3>
                  <p className="text-gray-600 mb-4">{totalXP} XP earned</p>
                  <Progress value={75} className="mb-2" />
                  <p className="text-sm text-gray-600">320 XP to next level</p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">This Week</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Lessons completed</span>
                      <span className="font-semibold">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span>XP gained</span>
                      <span className="font-semibold">540</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Study time</span>
                      <span className="font-semibold">3h 45m</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Streak</span>
                      <span className="font-semibold text-orange-600">{dailyStreak} days 🔥</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: achievement.id * 0.1 }}
                >
                  <Card className={`p-6 text-center ${achievement.earned ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' : 'bg-gray-50 border-gray-200'}`}>
                    <div className={`text-4xl mb-3 ${achievement.earned ? '' : 'grayscale'}`}>
                      {achievement.icon}
                    </div>
                    <h3 className={`font-bold text-lg mb-2 ${achievement.earned ? 'text-yellow-800' : 'text-gray-500'}`}>
                      {achievement.name}
                    </h3>
                    <p className={`text-sm ${achievement.earned ? 'text-yellow-700' : 'text-gray-500'}`}>
                      {achievement.description}
                    </p>
                    {achievement.earned && (
                      <Badge className="mt-3 bg-yellow-200 text-yellow-800">
                        ✓ Earned
                      </Badge>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Language Exchange Partners</h3>
                  <div className="space-y-4">
                    {[
                      { name: "Adunni O.", language: "Yoruba Native", learning: "Swahili", flag: "🇳🇬" },
                      { name: "Kwame A.", language: "Twi Native", learning: "Hausa", flag: "🇬🇭" },
                      { name: "Fatou S.", language: "Wolof Native", learning: "Amharic", flag: "🇸🇳" }
                    ].map((partner, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{partner.flag}</div>
                          <div>
                            <div className="font-medium">{partner.name}</div>
                            <div className="text-sm text-gray-600">{partner.language} • Learning {partner.learning}</div>
                          </div>
                        </div>
                        <Button size="sm">Connect</Button>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Discussion Forums</h3>
                  <div className="space-y-3">
                    {[
                      { title: "Yoruba pronunciation tips", replies: 23, latest: "2 hours ago" },
                      { title: "Swahili cultural context questions", replies: 15, latest: "5 hours ago" },
                      { title: "Hausa proverbs and meanings", replies: 41, latest: "1 day ago" }
                    ].map((topic, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                        <div className="font-medium">{topic.title}</div>
                        <div className="text-sm text-gray-600">{topic.replies} replies • {topic.latest}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Study Groups</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Yoruba Beginners
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Swahili Intermediate
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Cultural Context Club
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4">Leaderboard</h3>
                  <div className="space-y-3">
                    {[
                      { rank: 1, name: "You", xp: 2340, flag: "🏆" },
                      { rank: 2, name: "Kemi A.", xp: 2156, flag: "🥈" },
                      { rank: 3, name: "Omar M.", xp: 1987, flag: "🥉" },
                      { rank: 4, name: "Asha K.", xp: 1834, flag: "📚" }
                    ].map((user, index) => (
                      <div key={index} className={`flex items-center justify-between p-2 rounded ${index === 0 ? 'bg-yellow-50' : ''}`}>
                        <div className="flex items-center space-x-2">
                          <span>{user.flag}</span>
                          <span className={`font-medium ${index === 0 ? 'text-yellow-800' : ''}`}>{user.name}</span>
                        </div>
                        <span className="text-sm font-medium">{user.xp} XP</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default LanguageHub;