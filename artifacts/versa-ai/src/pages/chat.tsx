import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Copy, BookOpen, Cpu, FileText, Target, Sparkles, Plus, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { usePersona } from "@/lib/use-persona";

const INITIAL_MESSAGES: Array<{id: number, role: "user" | "ai", content: string}> = [];

const MOCK_RESPONSES = [
  "Great question! Let me break that down for you. Recursion is a programming technique where a function calls itself to solve smaller versions of the same problem. Think of it like Russian nesting dolls — each doll contains a smaller version of itself until you reach the smallest one.",
  "I've analyzed your question. Here's what you need to know: The key concept here involves understanding the fundamental principles. Let me walk you through it step by step...",
  "Excellent! Based on your study history, this connects to topics you've been exploring. The answer involves three main components: first, understanding the basics; second, applying the concept; and third, testing your knowledge with practice problems."
];

export default function Chat() {
  const persona = usePersona();
  const [messages, setMessages] = useState<Array<{id: number, role: "user"|"ai", content: string}>>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mockResponseIndex = useRef(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const SUGGESTIONS = [
    { icon: BookOpen, title: persona.suggestedPrompts[0].title, subtitle: persona.suggestedPrompts[0].subtitle },
    { icon: Cpu, title: persona.suggestedPrompts[1].title, subtitle: persona.suggestedPrompts[1].subtitle },
    { icon: FileText, title: persona.suggestedPrompts[2].title, subtitle: persona.suggestedPrompts[2].subtitle },
    { icon: Target, title: persona.suggestedPrompts[3].title, subtitle: persona.suggestedPrompts[3].subtitle },
    { icon: Sparkles, title: persona.suggestedPrompts[4].title, subtitle: persona.suggestedPrompts[4].subtitle }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const handleSendPrompt = (promptText: string) => {
    if (isTyping) return;
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    
    setMessages(prev => [...prev, { id: Date.now(), role: "user", content: promptText }]);
    setIsTyping(true);
    
    setTimeout(() => {
      const responseText = MOCK_RESPONSES[mockResponseIndex.current];
      mockResponseIndex.current = (mockResponseIndex.current + 1) % MOCK_RESPONSES.length;
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: "ai", 
        content: responseText 
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;
    handleSendPrompt(input.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const LogoMark = () => (
    <div className="relative w-16 h-16 flex items-center justify-center animate-logo-pulse rounded-xl mx-auto mb-6" style={{
      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7))'
    }}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white">
        <path d="M4 6L12 20L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 16H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-[calc(100vh-8rem)] bg-background overflow-hidden relative"
    >
      {messages.length > 0 && (
        <div className="hidden lg:flex w-64 border-r flex-col bg-muted/10 rounded-l-xl">
          <div className="p-4 flex items-center justify-between border-b">
            <span className="font-semibold text-sm">{persona.nav.chat}</span>
            <Button variant="outline" size="sm" onClick={() => setMessages([])} className="h-8 text-xs gap-1">
              <Plus className="w-3 h-3" /> New
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            <div className="p-2.5 text-sm bg-primary/10 text-primary rounded-lg cursor-pointer font-medium truncate">
              Recursion Explained
            </div>
            <div className="p-2.5 text-sm text-muted-foreground hover:bg-muted/50 rounded-lg cursor-pointer transition-colors truncate">
              Physics Chapter 3
            </div>
            <div className="p-2.5 text-sm text-muted-foreground hover:bg-muted/50 rounded-lg cursor-pointer transition-colors truncate">
              History Essay Ideas
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col relative w-full rounded-r-xl border border-l-0 border-transparent shadow-sm bg-card/30">
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto px-4">
              <LogoMark />
              <h1 className="text-3xl font-bold text-center mb-2">{persona.chatEmptyHeadline}</h1>
              <p className="text-muted-foreground text-center mb-10">{persona.chatEmptySubtext}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                {SUGGESTIONS.map((s, i) => (
                  <div 
                    key={i} 
                    onClick={() => handleSendPrompt(s.title)}
                    className="rounded-xl border bg-card/50 p-4 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all flex flex-col gap-2 group"
                  >
                    <s.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <div>
                      <h3 className="font-semibold text-sm">{s.title}</h3>
                      <p className="text-xs text-muted-foreground">{s.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full pb-4">
              {messages.map((msg, i) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 mb-6 w-full group ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "ai" && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-auto bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-sm" title={persona.aiName} aria-label={persona.aiName}>
                      <span className="font-bold text-sm">V</span>
                    </div>
                  )}
                  
                  <div className={`flex flex-col ${msg.role === "user" ? "items-end max-w-[75%]" : "items-start max-w-[80%]"}`}>
                    {msg.role === "ai" && (
                      <span className="text-[10px] text-muted-foreground font-medium mb-1 ml-2">{persona.aiName}</span>
                    )}
                    <div className={`p-4 text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                      msg.role === "user" 
                        ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm" 
                        : "bg-card border rounded-2xl rounded-tl-sm"
                    }`}>
                      {msg.content}
                    </div>
                    {msg.role === "ai" && (
                      <div className="flex gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity pl-2">
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md">
                          <Copy className="w-3 h-3 text-muted-foreground" />
                        </Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 mb-6 justify-start"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-auto bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-sm" title={persona.aiName} aria-label={persona.aiName}>
                    <span className="font-bold text-sm">V</span>
                  </div>
                  <div className={`flex flex-col items-start max-w-[80%]`}>
                    <span className="text-[10px] text-muted-foreground font-medium mb-1 ml-2">{persona.aiName}</span>
                    <div className="bg-card border rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center px-4 py-4 h-[44px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground dot-1"/>
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground dot-2"/>
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground dot-3"/>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="p-4 bg-background/80 backdrop-blur-md border-t pt-4">
          <div className="max-w-3xl mx-auto w-full">
            {messages.length > 0 && (
              <div className="flex overflow-x-auto pb-3 gap-2 hide-scrollbar">
                {SUGGESTIONS.map(s => (
                  <button 
                    key={s.title}
                    onClick={() => handleSendPrompt(s.title)}
                    className="text-xs px-3 py-1.5 rounded-full border bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap shrink-0"
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            )}
            
            <form onSubmit={handleSend} className="relative">
              <div className="bg-card border-2 border-border focus-within:border-primary/50 rounded-2xl shadow-lg p-2 transition-colors flex items-end">
                <Button 
                  type="button"
                  variant="ghost" 
                  size="icon" 
                  className="shrink-0 text-muted-foreground hover:text-foreground h-10 w-10 rounded-xl mb-0.5"
                >
                  <Paperclip className="w-5 h-5" />
                </Button>
                
                <Textarea 
                  ref={textareaRef}
                  value={input}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  placeholder={persona.chatPlaceholder}
                  className="min-h-[44px] max-h-[200px] border-0 focus-visible:ring-0 resize-none px-3 py-3 bg-transparent shadow-none"
                  rows={1}
                />
                
                <Button 
                  type="submit" 
                  size="icon" 
                  className="shrink-0 h-10 w-10 rounded-xl mb-0.5 bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={!input.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
            <div className="text-center mt-2">
              <span className="text-[10px] text-muted-foreground">AI can make mistakes. Consider verifying important information.</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}