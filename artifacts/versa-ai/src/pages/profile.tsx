import { motion } from "framer-motion";
import { Flame, Mail, Award, Palette, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePersona } from "@/lib/use-persona";

export default function Profile() {
  const persona = usePersona();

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
              AJ
            </div>
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg border-2 border-background">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold tracking-tight">Alex Johnson</h1>
          <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mt-2">
            <Mail className="w-4 h-4" /> alex.j@example.com
          </div>
          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full font-bold">
              <Flame className="w-5 h-5" /> 12 {persona.streakLabel}
            </div>
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold">
              <Award className="w-5 h-5" /> {persona.levelTitles[7]}
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <Link href="/themes">
            <Button className="gap-2 rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              <Palette className="w-4 h-4" /> Open Theme Studio
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <Card className="bg-card">
          <CardContent className="p-6 space-y-6">
            <h3 className="font-bold text-lg border-b pb-2">Account Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Plan</span>
                <span className="font-bold bg-primary/20 text-primary px-2 py-1 rounded text-xs">PRO</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Member Since</span>
                <span className="font-medium text-sm">August 2023</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Total Study Hours</span>
                <span className="font-medium text-sm">142 hrs</span>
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
                <span className="font-medium text-sm">1,402</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Documents Analyzed</span>
                <span className="font-medium text-sm">84</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Quizzes Completed</span>
                <span className="font-medium text-sm">56</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">View Full Report</Button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}