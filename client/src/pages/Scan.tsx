import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { Camera, Image as ImageIcon, Zap, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { useAnalyzeFood } from "@/hooks/use-feedback";
import { Navigation } from "@/components/Navigation";

export default function Scan() {
  const [isScanning, setIsScanning] = useState(false);
  const [, setLocation] = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: analyze, isPending } = useAnalyzeFood();

  const handleScan = () => {
    setIsScanning(true);
    analyze(null, {
      onSuccess: (data) => {
        // Pass data via state location or context in a real app
        // For prototype, we'll store in sessionStorage
        sessionStorage.setItem("lastScan", JSON.stringify(data));
        setLocation("/insight");
      }
    });
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleScan();
    }
  };

  return (
    <div className="app-frame relative">
      <Header showLogo />
      
      <PageTransition className="px-6 flex flex-col h-full">
        <div className="mt-6 mb-8">
          <h2 className="text-3xl font-display font-semibold text-foreground mb-2">
            What's on your<br />plate today?
          </h2>
          <p className="text-muted-foreground text-lg">
            Scan your meal to understand how it affects your mood and energy.
          </p>
        </div>

        {/* Camera Viewfinder Mock */}
        <div className="relative flex-1 bg-secondary rounded-3xl overflow-hidden mb-8 shadow-inner flex flex-col items-center justify-center group cursor-pointer" onClick={handleScan}>
          <div className="absolute inset-0 border-[3px] border-dashed border-muted-foreground/20 rounded-3xl m-4 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {isPending ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="relative w-20 h-20">
                  <motion.div 
                    className="absolute inset-0 border-4 border-primary/30 rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
                </div>
                <p className="text-primary font-medium animate-pulse">Analyzing...</p>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 transition-transform group-hover:scale-105 duration-300"
              >
                <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center shadow-lg shadow-black/5">
                  <Camera className="w-8 h-8 text-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">Tap to Scan</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scanner Overlay Animation */}
          {isPending && (
             <motion.div 
               className="absolute top-0 left-0 right-0 h-1 bg-primary/50 shadow-[0_0_20px_rgba(63,166,116,0.5)]"
               animate={{ top: ["0%", "100%", "0%"] }}
               transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
             />
          )}
        </div>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={handleScan}
            disabled={isPending}
            className="flex-1 bg-foreground text-background h-14 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-black/10 active:scale-95 transition-all disabled:opacity-70"
          >
            <Camera className="w-5 h-5" />
            Scan Food
          </button>
          
          <button 
            onClick={handleFileClick}
            disabled={isPending}
            className="bg-secondary text-foreground h-14 w-14 rounded-2xl flex items-center justify-center active:scale-95 transition-all hover:bg-secondary/80"
          >
            <ImageIcon className="w-5 h-5" />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
        </div>

        {/* Quick Tips */}
        <div className="mt-auto pb-4">
          <div className="bg-accent/50 rounded-2xl p-4 flex items-start gap-3">
            <div className="bg-background rounded-full p-2 shadow-sm mt-0.5">
              <Zap className="w-4 h-4 text-primary" fill="currentColor" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-0.5 text-foreground">Did you know?</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Foods rich in fiber can help stabilize blood sugar, keeping your energy steady throughout the afternoon.
              </p>
            </div>
          </div>
        </div>
      </PageTransition>

      <Navigation />
    </div>
  );
}
