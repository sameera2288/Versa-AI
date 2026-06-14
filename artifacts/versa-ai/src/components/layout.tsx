import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Image as ImageIcon,
  HelpCircle,
  BookOpen,
  User,
  Palette,
  Monitor,
  Grid
} from "lucide-react";
import { useTheme } from "@/lib/theme-provider";
import { Button } from "@/components/ui/button";
import { FloatingAIButton } from "@/components/floating-ai-button";
import { SpaceBackground } from "@/components/space-background";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { usePersona } from "@/lib/use-persona";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const persona = usePersona();

  const themes = ["light", "dark", "theme-professional", "theme-pastel", "theme-space"];
  
  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const navItems = [
    { href: "/", label: persona.nav.dashboard, icon: LayoutDashboard },
    { href: "/chat", label: persona.nav.chat, icon: MessageSquare },
    { href: "/pdf", label: persona.nav.pdf, icon: FileText },
    { href: "/image", label: persona.nav.image, icon: ImageIcon },
    { href: "/quiz", label: persona.nav.quiz, icon: HelpCircle },
    { href: "/flashcards", label: persona.nav.flashcards, icon: BookOpen },
    { href: "/profile", label: persona.nav.profile, icon: User },
    { href: "/themes", label: persona.nav.themes, icon: Palette },
  ];

  const LogoMark = () => (
    <div className="relative w-8 h-8 flex items-center justify-center animate-logo-pulse rounded hover:scale-105 transition-transform" style={{
      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7))'
    }}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white">
        <path d="M4 6L12 20L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 16H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );

  return (
    <div className="relative flex h-screen w-full bg-background overflow-hidden">
      <SpaceBackground />
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-sidebar border-sidebar-border z-20">
        <div className="p-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
              <LogoMark />
              <span className="text-primary">VersaAI</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5 font-normal tracking-normal">{persona.appTagline}</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="block">
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-semibold">
              AJ
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate text-foreground">Alex Johnson</p>
              <p className="text-xs text-muted-foreground truncate">Student</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        {/* Top Navbar */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 z-10">
          <div className="md:hidden flex items-center gap-2 font-bold text-xl text-primary">
            VersaAI
          </div>
          <div className="hidden md:block" />
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={cycleTheme} className="text-muted-foreground hover:text-foreground">
              <Monitor className="w-5 h-5" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-semibold md:hidden">
              AJ
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
        
        <FloatingAIButton />

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden h-16 border-t bg-card flex items-center justify-around px-2 z-20">
          {navItems.slice(0, 4).map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex flex-col items-center justify-center w-14 h-14 rounded-lg transition-colors relative ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && <div className="absolute top-1 w-1 h-1 rounded-full bg-primary" />}
                  <item.icon className="w-5 h-5 mb-1" />
                  <span className="text-[10px] truncate w-full text-center">{item.label}</span>
                </div>
              </Link>
            );
          })}
          
          <Sheet>
            <SheetTrigger asChild>
              <div className="flex flex-col items-center justify-center w-14 h-14 rounded-lg text-muted-foreground transition-colors cursor-pointer hover:text-foreground">
                <Grid className="w-5 h-5 mb-1" />
                <span className="text-[10px] truncate w-full text-center">More</span>
              </div>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[300px]">
              <SheetHeader>
                <SheetTitle>More Menu</SheetTitle>
              </SheetHeader>
              <div className="grid grid-cols-2 gap-4 mt-6">
                {navItems.slice(4).map((item) => (
                  <Link key={item.href} href={item.href}>
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl border bg-card hover:bg-muted transition-colors">
                      <item.icon className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </div>
  );
}