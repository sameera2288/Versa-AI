import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const DECK = [
  { id: 1, front: "What is a Closure in JavaScript?", back: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment)." },
  { id: 2, front: "Define 'Polymorphism' in OOP", back: "The ability of different objects to respond to the same method call in their own specific way." },
  { id: 3, front: "What is the event loop?", back: "The mechanism that JavaScript uses to handle asynchronous operations, by continually checking the call stack and callback queue." },
  { id: 4, front: "Difference between SQL and NoSQL?", back: "SQL is relational with structured schemas (tables). NoSQL is non-relational, flexible, and document/key-value oriented." },
  { id: 5, front: "What is a Promise?", back: "An object representing the eventual completion or failure of an asynchronous operation." },
  { id: 6, front: "What does ACID stand for?", back: "Atomicity, Consistency, Isolation, Durability. Properties guaranteeing database transaction reliability." },
  { id: 7, front: "Big O: Hash Table Lookup", back: "Average case: O(1). Worst case: O(n) due to collisions." },
  { id: 8, front: "What is Git rebase?", back: "A Git command that moves or combines a sequence of commits to a new base commit." },
];

export default function Flashcards() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const card = DECK[currentIdx];
  const progress = ((currentIdx + 1) / DECK.length) * 100;

  const handleNext = () => {
    if (currentIdx < DECK.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIdx(c => c + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIdx(c => c - 1), 150);
    }
  };

  const toggleFlip = () => setIsFlipped(!isFlipped);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto h-[calc(100vh-10rem)] flex flex-col"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-2">CS Fundamentals Deck</h1>
        <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
          <span className="text-sm font-bold text-muted-foreground min-w-[4rem]">
            {currentIdx + 1} / {DECK.length}
          </span>
          <Progress value={progress} className="h-2 flex-1" />
        </div>
      </div>

      <div className="flex-1 relative perspective-1000 w-full max-w-2xl mx-auto cursor-pointer" onClick={toggleFlip}>
        <motion.div
          className="w-full h-full relative transform-style-3d transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-card border-2 shadow-xl rounded-3xl flex flex-col items-center justify-center p-8 text-center hover:border-primary/50 transition-colors">
            <div className="absolute top-6 left-6 text-sm font-bold text-primary/50 uppercase tracking-widest">Question</div>
            <h2 className="text-3xl lg:text-4xl font-semibold leading-tight">{card.front}</h2>
            <div className="absolute bottom-6 text-sm text-muted-foreground flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Click to flip
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-primary/5 border-2 border-primary/30 shadow-xl rounded-3xl flex flex-col items-center justify-center p-8 text-center">
            <div className="absolute top-6 left-6 text-sm font-bold text-primary uppercase tracking-widest">Answer</div>
            <p className="text-2xl lg:text-3xl leading-relaxed font-medium">{card.back}</p>
            <div className="absolute bottom-6 text-sm text-muted-foreground flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Click to flip back
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 flex justify-center items-center gap-6">
        <Button 
          variant="outline" 
          size="lg" 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          disabled={currentIdx === 0}
          className="w-32 rounded-full"
        >
          <ChevronLeft className="w-5 h-5 mr-2" /> Prev
        </Button>
        <Button 
          size="lg" 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          disabled={currentIdx === DECK.length - 1}
          className="w-32 rounded-full"
        >
          Next <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}
