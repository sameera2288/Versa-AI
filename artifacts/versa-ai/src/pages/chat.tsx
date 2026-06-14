import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const INITIAL_MESSAGES = [
  { id: 1, role: "user", content: "Can you explain recursion to me like I'm 5?" },
  { id: 2, role: "ai", content: "Imagine you have a big box that is locked, and the key is inside another box, which might be inside another box. \n\nRecursion is like opening the first box, finding another box inside, and deciding to use the exact same 'box-opening' strategy on the new box. You keep doing this over and over until you finally find the key! \n\nIn programming, it's a function that calls itself until it reaches a stopping point (called the base case)." },
];

const SUGGESTIONS = [
  "Explain recursion simply",
  "Summarize my notes",
  "Help me prepare for exams",
  "Generate a quiz"
];

export default function Chat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { id: Date.now(), role: "user", content: input }]);
    setInput("");
    
    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: "ai", 
        content: "I'd be happy to help with that! However, I'm currently operating in demo mode. Try exploring the other features in the sidebar!" 
      }]);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-[calc(100vh-8rem)] bg-card border rounded-xl overflow-hidden shadow-sm"
    >
      {/* History Sidebar (Hidden on mobile) */}
      <div className="hidden lg:flex w-64 border-r flex-col bg-muted/20">
        <div className="p-4 font-semibold text-sm border-b">Chat History</div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          <div className="p-2 text-sm bg-primary/10 text-primary rounded-md cursor-pointer font-medium">
            Recursion Explained
          </div>
          <div className="p-2 text-sm text-muted-foreground hover:bg-muted rounded-md cursor-pointer transition-colors">
            Physics Chapter 3 Notes
          </div>
          <div className="p-2 text-sm text-muted-foreground hover:bg-muted rounded-md cursor-pointer transition-colors">
            History Essay Ideas
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 max-w-3xl ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-blue-600 text-white"
              }`}>
                {msg.role === "user" ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground rounded-tr-sm" 
                  : "bg-muted rounded-tl-sm border"
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-4 bg-background border-t">
          {messages.length === 2 && (
            <div className="flex flex-wrap gap-2 mb-4 justify-center">
              {SUGGESTIONS.map(s => (
                <button 
                  key={s}
                  onClick={() => setInput(s)}
                  className="text-xs px-3 py-1.5 rounded-full border bg-card hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          
          <form onSubmit={handleSend} className="max-w-3xl mx-auto flex gap-2 relative">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask VersaAI anything..." 
              className="pr-12 py-6 rounded-xl bg-card border-muted-foreground/20 focus-visible:ring-primary/50 shadow-sm"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="absolute right-1.5 top-1.5 h-9 w-9 rounded-lg"
              disabled={!input.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
