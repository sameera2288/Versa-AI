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
  Monitor
} from "lucide-react";
import { useTheme } from "@/lib/theme-provider";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chat", label: "AI Chat", icon: MessageSquare },
  { href: "/pdf", label: "PDF Study", icon: FileText },
  { href: "/image", label: "Image Study", icon: ImageIcon },
  { href: "/quiz", label: "Quiz Generator", icon: HelpCircle },
  { href: "/flashcards", label: "Flashcards", icon: BookOpen },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/themes", label: "Theme Studio", icon: Palette },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  const themes = ["light", "dark", "theme-professional", "theme-pastel", "theme-space"];
  
  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-sidebar border-sidebar-border z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 font-bold text-2xl text-primary tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              V
            </div>
            VersaAI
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

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 z-10">
          <div className="md:hidden flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs">
              V
            </div>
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

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden h-16 border-t bg-card flex items-center justify-around px-2 z-20">
          {navItems.slice(0, 5).map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex flex-col items-center justify-center w-14 h-14 rounded-lg ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5 mb-1" />
                  <span className="text-[10px] truncate w-full text-center">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
