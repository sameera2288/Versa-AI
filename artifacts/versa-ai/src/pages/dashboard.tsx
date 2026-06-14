import { motion } from "framer-motion";
import { Flame, MessageSquare, FileText, Image as ImageIcon, HelpCircle, BookOpen, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const stats = [
  { label: "Messages Used", value: "47", icon: MessageSquare, color: "text-blue-500" },
  { label: "PDFs Uploaded", value: "8", icon: FileText, color: "text-purple-500" },
  { label: "Images Analyzed", value: "15", icon: ImageIcon, color: "text-pink-500" },
  { label: "Quizzes Gen", value: "23", icon: HelpCircle, color: "text-amber-500" },
  { label: "Flashcards", value: "142", icon: BookOpen, color: "text-green-500" },
];

const activities = [
  { id: 1, title: "Generated Quiz: Recursion Basics", time: "2 hours ago", icon: HelpCircle },
  { id: 2, title: "Chat: Big O Notation", time: "4 hours ago", icon: MessageSquare },
  { id: 3, title: "Uploaded PDF: Chapter 4 - Trees", time: "Yesterday", icon: FileText },
  { id: 4, title: "Created Flashcards: Algorithms", time: "Yesterday", icon: BookOpen },
  { id: 5, title: "Analyzed Image: Whiteboard Notes", time: "2 days ago", icon: ImageIcon },
];

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex</h1>
          <p className="text-muted-foreground mt-1">Ready to crush your study goals today?</p>
        </div>
        <div className="flex items-center gap-3 bg-card px-4 py-2 rounded-xl border shadow-sm">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <div className="text-sm font-bold">12 Day Streak!</div>
            <div className="text-xs text-muted-foreground">Keep it up</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover-elevate transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4 px-4 space-y-0">
                <CardTitle className="text-xs font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/chat" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2 items-center justify-center bg-card hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all">
                <MessageSquare className="w-6 h-6" />
                <span>Ask AI Tutor</span>
              </Button>
            </Link>
            <Link href="/quiz" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2 items-center justify-center bg-card hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all">
                <HelpCircle className="w-6 h-6" />
                <span>Generate Quiz</span>
              </Button>
            </Link>
            <Link href="/pdf" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2 items-center justify-center bg-card hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all">
                <FileText className="w-6 h-6" />
                <span>Upload PDF</span>
              </Button>
            </Link>
            <Link href="/flashcards" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2 items-center justify-center bg-card hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all">
                <BookOpen className="w-6 h-6" />
                <span>Review Cards</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Recent Activity</h2>
          <Card className="border-0 shadow-none bg-transparent">
            <CardContent className="p-0 space-y-4">
              {activities.map((activity, i) => (
                <motion.div 
                  key={activity.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-lg bg-card border"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <activity.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
