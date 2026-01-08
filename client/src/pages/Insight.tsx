import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Check, Share2, Info } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { Navigation } from "@/components/Navigation";

export default function Insight() {
  const [, setLocation] = useLocation();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem("lastScan");
    if (cached) {
      setData(JSON.parse(cached));
    } else {
      // Fallback if accessed directly
      setData({
        headline: "This meal brings steady energy",
        explanation: "The fiber content balances the sugars naturally, preventing a crash later.",
        suggestion: "Perfect for a busy afternoon.",
        mood: "calm"
      });
    }
  }, []);

  if (!data) return null;

  return (
    <div className="app-frame bg-background">
      {/* Custom Header for Insight */}
      <div className="px-6 pt-6 pb-2 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
        <button 
          onClick={() => setLocation("/")}
          className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <PageTransition className="px-6 pt-4">
        {/* Context Label */}
        <div className="flex items-center gap-2 mb-6">
          <span className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
            Lunch • 12:30 PM
          </span>
          <span className="px-3 py-1 rounded-full bg-green-50 text-xs font-medium text-primary">
            Balanced
          </span>
        </div>

        {/* Hero Image Mock */}
        <div className="w-full h-48 bg-secondary rounded-3xl mb-8 overflow-hidden relative">
          {/* Using unsplash with comment for fallback */}
          {/* Healthy salad bowl lunch */}
          <img 
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80" 
            alt="Scanned Food" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>

        {/* Core Insight */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold leading-tight text-foreground mb-4">
            {data.headline}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {data.explanation}
          </p>
        </motion.div>

        {/* Suggestion Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-accent/30 border border-accent rounded-2xl p-6 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Info className="w-24 h-24 text-accent-foreground" />
          </div>
          <h3 className="text-accent-foreground font-semibold mb-2 relative z-10">Why this works</h3>
          <p className="text-accent-foreground/80 text-sm leading-relaxed relative z-10">
            {data.suggestion} Unlike processed sugars, complex carbs release energy slowly over 3-4 hours.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-foreground text-background py-4 rounded-xl font-semibold shadow-lg shadow-black/5 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <Check className="w-5 h-5" />
            Log to Daily Summary
          </button>
          <button 
            onClick={() => setLocation("/")}
            className="w-full bg-transparent text-muted-foreground py-4 rounded-xl font-medium hover:text-foreground transition-colors"
          >
            Scan something else
          </button>
        </div>
        
        <div className="h-8" /> {/* Spacing for nav */}
      </PageTransition>
      
      <Navigation />
    </div>
  );
}
