import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Search, Moon, Sun, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const { user } = useAuth();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="h-16 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 shadow-lg flex items-center px-6 sticky top-0 z-10 gap-4">
            <SidebarTrigger className="text-white hover:bg-white/10" />
            
            {/* Search Bar */}
            <div className="flex-1 max-w-md hidden md:flex">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                <Input
                  placeholder="Search inventory, campaigns..."
                  className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 ml-auto">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDark(!isDark)}
                className="rounded-lg text-white hover:bg-white/20"
              >
                {isDark ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>

              {/* Notifications */}
              <Button variant="ghost" size="icon" className="rounded-lg relative text-white hover:bg-white/20">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-red-300 rounded-full" />
              </Button>

              {/* User Avatar */}
              <div className="flex items-center gap-3 pl-3 border-l border-white/20">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                  <p className="text-xs text-blue-100">@{user?.email?.split('@')[0]}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-white/25 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white font-semibold hover:bg-white/35 transition-colors">
                  {(user?.name || 'U')[0].toUpperCase()}
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
