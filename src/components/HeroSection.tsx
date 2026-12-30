import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Target } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-light/20 border border-primary-light/30 rounded-full px-6 py-2 mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground">AI-Powered SEO Content Generator</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground leading-tight">
            Effortlessly Create
            <span className="block bg-gradient-accent bg-clip-text text-transparent">
              High-Ranking
            </span>
            Product Content
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your product information into SEO-optimized titles, descriptions, and features that convert browsers into buyers in seconds.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Generate in Seconds</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Target className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">SEO Optimized</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">AI-Powered</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="space-y-4">
            <Button 
              onClick={onGetStarted}
              size="lg" 
              className="bg-accent hover:bg-accent-hover text-accent-foreground shadow-glow transition-all duration-300 hover:shadow-xl hover:scale-105 px-8 py-6 text-lg font-semibold"
            >
              Get Started for Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <p className="text-sm text-primary-foreground/60">
              No credit card required • Generate unlimited content • Start in 30 seconds
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">50K+</div>
              <div className="text-sm text-primary-foreground/70">Products Optimized</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">95%</div>
              <div className="text-sm text-primary-foreground/70">SEO Score Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">10x</div>
              <div className="text-sm text-primary-foreground/70">Faster Content Creation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;