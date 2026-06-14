import { useState, useEffect } from "react";
import { Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePersona } from "@/lib/use-persona";

export function FloatingAIButton() {
  const persona = usePersona();
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  
  useEffect(() => {
    setMessages([
      { role: "user", content: "What's the best way to study for exams?" },
      { role: "ai", content: `${persona.aiName}: Great question! Here are 3 proven strategies: 1) Spaced repetition — review at increasing intervals. 2) Active recall — test yourself. 3) The Feynman technique — explain in simple terms.` }
    ]);
  }, [persona.aiName]);

  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: "user", content: input }]);
    setInput("");
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "That's a great question! I'm analyzing your study materials to give you a personalized answer. Based on your recent activity, I recommend focusing on your flashcard deck." 
      }]);
    }, 800);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button 
          className="fixed bottom-[88px] right-4 md:bottom-6 md:right-6 z-50 rounded-full px-4 py-3 flex items-center gap-2 text-white shadow-[0_0_20px_hsl(var(--primary)/_0.5)] animate-float hover:scale-105 transition-all"
          style={{ background: 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary) / 0.8))' }}
        >
          <Sparkles className="w-5 h-5" />
          <span className="hidden md:inline font-medium">{persona.floatingButtonText}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> {persona.aiName}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-4">
          <ScrollArea className="h-64 pr-4">
            <div className="flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`p-3 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground self-end' : 'bg-muted self-start'}`}>
                  {msg.content}
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="flex gap-2">
            <Input 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={persona.chatPlaceholder}
            />
            <Button size="icon" onClick={handleSend}><Send className="w-4 h-4" /></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}