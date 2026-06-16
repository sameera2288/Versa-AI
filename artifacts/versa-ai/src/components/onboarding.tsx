import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, FileText, Target, Cpu, Upload, Image as ImageIcon, Check, Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/lib/theme-provider";
import { useAuth } from "@/lib/auth-context";

export function Onboarding() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string>("dark");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { setTheme } = useTheme();
  const { register } = useAuth();

  useEffect(() => {
    const onboarded = localStorage.getItem("versa-ai-onboarded");
    if (!onboarded) {
      setIsOpen(true);
    }
  }, []);

  const handleComplete = async () => {
    setError(null);
    if (!name.trim()) { setError("Please enter your name"); return; }
    if (!email.trim()) { setError("Please enter your email"); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }

    setLoading(true);
    try {
      await register(name.trim(), email, password, selectedTheme);
      localStorage.setItem("versa-ai-onboarded", "true");
      localStorage.setItem("versa-ai-name", name.trim());
      setIsOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const vibes = [
    { id: "professional", theme: "theme-professional", emoji: "💼", name: "Professional", desc: "Clean, focused, distraction-free" },
    { id: "space", theme: "theme-space", emoji: "🌌", name: "Space Explorer", desc: "Cosmic ambiance, stars & nebula" },
    { id: "pastel", theme: "theme-pastel", emoji: "🌸", name: "Pastel Dream", desc: "Soft colors, gentle on the eyes" },
    { id: "cyberpunk", theme: "theme-cyberpunk", emoji: "🌃", name: "Cyberpunk", desc: "Neon glow, futuristic vibes" },
    { id: "fun", theme: "theme-fun", emoji: "🎉", name: "Fun & Colorful", desc: "Bright, energetic, motivating" },
  ];

  const needs = [
    { id: "studying", icon: BookOpen, label: "Studying", desc: "Deep focus & comprehension" },
    { id: "revision", icon: FileText, label: "Revision", desc: "Quick review & summaries" },
    { id: "exam", icon: Target, label: "Exam Prep", desc: "Practice tests & quizzes" },
    { id: "flashcards", icon: Cpu, label: "Flashcards", desc: "Active recall & memory" },
    { id: "pdfs", icon: Upload, label: "PDFs", desc: "Upload & analyze docs" },
    { id: "images", icon: ImageIcon, label: "Notes & Images", desc: "Handwritten notes, diagrams" },
  ];

  const toggleNeed = (id: string) => {
    setSelectedNeeds(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]);
  };

  const LogoMark = () => (
    <div className="relative w-16 h-16 flex items-center justify-center animate-logo-pulse rounded-xl mb-6 shadow-xl mx-auto" style={{
      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7))'
    }}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white">
        <path d="M4 6L12 20L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 16H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );

  const selectedVibeData = vibes.find(v => v.id === selectedVibe);

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex flex-col text-center"
            >
              <LogoMark />
              <h1 className="text-4xl font-bold mb-2">Welcome to VersaAI</h1>
              <p className="text-xl text-muted-foreground mb-8">Your AI Study Companion</p>
              
              <h2 className="text-2xl font-semibold mb-6">Choose Your Study Vibe</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 text-left">
                {vibes.map((vibe) => (
                  <div
                    key={vibe.id}
                    onClick={() => {
                      setSelectedVibe(vibe.id);
                      setSelectedTheme(vibe.theme);
                      setTheme(vibe.theme);
                    }}
                    className={`rounded-2xl border-2 p-6 flex flex-col gap-3 cursor-pointer transition-all relative ${
                      selectedVibe === vibe.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {selectedVibe === vibe.id && (
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full p-1">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                    <span className="text-4xl">{vibe.emoji}</span>
                    <div>
                      <h3 className="font-bold text-lg">{vibe.name}</h3>
                      <p className="text-muted-foreground text-sm leading-tight">{vibe.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button size="lg" className="w-full text-lg h-14" disabled={!selectedVibe} onClick={() => setStep(2)}>
                Continue
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex flex-col text-center max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-2">What Do You Need Help With?</h2>
              <p className="text-xl text-muted-foreground mb-8">We'll personalize your experience</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 text-left">
                {needs.map((need) => {
                  const isSelected = selectedNeeds.includes(need.id);
                  return (
                    <div
                      key={need.id}
                      onClick={() => toggleNeed(need.id)}
                      className={`rounded-2xl border-2 p-5 flex flex-col gap-3 cursor-pointer transition-all ${
                        isSelected ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <need.icon className="w-6 h-6" />
                        </div>
                        {isSelected && <Check className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{need.label}</h3>
                        <p className="text-muted-foreground text-sm leading-tight">{need.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Button size="lg" className="w-full text-lg h-14" onClick={() => setStep(3)}>
                Continue
              </Button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex flex-col text-center max-w-md mx-auto"
            >
              <h2 className="text-3xl font-bold mb-2">Create Your Account</h2>
              <p className="text-xl text-muted-foreground mb-8">Your personalized study space awaits</p>
              
              <div className="rounded-2xl border bg-card p-6 mb-6 text-left space-y-4 shadow-sm">
                {selectedVibeData && (
                  <div className="flex items-center gap-3 pb-4 border-b">
                    <span className="text-2xl">{selectedVibeData.emoji}</span>
                    <div>
                      <div className="text-xs text-muted-foreground">Selected Vibe</div>
                      <div className="font-semibold">{selectedVibeData.name}</div>
                    </div>
                  </div>
                )}

                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-12"
                    autoComplete="name"
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12"
                    autoComplete="email"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type={showPw ? "text" : "password"}
                    placeholder="Password (min 8 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    tabIndex={-1}
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {error && (
                  <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {error}
                  </div>
                )}
              </div>
              
              <Button
                size="lg"
                className="w-full text-lg h-14"
                onClick={handleComplete}
                disabled={loading || !name.trim() || !email.trim() || password.length < 8}
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Start Studying →"
                )}
              </Button>

              <p className="mt-4 text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  onClick={() => {
                    localStorage.setItem("versa-ai-onboarded", "true");
                    setIsOpen(false);
                  }}
                  className="text-primary font-medium hover:underline"
                >
                  Sign in
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
