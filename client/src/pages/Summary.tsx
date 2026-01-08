import { Navigation } from "@/components/Navigation";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Leaf, Droplets } from "lucide-react";

export default function Summary() {
  const insights = [
    {
      time: "Breakfast",
      title: "Light Start",
      desc: "Good protein balance, but low on hydration.",
      status: "neutral"
    },
    {
      time: "Lunch",
      title: "Steady Energy",
      desc: "Excellent fiber intake. No sugar crash expected.",
      status: "good"
    },
    {
      time: "Snack",
      title: "Sugar Spike",
      desc: "Quick energy burst, followed by a likely dip.",
      status: "warn"
    }
  ];

  return (
    <div className="app-frame">
      <Header title="Daily Summary" />
      
      <PageTransition className="px-6 pt-2">
        {/* Date Selector */}
        <div className="flex items-center gap-2 text-muted-foreground mb-8">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">Today, Oct 24</span>
        </div>

        {/* Main Reflection Card */}
        <div className="bg-foreground text-background rounded-3xl p-6 mb-8 shadow-xl shadow-foreground/20">
          <div className="flex items-center gap-2 mb-4 opacity-80">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Overall</span>
          </div>
          <h2 className="text-2xl font-display font-medium leading-snug mb-2">
            Today leaned carb-heavy, but your fiber intake kept things balanced.
          </h2>
          <div className="h-px bg-white/20 my-4" />
          <p className="text-sm opacity-80">
            Try adding more protein to your dinner to support overnight recovery.
          </p>
        </div>

        {/* Stats Row (Abstract, no numbers) */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-secondary rounded-2xl p-5 flex flex-col gap-3">
            <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm text-primary">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Fiber</p>
              <p className="text-xs text-muted-foreground">On track</p>
            </div>
          </div>
          <div className="bg-secondary rounded-2xl p-5 flex flex-col gap-3">
            <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm text-blue-500">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Hydration</p>
              <p className="text-xs text-muted-foreground">Needs attention</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <h3 className="text-lg font-semibold mb-4">Timeline</h3>
        <div className="space-y-4">
          {insights.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full mt-1.5 ${
                  item.status === 'good' ? 'bg-primary' : 
                  item.status === 'warn' ? 'bg-orange-400' : 'bg-gray-300'
                }`} />
                {i !== insights.length - 1 && <div className="w-0.5 flex-1 bg-border my-1" />}
              </div>
              <div className="pb-6">
                <p className="text-xs font-bold text-muted-foreground mb-0.5 uppercase tracking-wide">{item.time}</p>
                <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </PageTransition>
      <Navigation />
    </div>
  );
}
