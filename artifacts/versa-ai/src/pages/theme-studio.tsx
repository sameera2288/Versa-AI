import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Palette, Sparkles, Layout, Box, Heart, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/lib/theme-provider";

const ALL_THEMES = [
  { id: "light", name: "Light", bg: "#ffffff", card: "#f8fafc", accent: "#3b82f6", text: "#1e293b" },
  { id: "dark", name: "Dark", bg: "#0f172a", card: "#1e293b", accent: "#60a5fa", text: "#f1f5f9" },
  { id: "theme-professional", name: "Professional", bg: "#1e2a45", card: "#263354", accent: "#6366f1", text: "#e2e8f0" },
  { id: "theme-pastel", name: "Pastel", bg: "#fdf4ff", card: "#f3e8ff", accent: "#e879f9", text: "#4a1d5e" },
  { id: "theme-space", name: "Space", bg: "#06061a", card: "#0d0d2b", accent: "#a78bfa", text: "#e2e0ff" },
  { id: "theme-cyberpunk", name: "Cyberpunk", bg: "#0d0015", card: "#1a0030", accent: "#ff00ff", text: "#00ffff" },
  { id: "theme-dreamy", name: "Dreamy", bg: "#fef3c7", card: "#fde68a", accent: "#f59e0b", text: "#78350f" },
  { id: "theme-nature", name: "Nature", bg: "#f0fdf4", card: "#dcfce7", accent: "#22c55e", text: "#14532d" },
  { id: "theme-glass", name: "Glass", bg: "#0f1117", card: "rgba(255,255,255,0.1)", accent: "#06b6d4", text: "#f8fafc" },
  { id: "theme-cute", name: "Cute", bg: "#fff0f6", card: "#ffe4ef", accent: "#f43f8e", text: "#831843" },
  { id: "theme-fun", name: "Fun", bg: "#fefce8", card: "#fef9c3", accent: "#f97316", text: "#7c2d12" },
];

