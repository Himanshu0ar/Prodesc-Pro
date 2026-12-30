import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Copy, CheckCircle2, Wand2 } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const DemoSection = () => {
  const [demoProduct, setDemoProduct] = useState("");
  const [showDemoResult, setShowDemoResult] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const demoResults = {
    title: "Premium Wireless Bluetooth Headphones - Superior Sound Quality & 30H Battery Life",
    description: "Experience exceptional audio clarity with our premium wireless Bluetooth headphones. Featuring advanced noise cancellation, 30-hour battery life, and comfortable over-ear design. Perfect for music lovers, professionals, and gamers seeking superior sound quality and long-lasting comfort.",
    features: [
      "Advanced Active Noise Cancellation Technology",
      "Ultra-Long 30-Hour Battery Life with Fast Charging",
      "Premium Over-Ear Comfort Design",
      "High-Fidelity Audio Drivers for Crystal Clear Sound"
    ]
  };

  const handleDemoGenerate = () => {
    if (!demoProduct.trim()) {
      toast({
        title: "Enter a product name",
        description: "Please enter a product name to see the demo.",
        variant: "destructive"
      });
      return;
    }
    setShowDemoResult(true);
  };

  const copyToClipboard = (text: string, item: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(item);
    toast({
      title: "Copied to clipboard",
      description: `${item} has been copied successfully.`,
    });
    
    setTimeout(() => {
      setCopiedItem(null);
    }, 2000);
  };

  const resetDemo = () => {
    setDemoProduct("");
    setShowDemoResult(false);
    setCopiedItem(null);
  };

  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent-light/30 border border-accent-light rounded-full px-4 py-2 mb-6">
              <Wand2 className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Try It Now</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              See the Magic in Action
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enter any product name below and watch as our AI creates professional, SEO-optimized content in seconds.
            </p>
          </div>

          {/* Demo Input */}
          <Card className="mb-8 shadow-medium bg-gradient-card border-0">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Enter a product name (e.g., Wireless Headphones, Smartphone, Running Shoes)"
                    value={demoProduct}
                    onChange={(e) => setDemoProduct(e.target.value)}
                    className="h-14 text-lg border-2 border-border focus:border-accent transition-colors"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={handleDemoGenerate}
                    size="lg"
                    className="h-14 px-8 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-all duration-300 hover:shadow-primary"
                  >
                    <Sparkles className="mr-2 w-5 h-5" />
                    Generate Demo
                  </Button>
                  {showDemoResult && (
                    <Button 
                      onClick={resetDemo}
                      variant="outline"
                      size="lg"
                      className="h-14 px-6"
                    >
                      Reset
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demo Results */}
          {showDemoResult && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700">
              {/* SEO Title */}
              <Card className="shadow-soft bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      SEO-Optimized Title
                    </h4>
                    <div className="flex items-center gap-2">
                      <Badge variant={demoResults.title.length <= 60 ? "default" : "secondary"} className="bg-success-light text-success">
                        {demoResults.title.length}/60 chars
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(demoResults.title, "title")}
                        className="transition-all duration-200"
                      >
                        {copiedItem === "title" ? (
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 bg-accent-light/20 rounded-lg">
                    <p className="text-foreground font-medium">{demoResults.title}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Meta Description */}
              <Card className="shadow-soft bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      Meta Description
                    </h4>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="bg-success-light text-success">
                        {demoResults.description.length} chars
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(demoResults.description, "description")}
                        className="transition-all duration-200"
                      >
                        {copiedItem === "description" ? (
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 bg-accent-light/20 rounded-lg">
                    <p className="text-foreground leading-relaxed">{demoResults.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Features */}
              <Card className="shadow-soft bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      Key Features
                    </h4>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(demoResults.features.map(f => `• ${f}`).join('\n'), "features")}
                      className="transition-all duration-200"
                    >
                      {copiedItem === "features" ? (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="p-4 bg-accent-light/20 rounded-lg space-y-3">
                    {demoResults.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <p className="text-foreground">{feature}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Demo Notice */}
              <div className="text-center py-6">
                <p className="text-sm text-muted-foreground">
                  ✨ This is a demo with sample content. The actual generator creates personalized content based on your specific product details.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DemoSection;