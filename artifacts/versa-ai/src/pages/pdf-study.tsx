import { motion } from "framer-motion";
import { Upload, FileText, CheckCircle2, File } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MOCK_FILES = [
  { name: "Biology_Ch4_Photosynthesis.pdf", size: "2.4 MB", date: "Today" },
  { name: "History_WW2_Timeline.pdf", size: "1.1 MB", date: "Yesterday" },
  { name: "Math_Formulas_CheatSheet.pdf", size: "850 KB", date: "3 days ago" },
];

export default function PdfStudy() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight">PDF Study</h1>
        <p className="text-muted-foreground mt-1">Upload your notes or textbooks. We'll summarize and generate quizzes.</p>
      </div>

      <div className="border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Click or drag PDF to upload</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          VersaAI will automatically process your document, extract key concepts, and prepare study materials.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Uploads</h2>
          <div className="space-y-3">
            {MOCK_FILES.map((file, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                      <File className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-medium truncate text-sm">{file.name}</p>
                      <div className="flex gap-2 text-xs text-muted-foreground mt-1">
                        <span>{file.size}</span>
                        <span>•</span>
                        <span>{file.date}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            AI Summary Preview
          </h2>
          <Card className="bg-muted/50 border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-lg">Biology_Ch4_Photosynthesis.pdf</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Photosynthesis occurs in the chloroplasts of plant cells.</p>
                <p>• The light-dependent reactions convert light energy into chemical energy (ATP and NADPH).</p>
                <p>• The Calvin cycle uses ATP and NADPH to convert CO2 into sugar.</p>
                <p>• Key equation: 6CO2 + 6H2O + Light → C6H12O6 + 6O2</p>
              </div>
              <div className="pt-4 flex gap-2">
                <Button size="sm" variant="secondary" className="w-full">Chat about this</Button>
                <Button size="sm" className="w-full">Create Flashcards</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
