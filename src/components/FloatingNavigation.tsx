import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Zap, User, Info, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const FloatingNavigation = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Zap, label: "Generator", path: "/generator" },
    { icon: Info, label: "About", path: "/about" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div 
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Floating Island Navigation */}
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute w-1 h-1 bg-accent/40 rounded-full",
              "animate-pulse"
            )}
            style={{
              left: `${20 + i * 30}%`,
              top: `${-10 - i * 5}px`,
              animationDelay: `${i * 1000}ms`,
              animationDuration: `${2000 + i * 500}ms`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default FloatingNavigation;