import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, MessageSquare, FileText, Image as ImageIcon, HelpCircle, BookOpen, Target, Trophy, Moon, Lock, Star, Zap, TrendingUp, BarChart2, BookMarked } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { usePersona } from "@/lib/use-persona";
import { useAuth } from "@/lib/auth-context";
import { api, type ActivityItem, type Achievement, type DailyActivity } from "@/lib/api";

export default function Dashboard() {
  const persona = usePersona();
  const { user, stats } = useAuth();
  const hour = new Date().getHours();
  const displayName = user?.name ?? localStorage.getItem("versa-ai-name") ?? "there";
  const greeting = persona.greeting(displayName, hour);
  const subtitle = persona.greetingSubtitle(hour);

  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [heatmapData, setHeatmapData] = useState<DailyActivity[]>([]);

  useEffect(() => {
    api.activity(5).then(setRecentActivity).catch(() => {});
    api.achievements().then(setAchievements).catch(() => {});
    api.dailyActivity(84).then(setHeatmapData).catch(() => {});
  }, []);

  const displayStats = [
    { label: "Messages Used", value: String(stats?.messagesTotal ?? 0), icon: MessageSquare, color: "text-blue-500" },
    { label: "PDFs Uploaded", value: String(stats?.pdfsUploaded ?? 0), icon: FileText, color: "text-purple-500" },
    { label: "Images Analyzed", value: String(stats?.imagesUploaded ?? 0), icon: ImageIcon, color: "text-pink-500" },
    { label: "Quizzes Gen", value: String(stats?.quizzesGenerated ?? 0), icon: HelpCircle, color: "text-amber-500" },
    { label: "Flashcards", value: String(stats?.flashcardsCreated ?? 0), icon: BookOpen, color: "text-green-500" },
  ];

  const activityIcons: Record<string, typeof MessageSquare> = {
    quiz: HelpCircle,
    chat: MessageSquare,
    pdf: FileText,
    flashcard: BookOpen,
    image: ImageIcon,
  };

  const achievementIcons = [Trophy, Flame, Moon, BookOpen, Target, Star];
  const achievementColors = ["text-amber-500", "text-orange-500", "text-indigo-500", "text-green-500", "text-red-500", "text-purple-500"];

  const displayAchievements = achievements.slice(0, 6).map((a, i) => ({
    ...a,
    icon: achievementIcons[i % achievementIcons.length],
    color: achievementColors[i % achievementColors.length],
  }));

  const insightData = [
    { gradient: "from-blue-500/10 to-blue-600/5", icon: TrendingUp, iconColor: "text-blue-500", bgColor: "bg-blue-500/20", ...persona.insights[0] },
    { gradient: "from-green-500/10 to-green-600/5", icon: BarChart2, iconColor: "text-green-500", bgColor: "bg-green-500/20", ...persona.insights[1] },
    { gradient: "from-purple-500/10 to-purple-600/5", icon: Zap, iconColor: "text-purple-500", bgColor: "bg-purple-500/20", ...persona.insights[2] },
  ];

  const heatmapIntensities = heatmapData.length > 0
    ? heatmapData.slice(-84).map((d) => d.intensity)
    : Array.from({ length: 84 }).map((_, day) => (day * 7 + day * 3 + 1) % 5);

  const streak = stats?.currentStreak ?? 0;
  const weeklyProgress = stats?.weeklyGoalProgress ?? 0;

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
              <div className="text-sm font-bold">{streak} {persona.streakLabel}</div>
              <div className="text-xs text-muted-foreground">Keep it up</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-xl border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <BookMarked className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <div className="text-sm font-bold">{stats?.level ?? 1} {persona.topicMetricLabel}</div>
              <div className="text-xs text-muted-foreground">Great progress</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-xl border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">{weeklyProgress}% {persona.weeklyGoalLabel}</div>
              <Progress value={weeklyProgress} className="h-1.5 mt-1" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {displayStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-2xl border p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-9 h-9 rounded-xl bg-current/10 flex items-center justify-center mb-3 ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {persona.quickActions.map((action) => (
                <Link key={action.label} href={action.href}>
                  <Button variant="outline" className="w-full h-auto py-3 px-4 flex flex-col items-start gap-1 hover:bg-primary/5 hover:border-primary/30 transition-all">
                    <span className="text-sm font-semibold">{action.label}</span>
                    <span className="text-xs text-muted-foreground font-normal">{action.subtitle}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.length > 0 ? recentActivity.map((item) => {
                const Icon = activityIcons[item.type] ?? MessageSquare;
                const elapsed = Math.floor((Date.now() - new Date(item.createdAt).getTime()) / 1000 / 60);
                const timeStr = elapsed < 60 ? `${elapsed}m ago`
                  : elapsed < 1440 ? `${Math.floor(elapsed / 60)}h ago`
                  : `${Math.floor(elapsed / 1440)}d ago`;
                return (
                  <div key={item.id} className="flex items-center gap-3 text-sm p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{timeStr}</div>
                    </div>
                  </div>
                );
              }) : (
                <div className="text-center text-muted-foreground text-sm py-6">
                  No activity yet. Start studying!
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Study Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(12, 1fr)" }}>
            {heatmapIntensities.map((intensity, i) => (
              <div
                key={i}
                className="aspect-square rounded-sm"
                style={{
                  backgroundColor: intensity === 0
                    ? "hsl(var(--muted))"
                    : `hsl(var(--primary) / ${0.2 + intensity * 0.2})`,
                }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground justify-end">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: i === 0 ? "hsl(var(--muted))" : `hsl(var(--primary) / ${0.2 + i * 0.2})`,
                }}
              />
            ))}
            <span>More</span>
          </div>
        </CardContent>
      </Card>

      {displayAchievements.length > 0 && (
        <Card className="bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {displayAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    ach.unlocked
                      ? "bg-primary/5 border-primary/20"
                      : "opacity-40 bg-muted/30"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    ach.unlocked ? "bg-primary/15" : "bg-muted"
                  }`}>
                    {ach.unlocked ? (
                      <ach.icon className={`w-5 h-5 ${ach.color}`} />
                    ) : (
                      <Lock className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm leading-tight">{ach.title}</div>
                    <div className="text-xs text-muted-foreground leading-tight">{ach.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {insightData.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className={`bg-gradient-to-br ${insight.gradient} border rounded-2xl p-5 shadow-sm`}
          >
            <div className={`w-10 h-10 ${insight.bgColor} rounded-xl flex items-center justify-center mb-3`}>
              <insight.icon className={`w-5 h-5 ${insight.iconColor}`} />
            </div>
            <div className="text-2xl font-bold">{insight.value}</div>
            <div className="text-sm font-medium mt-0.5">{insight.label}</div>
            <div className="text-xs text-muted-foreground mt-1">{insight.description}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
