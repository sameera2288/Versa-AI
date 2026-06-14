import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-provider";
import Layout from "@/components/layout";
import { Onboarding } from "@/components/onboarding";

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

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="versa-ai-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Onboarding />
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Layout>
              <Router />
            </Layout>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
