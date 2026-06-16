import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Mail, Award, Palette, Settings, Loader2, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { usePersona } from "@/lib/use-persona";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

export default function Profile() {
  const persona = usePersona();
  const { user, stats, updateUser, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [nameVal, setNameVal] = useState(user?.name ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const displayName = user?.name ?? "Learner";
  const displayEmail = user?.email ?? "";
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "—";

  const studyHours = stats ? Math.floor(stats.studyTimeMinutes / 60) : 0;
  const levelTitle = persona.levelTitles[Math.min((stats?.level ?? 1) - 1, persona.levelTitles.length - 1)];
  const streak = stats?.currentStreak ?? 0;

  const handleSave = async () => {
    if (!nameVal.trim()) return;
    setSaving(true);
    try {
      const updated = await api.updateProfile({ name: nameVal.trim() });
      updateUser(updated);
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      // silently ignore
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-1">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center text-4xl font-bold text-primary">
              {initials}
            </div>
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg border-2 border-background">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          {editing ? (
            <div className="flex gap-2 items-center mb-2">
              <Input
                value={nameVal}
                onChange={(e) => setNameVal(e.target.value)}
                className="text-xl font-bold h-10 max-w-xs"
                autoFocus
              />
              <Button size="sm" onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : "Save"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => { setEditing(false); setNameVal(user?.name ?? ""); }}>
                Cancel
              </Button>
            </div>
          ) : (
            <h1
              className="text-3xl font-bold tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setEditing(true)}
              title="Click to edit name"
            >
              {displayName}
            </h1>
          )}
          <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mt-2">
            <Mail className="w-4 h-4" /> {displayEmail}
          </div>
          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full font-bold">
              <Flame className="w-5 h-5" /> {streak} {persona.streakLabel}
            </div>
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold">
              <Award className="w-5 h-5" /> {levelTitle}
            </div>
          </div>
        </div>

        <div className="shrink-0 flex flex-col gap-2">
          <Link href="/themes">
            <Button className="gap-2 rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              <Palette className="w-4 h-4" /> Open Theme Studio
            </Button>
          </Link>
          <Button variant="outline" className="gap-2 rounded-full px-6" onClick={logout}>
            Sign out
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <Card className="bg-card">
          <CardContent className="p-6 space-y-6">
            <h3 className="font-bold text-lg border-b pb-2">Account Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Plan</span>
                <span className="font-bold bg-primary/20 text-primary px-2 py-1 rounded text-xs">FREE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Member Since</span>
                <span className="font-medium text-sm">{memberSince}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Total Study Hours</span>
                <span className="font-medium text-sm">{studyHours} hrs</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Level</span>
                <span className="font-medium text-sm">{stats?.level ?? 1} — {levelTitle}</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">Manage Subscription</Button>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-6 space-y-6">
            <h3 className="font-bold text-lg border-b pb-2">Lifetime Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">AI Messages</span>
                <span className="font-medium text-sm">{stats?.messagesTotal ?? 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Quizzes Generated</span>
                <span className="font-medium text-sm">{stats?.quizzesGenerated ?? 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Flashcards Created</span>
                <span className="font-medium text-sm">{stats?.flashcardsCreated ?? 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">PDFs Analyzed</span>
                <span className="font-medium text-sm">{stats?.pdfsUploaded ?? 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Longest Streak</span>
                <span className="font-medium text-sm">{stats?.longestStreak ?? 0} days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">XP Earned</span>
                <span className="font-medium text-sm">{stats?.xp ?? 0} {persona.xpUnit}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
