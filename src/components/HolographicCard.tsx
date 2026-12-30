import { ReactNode, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface HolographicCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent";
  interactive?: boolean;
  onClick?: () => void;
}

const HolographicCard = ({ 
  children, 
  title, 
  className = "", 
  glowColor = "primary",
  interactive = false,
  onClick 
}: HolographicCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const glowClasses = {
    primary: "shadow-glow border-primary/30 hover:border-primary/50",
    secondary: "shadow-glow-secondary border-secondary/30 hover:border-secondary/50", 
    accent: "shadow-glow-accent border-accent/30 hover:border-accent/50"
  };

  return (
    <Card
      className={cn(
        // Base holographic styling
        "relative backdrop-blur-[12px] bg-gradient-card border-glass-border",
        "transition-all duration-500 ease-out",
        // Glow effects
        glowClasses[glowColor],
        // Interactive effects
        interactive && "cursor-pointer hover:scale-[1.02] hover:-translate-y-1",
        // Transform effects
        isHovered && "shadow-holographic",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Holographic shine effect */}
      <div 
        className={cn(
          "absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500",
          "bg-gradient-to-r from-transparent via-primary/10 to-transparent",
          "animate-[shine_3s_ease-in-out_infinite]",
          isHovered && "opacity-100"
        )}
        style={{
          background: `linear-gradient(110deg, transparent 25%, 
                      hsl(var(--${glowColor})/0.1) 50%, 
                      transparent 75%)`
        }}
      />
      
      {/* Glass reflection */}
      <div 
        className={cn(
          "absolute inset-0 rounded-lg pointer-events-none",
          "bg-gradient-glass opacity-60"
        )}
      />
      
      {title && (
        <CardHeader className="relative z-10">
          <CardTitle className="text-foreground font-semibold tracking-wide">
            {title}
          </CardTitle>
        </CardHeader>
      )}
      
      <CardContent className="relative z-10">
        {children}
      </CardContent>
    </Card>
  );
};

export default HolographicCard;