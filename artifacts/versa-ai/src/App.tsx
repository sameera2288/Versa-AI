import { useState } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-provider";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import Layout from "@/components/layout";
import { Onboarding } from "@/components/onboarding";
import AuthPage from "@/pages/auth";

import Dashboard from "@/pages/dashboard";
import Chat from "@/pages/chat";
import PdfStudy from "@/pages/pdf-study";
import ImageStudy from "@/pages/image-study";
import QuizGenerator from "@/pages/quiz-generator";
import Flashcards from "@/pages/flashcards";
import Profile from "@/pages/profile";
import ThemeStudio from "@/pages/theme-studio";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/chat" component={Chat} />
      <Route path="/pdf" component={PdfStudy} />
      <Route path="/image" component={ImageStudy} />
      <Route path="/quiz" component={QuizGenerator} />
      <Route path="/flashcards" component={Flashcards} />
      <Route path="/profile" component={Profile} />
      <Route path="/themes" component={ThemeStudio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppShell() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [isGuest, setIsGuest] = useState(false);
  const hasOnboarded = !!localStorage.getItem("versa-ai-onboarded");

  const returnToHome = () => {
    if (!import.meta.env.DEV) return;
    setLocation("/");
    setIsGuest(true);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated && !(import.meta.env.DEV && isGuest)) {
    if (!import.meta.env.DEV && !hasOnboarded) {
      return <Onboarding />;
    }
    return <AuthPage onReturnToHome={returnToHome} />;
  }

  return (
    <Layout>
      <Router />
    </Layout>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="versa-ai-theme">
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <TooltipProvider>
              <AppShell />
              <Toaster />
            </TooltipProvider>
          </AuthProvider>
        </WouterRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
