import { motion } from "framer-motion";
import { Check, Palette, Sparkles, Layout, Box } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme-provider";

const PRESET_THEMES = [
  { id: "light", name: "Light", preview: "bg-white border-gray-200", accent: "bg-blue-600" },
  { id: "dark", name: "Dark", preview: "bg-gray-950 border-gray-800", accent: "bg-blue-500" },
  { id: "theme-professional", name: "Professional", preview: "bg-slate-900 border-slate-700", accent: "bg-indigo-500" },
  { id: "theme-pastel", name: "Pastel", preview: "bg-pink-50 border-pink-200", accent: "bg-pink-400" },
  { id: "theme-space", name: "Space", preview: "bg-indigo-950 border-indigo-800", accent: "bg-purple-500" },
  // Fake ones for visual
  { id: "fake-cyber", name: "Cyberpunk", preview: "bg-yellow-400 border-yellow-500", accent: "bg-cyan-500" },
  { id: "fake-dreamy", name: "Dreamy", preview: "bg-sky-100 border-sky-200", accent: "bg-sky-400" },
  { id: "fake-nature", name: "Nature", preview: "bg-stone-900 border-stone-800", accent: "bg-emerald-500" },
  { id: "fake-glass", name: "Glass", preview: "bg-gray-100/50 backdrop-blur", accent: "bg-zinc-800" },
  { id: "fake-cute", name: "Cute", preview: "bg-rose-50 border-rose-100", accent: "bg-rose-400" },
  { id: "fake-fun", name: "Fun", preview: "bg-orange-100 border-orange-200", accent: "bg-orange-500" },
];

export default function ThemeStudio() {
  const { theme, setTheme } = useTheme();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Theme Studio</h1>
        <p className="text-muted-foreground mt-1">Personalize your study environment. Your space, your rules.</p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" /> Quick Presets
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {PRESET_THEMES.map((t, i) => {
            const isSelected = theme === t.id;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <div 
                  onClick={() => {
                    // Only apply real themes
                    if (!t.id.startsWith("fake")) setTheme(t.id);
                  }}
                  className={`relative p-3 rounded-xl border-2 cursor-pointer transition-all hover:-translate-y-1 ${
                    isSelected ? "border-primary shadow-md ring-2 ring-primary/20" : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className={`w-full h-16 rounded-lg border flex items-center justify-center overflow-hidden ${t.preview}`}>
                    <div className={`w-8 h-8 rounded-full ${t.accent} shadow-sm`} />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-medium">{t.name}</span>
                    {isSelected && <Check className="w-4 h-4 text-primary" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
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
                {/* Accent Color */}
                <div>
                  <label className="text-sm font-bold mb-3 block">Accent Color</label>
                  <div className="flex gap-3">
                    {["bg-blue-500", "bg-purple-500", "bg-pink-500", "bg-emerald-500", "bg-orange-500"].map((c, i) => (
                      <div key={i} className={`w-10 h-10 rounded-full ${c} cursor-pointer hover:scale-110 transition-transform border-2 border-background ring-2 ring-transparent hover:ring-muted-foreground`} />
                    ))}
                  </div>
                </div>

                {/* Layout Style */}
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

                {/* Background Texture */}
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

                {/* Card Style */}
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

// Need Wand2 icon, just doing a local component wrapper to avoid importing it repeatedly
function Wand2(props: any) {
  return <Sparkles {...props} />;
}
