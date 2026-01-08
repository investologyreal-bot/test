import { Link, useLocation } from "wouter";
import { Home, PieChart, User } from "lucide-react";
import { motion } from "framer-motion";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Scan" },
    { path: "/summary", icon: PieChart, label: "Daily" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-lg border-t border-border/40 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-between items-center h-16">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path} className="flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer group">
              <div className="relative p-1.5">
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-secondary rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <item.icon 
                  className={`w-6 h-6 relative z-10 transition-colors duration-200 ${
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground/70"
                  }`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-200 ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
