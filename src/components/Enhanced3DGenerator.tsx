import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Sparkles, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import HolographicCard from "./HolographicCard";
import Interactive3DScene from "./Interactive3D";
import Portal3DButton from "./Portal3D";
import { cn } from "@/lib/utils";

interface GeneratedContent {
  title: string;
  description: string;
  features: string[];
}

const Enhanced3DGenerator = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeModule, setActiveModule] = useState<string>("");
  
  const [formData, setFormData] = useState({
    productName: "",
    keyFeatures: "",
    targetAudience: "",
    tone: "professional"
  });

  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setActiveModule(field);
  };

  const generateSEO = async () => {
    if (!formData.productName.trim()) {
      toast({
        title: "Product name required",
        description: "Please enter a product name to generate content.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-seo-content', {
        body: {
          productName: formData.productName,
          keyFeatures: formData.keyFeatures,
          targetAudience: formData.targetAudience,
          tone: formData.tone
        }
      });

      if (error) throw error;

      setGeneratedContent(data);
      
      toast({
        title: "Content generated successfully!",
        description: "Your SEO-optimized content is ready to use.",
      });
    } catch (error) {
      console.error('Error generating content:', error);
      toast({
        title: "Generation failed",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: `${type} copied!`,
        description: "Content has been copied to your clipboard.",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Please try copying manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* 3D Interactive Header */}
      <div className="relative h-64 rounded-2xl overflow-hidden">
        <Interactive3DScene
          showCore={true}
          showModules={true}
          showVisualization={!!generatedContent}
          onCoreInteraction={() => setActiveModule("core")}
          onModuleClick={(id) => setActiveModule(id)}
          activeModules={[activeModule]}
          className="absolute inset-0"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-6 left-6 right-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Interactive Content Workshop
          </h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Modules */}
        <div className="space-y-6">
          <HolographicCard 
            title="Product Information" 
            glowColor="primary"
            interactive={true}
            onClick={() => setActiveModule("product")}
            className={cn(activeModule === "product" && "ring-2 ring-primary/50")}
          >
            <div className="space-y-4">
              <div>
                <Label htmlFor="productName" className="text-foreground font-medium">
                  Product Name *
                </Label>
                <Input
                  id="productName"
                  value={formData.productName}
                  onChange={(e) => handleInputChange("productName", e.target.value)}
                  placeholder="Enter your product name"
                  className={cn(
                    "mt-2 bg-input/50 border-border/50 focus:border-primary/50",
                    "backdrop-blur-sm transition-all duration-300"
                  )}
                />
              </div>
              
              <div>
                <Label htmlFor="keyFeatures" className="text-foreground font-medium">
                  Key Features
                </Label>
                <Textarea
                  id="keyFeatures"
                  value={formData.keyFeatures}
                  onChange={(e) => handleInputChange("keyFeatures", e.target.value)}
                  placeholder="List your product's main features..."
                  className={cn(
                    "mt-2 bg-input/50 border-border/50 focus:border-primary/50",
                    "backdrop-blur-sm transition-all duration-300 min-h-[100px]"
                  )}
                />
              </div>
            </div>
          </HolographicCard>

          <HolographicCard 
            title="Target & Tone" 
            glowColor="accent"
            interactive={true}
            onClick={() => setActiveModule("tone")}
            className={cn(activeModule === "tone" && "ring-2 ring-accent/50")}
          >
            <div className="space-y-4">
              <div>
                <Label htmlFor="targetAudience" className="text-foreground font-medium">
                  Target Audience
                </Label>
                <Input
                  id="targetAudience"
                  value={formData.targetAudience}
                  onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                  placeholder="Describe your target customers"
                  className={cn(
                    "mt-2 bg-input/50 border-border/50 focus:border-primary/50",
                    "backdrop-blur-sm transition-all duration-300"
                  )}
                />
              </div>
              
              <div>
                <Label className="text-foreground font-medium">Tone of Voice</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {["professional", "friendly", "technical", "casual"].map((tone) => (
                    <Button
                      key={tone}
                      variant={formData.tone === tone ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleInputChange("tone", tone)}
                      className={cn(
                        "capitalize transition-all duration-300",
                        formData.tone === tone && "shadow-glow"
                      )}
                    >
                      {tone}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </HolographicCard>

          {/* Generate Button */}
          <Portal3DButton
            onClick={generateSEO}
            disabled={isGenerating || !formData.productName.trim()}
            className="w-full h-14 text-lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                AI Thinking...
              </>
            ) : (
              <>
                <Zap className="w-5 h-5" />
                Generate Content
              </>
            )}
          </Portal3DButton>
        </div>

        {/* Generated Content */}
        <div className="space-y-6">
          {generatedContent ? (
            <>
              <HolographicCard title="SEO Title" glowColor="secondary">
                <div className="flex justify-between items-start gap-4">
                  <p className="text-foreground font-medium flex-1">
                    {generatedContent.title}
                  </p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(generatedContent.title, "Title")}
                    className="shrink-0 hover:bg-secondary/20 hover:text-secondary"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </HolographicCard>

              <HolographicCard title="Product Description" glowColor="primary">
                <div className="flex justify-between items-start gap-4">
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {generatedContent.description}
                  </p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(generatedContent.description, "Description")}
                    className="shrink-0 hover:bg-primary/20 hover:text-primary"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </HolographicCard>

              <HolographicCard title="Key Features" glowColor="accent">
                <div className="space-y-3">
                  {generatedContent.features.map((feature, index) => (
                    <div key={index} className="flex justify-between items-start gap-4">
                      <div className="flex gap-3 flex-1">
                        <span className="text-accent font-bold text-sm">
                          {(index + 1).toString().padStart(2, '0')}
                        </span>
                        <p className="text-muted-foreground">{feature}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(feature, "Feature")}
                        className="shrink-0 hover:bg-accent/20 hover:text-accent"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </HolographicCard>
            </>
          ) : (
            <HolographicCard className="text-center py-12">
              <div className="text-muted-foreground">
                <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Ready to Generate</p>
                <p>Fill in your product details and click generate to create SEO-optimized content.</p>
              </div>
            </HolographicCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default Enhanced3DGenerator;