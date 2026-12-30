import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Target, Users, TrendingUp, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import Interactive3DScene from "@/components/Interactive3D";
import DemoSection from "@/components/DemoSection";
import HolographicCard from "@/components/HolographicCard";
import Portal3DButton from "@/components/Portal3D";
import FloatingNavigation from "@/components/FloatingNavigation";
import UserRating from "@/components/UserRating";
import { useRealStats } from "@/hooks/useRealStats";

const Home = () => {
  const { stats: realStats, loading: statsLoading } = useRealStats();
  
  const stats = [
    {
      icon: Users,
      value: statsLoading ? "..." : realStats.totalUsers.toString(),
      label: "Total Users"
    },
    {
      icon: Zap,
      value: statsLoading ? "..." : realStats.totalGenerations.toString(),
      label: "Content Generated"
    },
    {
      icon: Award,
      value: statsLoading 
        ? "..." 
        : realStats.ratingCount > 0 
          ? `${realStats.avgRating}/5` 
          : "New!",
      label: "User Rating"
    },
    {
      icon: TrendingUp,
      value: statsLoading ? "..." : `${realStats.ratingCount}`,
      label: "Reviews"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle relative overflow-hidden">
      {/* Floating Navigation */}
      <FloatingNavigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* 3D Interactive Background */}
        <div className="absolute inset-0 opacity-30">
          <Interactive3DScene 
            showCore={true}
            showModules={false}
            onCoreInteraction={() => {}}
            className="h-full w-full"
          />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-[float-particles_4s_ease-in-out_infinite]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-card/50 border border-primary/30 rounded-full px-6 py-2 mb-8 backdrop-blur-sm shadow-glow">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span className="text-sm font-medium text-foreground">AI-Powered Ecommerce Content Generator</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-foreground leading-tight">
              Effortlessly Create
              <span className="block bg-gradient-accent bg-clip-text text-transparent py-2 shadow-glow-accent">
                High-Ranking
              </span>
              Product Content
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
              Transform your product information into SEO-optimized titles, descriptions, and features that convert browsers into buyers in seconds.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium">Generate in Seconds</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Target className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium">SEO Optimized</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium">AI-Powered</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 mb-8">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/generator">
                  <Portal3DButton onClick={() => {}}>
                    Get Started for Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Portal3DButton>
                </Link>
                <Link to="/about">
                  <Button 
                    variant="outline"
                    size="lg" 
                    className="bg-card/50 border-border/50 hover:bg-card/80 backdrop-blur-sm px-8 py-6 text-lg font-semibold hover:shadow-holographic transition-all duration-300"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground">
                No credit card required • Generate unlimited content • Start in 30 seconds
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-6">
              {stats.map((stat, index) => (
                <HolographicCard key={index} className="text-center p-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-2 shadow-glow-accent">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </HolographicCard>
              ))}
            </div>

            {/* User Rating Component */}
            <div className="max-w-md mx-auto">
              <UserRating />
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-12">
        <DemoSection />
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              Why Choose Prodesc AI?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for ecommerce professionals who need high-quality, converting product content fast.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <HolographicCard 
              title="Lightning Fast"
              className="text-center p-6" 
              glowColor="primary"
              interactive={true}
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm">
                Generate professional content in under 10 seconds. No more writer's block or hours spent crafting descriptions.
              </p>
            </HolographicCard>

            <HolographicCard 
              title="SEO Optimized"
              className="text-center p-6" 
              glowColor="accent"
              interactive={true}
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow-accent">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <p className="text-muted-foreground text-sm">
                Built-in SEO best practices ensure your content ranks higher and drives more organic traffic.
              </p>
            </HolographicCard>

            <HolographicCard 
              title="AI-Powered"
              className="text-center p-6" 
              glowColor="secondary"
              interactive={true}
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow-secondary">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-muted-foreground text-sm">
                Advanced AI understands your product and creates content that resonates with your target audience.
              </p>
            </HolographicCard>
          </div>

          <div className="text-center mt-8">
            <Link to="/generator">
              <Portal3DButton onClick={() => {}}>
                Start Generating Content
                <ArrowRight className="ml-2 w-5 h-5" />
              </Portal3DButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;