export default function ThemeStudio() {
  const { theme, setTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>(["dark", "theme-space"]);
  const [recentlyUsed, setRecentlyUsed] = useState<string[]>(["theme-space", "dark", "light"]);

  const handleSetTheme = (tId: string) => {
    setTheme(tId);
    setRecentlyUsed(prev => {
      const filtered = prev.filter(id => id !== tId);
      return [tId, ...filtered].slice(0, 3);
    });
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const filteredThemes = ALL_THEMES.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  const ThemeMiniCard = ({ t }: { t: typeof ALL_THEMES[0] }) => {
    const isSelected = theme === t.id;
    const isFav = favorites.includes(t.id);

    return (
      <div 
        onClick={() => handleSetTheme(t.id)}
        className={`relative p-3 rounded-xl border-2 cursor-pointer transition-all hover:-translate-y-1 ${
          isSelected ? "border-primary shadow-md ring-2 ring-primary/20" : "border-border hover:border-primary/50"
        }`}
      >
        <button 
          className="absolute top-4 right-4 z-10 p-1 rounded-full bg-background/50 hover:bg-background backdrop-blur transition-colors"
          onClick={(e) => toggleFavorite(e, t.id)}
        >
          <Heart className={`w-4 h-4 ${isFav ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
        </button>

        <div className="w-full h-[120px] rounded-lg border flex flex-col overflow-hidden mb-3" style={{ background: t.bg }}>
          {/* Mini UI Header */}
          <div className="h-6 border-b flex items-center px-2 gap-1" style={{ borderColor: t.card }}>
            <div className="w-1.5 h-1.5 rounded-full opacity-50" style={{ background: t.text }} />
            <div className="w-1.5 h-1.5 rounded-full opacity-50" style={{ background: t.text }} />
            <div className="w-1.5 h-1.5 rounded-full opacity-50" style={{ background: t.text }} />
          </div>
          {/* Mini UI Body */}
          <div className="flex-1 p-2 grid grid-cols-2 gap-2">
            <div className="rounded border flex flex-col justify-end p-1.5" style={{ background: t.card, borderColor: t.bg }}>
               <div className="w-1/2 h-1 mb-1 rounded" style={{ background: t.text, opacity: 0.8 }} />
               <div className="w-3/4 h-3 rounded" style={{ background: t.accent }} />
            </div>
            <div className="rounded border flex flex-col justify-end p-1.5" style={{ background: t.card, borderColor: t.bg }}>
               <div className="w-1/2 h-1 mb-1 rounded" style={{ background: t.text, opacity: 0.8 }} />
               <div className="w-3/4 h-3 rounded" style={{ background: t.accent }} />
            </div>
            <div className="col-span-2 rounded border p-1.5" style={{ background: t.card, borderColor: t.bg }}>
               <div className="w-full h-1 mb-1 rounded" style={{ background: t.text, opacity: 0.4 }} />
               <div className="w-2/3 h-1 rounded" style={{ background: t.text, opacity: 0.4 }} />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-1">
          <span className="text-sm font-bold flex items-center gap-2">
            {t.name}
            {isSelected && <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">Active</span>}
          </span>
          {isSelected && <Check className="w-4 h-4 text-primary" />}
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Theme Studio</h1>
          <p className="text-muted-foreground mt-1">Personalize your study environment. Your space, your rules.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search themes..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {recentlyUsed.length > 0 && !search && (
        <section>
          <h2 className="text-lg font-semibold mb-4 text-muted-foreground uppercase tracking-wider text-sm">Recently Used</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {recentlyUsed.map((id, i) => {
              const t = ALL_THEMES.find(t => t.id === id);
              if (!t) return null;
              return (
                <motion.div key={`recent-${t.id}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                  <ThemeMiniCard t={t} />
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" /> All Themes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredThemes.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <ThemeMiniCard t={t} />
            </motion.div>
          ))}
          {filteredThemes.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No themes found matching "{search}"
            </div>
          )}
        </div>
      </section>

      <div className="h-px bg-border w-full" />

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-primary" /> Custom Theme Builder <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded ml-2">PRO</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 space-y-8">
                <div>
                  <label className="text-sm font-bold mb-3 block">Accent Color</label>
                  <div className="flex gap-3">
                    {["bg-blue-500", "bg-purple-500", "bg-pink-500", "bg-emerald-500", "bg-orange-500"].map((c, i) => (
                      <div key={i} className={`w-10 h-10 rounded-full ${c} cursor-pointer hover:scale-110 transition-transform border-2 border-background ring-2 ring-transparent hover:ring-muted-foreground`} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold mb-3 block">Layout Style</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["Professional", "Modern", "Minimal", "Fun"].map((l) => (
                      <Button key={l} variant="outline" className="justify-start">
                        <Layout className="w-4 h-4 mr-2" /> {l}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold mb-3 block">Background Texture</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["Solid", "Gradient", "Stars", "Floating Shapes"].map((l) => (
                      <Button key={l} variant="outline" className="justify-start">
                        <Sparkles className="w-4 h-4 mr-2" /> {l}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold mb-3 block">Card Style</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["Flat", "Glassmorphism", "Soft Shadows", "Neon"].map((l) => (
                      <Button key={l} variant="outline" className="justify-start">
                        <Box className="w-4 h-4 mr-2" /> {l}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button className="w-full sm:w-auto" size="lg">Save Custom Theme</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Your Saved Themes</h3>
            <div className="space-y-3">
              {[
                { name: "Galaxy Study", desc: "Dark mode with purple stars" },
                { name: "Dreamland", desc: "Soft pastel gradients" },
                { name: "Sakura", desc: "Pink and white clean UI" },
                { name: "Night Hacker", desc: "Pure black with neon green" }
              ].map((saved, i) => (
                <Card key={i} className="bg-card hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <p className="font-bold text-sm">{saved.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{saved.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function Wand2(props: any) {
  return <Sparkles {...props} />;
}