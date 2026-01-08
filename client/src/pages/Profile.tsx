import { Navigation } from "@/components/Navigation";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { Settings, Bell, Heart, Shield, LogOut, ChevronRight } from "lucide-react";

function ProfileItem({ icon: Icon, label, value }: { icon: any, label: string, value?: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 bg-card hover:bg-secondary/50 transition-colors border-b border-border last:border-0 group">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground group-hover:bg-white transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-medium text-foreground">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-muted-foreground">{value}</span>}
        <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
      </div>
    </button>
  );
}

export default function Profile() {
  return (
    <div className="app-frame">
      <Header title="Profile" />
      
      <PageTransition className="px-6 pt-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary/20 to-accent flex items-center justify-center text-2xl font-bold text-primary border-4 border-white shadow-sm">
            JD
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">John Doe</h2>
            <p className="text-sm text-muted-foreground">Premium Member</p>
          </div>
        </div>

        {/* Section: Preferences */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 ml-2">Preferences</h3>
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <ProfileItem icon={Heart} label="Dietary Goals" value="Balanced Energy" />
            <ProfileItem icon={Bell} label="Notifications" value="Daily Summary" />
            <ProfileItem icon={Settings} label="App Settings" />
          </div>
        </div>

        {/* Section: Support */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 ml-2">Support</h3>
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <ProfileItem icon={Shield} label="Privacy Policy" />
            <button className="w-full flex items-center gap-4 p-4 text-destructive hover:bg-destructive/5 transition-colors">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <LogOut className="w-5 h-5" />
              </div>
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground/50 pb-8">
          BiteWise v1.0.2 (Prototype)
        </div>

      </PageTransition>
      <Navigation />
    </div>
  );
}
