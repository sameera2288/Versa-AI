import { motion } from "framer-motion";
import { Flame, MessageSquare, FileText, Image as ImageIcon, HelpCircle, BookOpen, Clock, BookMarked, Target, Trophy, Moon, Lock, Star, Bot, Zap, CalendarDays, Lightbulb, TrendingUp, BarChart2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { usePersona } from "@/lib/use-persona";

const stats = [
  { label: "Messages Used", value: "47", icon: MessageSquare, color: "text-blue-500" },
  { label: "PDFs Uploaded", value: "8", icon: FileText, color: "text-purple-500" },
  { label: "Images Analyzed", value: "15", icon: ImageIcon, color: "text-pink-500" },
  { label: "Quizzes Gen", value: "23", icon: HelpCircle, color: "text-amber-500" },
  { label: "Flashcards", value: "142", icon: BookOpen, color: "text-green-500" },
];

const activities = [
  { id: 1, title: "Generated Quiz: Recursion Basics", time: "2 hours ago", icon: HelpCircle },
  { id: 2, title: "Chat: Big O Notation", time: "4 hours ago", icon: MessageSquare },
  { id: 3, title: "Uploaded PDF: Chapter 4 - Trees", time: "Yesterday", icon: FileText },
  { id: 4, title: "Created Flashcards: Algorithms", time: "Yesterday", icon: BookOpen },
  { id: 5, title: "Analyzed Image: Whiteboard Notes", time: "2 days ago", icon: ImageIcon },
];

export default function Dashboard() {
  const persona = usePersona();
  const hour = new Date().getHours();
  const greeting = persona.greeting("Alex", hour);
  const subtitle = persona.greetingSubtitle(hour);

  const achievements = [
    { id: 1, icon: Trophy, color: "text-amber-500", unlocked: true, ...persona.achievements[0] },
    { id: 2, icon: Flame, color: "text-orange-500", unlocked: true, ...persona.achievements[1] },
    { id: 3, icon: Moon, color: "text-indigo-500", unlocked: true, ...persona.achievements[2] },
    { id: 4, icon: BookOpen, color: "text-green-500", unlocked: true, ...persona.achievements[3] },
    { id: 5, icon: Target, color: "text-red-500", unlocked: false, ...persona.achievements[4] },
    { id: 6, icon: Star, color: "text-purple-500", unlocked: false, ...persona.achievements[5] },
  ];

  const insightData = [
    { gradient: "from-blue-500/10 to-blue-600/5", icon: TrendingUp, iconColor: "text-blue-500", bgColor: "bg-blue-500/20", ...persona.insights[0] },
    { gradient: "from-green-500/10 to-green-600/5", icon: BarChart2, iconColor: "text-green-500", bgColor: "bg-green-500/20", ...persona.insights[1] },
    { gradient: "from-purple-500/10 to-purple-600/5", icon: Zap, iconColor: "text-purple-500", bgColor: "bg-purple-500/20", ...persona.insights[2] },
  ];

  // Generate heatmap data
  const heatmapDays = Array.from({ length: 84 }).map((_, day) => {
    const intensity = (day * 7 + day * 3 + 1) % 5;
    return intensity;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto space-y-8 pb-10"
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{greeting}</h1>
          <p className="text-muted-foreground mt-1">{subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-xl border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <div className="text-sm font-bold">12 {persona.streakLabel}</div>
              <div className="text-xs text-muted-foreground">Keep it up</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-xl border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <BookMarked className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <div className="text-sm font-bold">3 {persona.topicMetricLabel}</div>
              <div className="text-xs text-muted-foreground">Great progress</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-xl border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">72% {persona.weeklyGoalLabel}</div>
              <Progress value={72} className="h-1.5 mt-1" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover-elevate transition-all duration-300 h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4 px-4 space-y-0">
                <CardTitle className="text-xs font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Study Insights & Goal Progress */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Weekly Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-24 gap-1">
              {[40, 75, 55, 90, 65, 30, 80].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className={`w-full rounded-t-sm transition-all ${i === 6 ? 'bg-primary' : 'bg-primary/70'}`} style={{ height: `${h}%` }} />
                  <div className="text-[10px] text-muted-foreground flex flex-col items-center">
                    {['M','T','W','T','F','S','S'][i]}
                    {i === 6 && <div className="w-1 h-1 bg-primary rounded-full mt-1" />}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Goal Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Daily Chat Goal</span>
                <span className="text-muted-foreground">47/50</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Weekly Quizzes</span>
                <span className="text-muted-foreground">5/7</span>
              </div>
              <Progress value={71} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Flashcard Reviews</span>
                <span className="text-muted-foreground">23/30</span>
              </div>
              <Progress value={77} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Study Heatmap */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold tracking-tight">Study Consistency</h2>
        </div>
        <Card>
          <CardContent className="p-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-2">
              <div className="flex flex-col justify-between text-[10px] text-muted-foreground font-medium pt-5 pb-1 pr-2">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="flex flex-col gap-1 min-w-[max-content]">
                <div className="flex justify-between text-[10px] text-muted-foreground font-medium mb-1 px-1">
                  <span>Nov</span>
                  <span>Dec</span>
                  <span>Jan</span>
                  <span>Feb</span>
                </div>
                <div className="flex gap-1.5">
                  {Array.from({ length: 12 }).map((_, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1.5">
                      {Array.from({ length: 7 }).map((_, dayIndex) => {
                        const dayOffset = weekIndex * 7 + dayIndex;
                        const intensity = heatmapDays[dayOffset];
                        let colorClass = "bg-muted opacity-40";
                        if (intensity === 1) colorClass = "bg-primary/20";
                        else if (intensity === 2) colorClass = "bg-primary/40";
                        else if (intensity === 3) colorClass = "bg-primary/70";
                        else if (intensity === 4) colorClass = "bg-primary";
                        
                        return (
                          <div 
                            key={dayIndex} 
                            className={`w-3 h-3 rounded-sm ${colorClass} transition-colors hover:ring-2 hover:ring-primary/50`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Insights */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-semibold tracking-tight">Learning Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insightData.map((insight, index) => (
            <div key={index} className={`rounded-xl bg-gradient-to-br ${insight.gradient} border p-4 flex flex-col gap-3`}>
              <div className="flex items-center justify-between">
                <div className={`w-8 h-8 rounded-full ${insight.bgColor} flex items-center justify-center`}>
                  <insight.icon className={`w-4 h-4 ${insight.iconColor}`} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${insight.bgColor} ${insight.iconColor}`}>{insight.stat}</span>
              </div>
              <p className="font-medium text-sm">{insight.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {persona.quickActions.map((action, i) => {
              const icons = [Bot, FileText, ImageIcon, BookOpen, HelpCircle, Zap];
              const colors = ["blue", "purple", "pink", "green", "amber", "orange"];
              const Icon = icons[i % icons.length];
              const color = colors[i % colors.length];
              
              return (
                <Link key={action.label} href={action.href} className="block group">
                  <div className="rounded-2xl border bg-card p-5 flex flex-col gap-3 cursor-pointer hover:-translate-y-1 hover:border-primary/50 hover:shadow-md transition-all h-full">
                    <div className={`w-10 h-10 rounded-xl bg-${color}-500/20 flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 text-${color}-500`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{action.label}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-tight">{action.subtitle}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Recent Activity</h2>
          <Card className="border-0 shadow-none bg-transparent">
            <CardContent className="p-0 space-y-4">
              {activities.map((activity, i) => (
                <motion.div 
                  key={activity.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-lg bg-card border"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <activity.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="space-y-6 pt-4">
        <h2 className="text-xl font-semibold tracking-tight">{persona.achievementsTitle}</h2>
        <div className="bg-card border rounded-xl p-4">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span>{persona.levelName} 7 — {persona.levelTitles[6]}</span>
            <span className="text-muted-foreground">840 / 1000 {persona.xpUnit}</span>
          </div>
          <Progress value={84} className="h-3" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl border bg-card p-4 flex items-center gap-3 transition-all ${
                ach.unlocked ? "border-l-4 border-l-primary" : "opacity-60"
              }`}
            >
              <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0`}>
                {ach.unlocked ? <ach.icon className={`w-5 h-5 ${ach.color}`} /> : <Lock className="w-5 h-5 text-muted-foreground" />}
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-bold truncate">{ach.title}</div>
                <div className="text-xs text-muted-foreground truncate">{ach.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}