import TrustSignals from "@/components/TrustSignals";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Users, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingElements3D from "@/components/FloatingElements3D";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-20">
          <FloatingElements3D />
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
              About Prodesc AI
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to revolutionize ecommerce product content creation with AI-powered solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Signals - Real Data */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-foreground">Our Mission</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Prodesc AI was born from a simple observation: most ecommerce businesses struggle with creating 
                    high-quality, SEO-optimized product descriptions at scale.
                  </p>
                  <p>
                    Our AI-powered platform combines advanced natural language processing with proven SEO strategies 
                    to help businesses create content that ranks well and converts visitors into customers.
                  </p>
                  <p>
                    Every piece of content generated is optimized for search engines while maintaining the human touch 
                    that resonates with your target audience.
                  </p>
                </div>
              </div>
              <Card className="shadow-medium bg-gradient-card border-0">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Innovation First</h3>
                        <p className="text-sm text-muted-foreground">
                          We leverage cutting-edge AI to stay ahead of SEO trends and algorithm changes.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Customer Focused</h3>
                        <p className="text-sm text-muted-foreground">
                          Every feature we build is designed to solve real problems for real businesses.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Rocket className="w-6 h-6 text-success" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Results Driven</h3>
                        <p className="text-sm text-muted-foreground">
                          We measure our success by the growth and success of our customers.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Transform Your Content?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join ecommerce businesses already using Prodesc AI to create high-converting product content.
              </p>
              <Link to="/generator">
                <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground">
                  Start Generating Content
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;