import { motion } from "framer-motion";
import { Upload, ImageIcon, ScanSearch, Wand2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MOCK_IMAGES = [
  { name: "whiteboard_algorithms.jpg", color: "bg-blue-500" },
  { name: "textbook_diagram.png", color: "bg-purple-500" },
  { name: "handwritten_notes.jpg", color: "bg-emerald-500" },
];

export default function ImageStudy() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Image Study</h1>
        <p className="text-muted-foreground mt-1">Snap a photo of the whiteboard or your messy notes. We'll digitize and explain it.</p>
      </div>

      <div className="border-2 border-dashed border-pink-500/30 rounded-2xl p-12 text-center bg-pink-500/5 hover:bg-pink-500/10 transition-colors cursor-pointer group">
        <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-pink-500" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Drop an image here</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Supports JPG, PNG, WEBP. Perfect for diagrams, math equations, and handwritten notes.
        </p>
      </div>

      <div className="grid md:grid-cols-[1fr_2fr] gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Images</h2>
          <div className="space-y-3">
            {MOCK_IMAGES.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:border-primary/50 transition-colors cursor-pointer overflow-hidden group">
                  <div className="flex">
                    <div className={`w-20 h-20 shrink-0 ${img.color} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                       <ImageIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="p-3 flex items-center flex-1">
                      <p className="font-medium text-sm truncate">{img.name}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-pink-500" />
            AI Analysis: Whiteboard Algorithms
          </h2>
          <Card className="bg-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-muted border">
                <ScanSearch className="text-muted-foreground" />
                <span className="text-sm">Extracted Text & Code detected...</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-2">DETECTED CODE</h4>
                  <pre className="p-4 rounded-lg bg-[#0d1117] text-[#e6edf3] text-sm overflow-x-auto border border-border">
                    <code>
{`function quicksort(arr) {
  if (arr.length <= 1) return arr;
  let pivot = arr[0];
  let left = arr.slice(1).filter(x => x < pivot);
  let right = arr.slice(1).filter(x => x >= pivot);
  return [...quicksort(left), pivot, ...quicksort(right)];
}`}
                    </code>
                  </pre>
                </div>
                
                <div>
                  <h4 className="font-bold text-sm text-pink-500 uppercase tracking-wider mb-2">AI EXPLANATION</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This is an implementation of the <strong>Quicksort</strong> algorithm. It works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays, according to whether they are less than or greater than the pivot. The sub-arrays are then sorted recursively.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
