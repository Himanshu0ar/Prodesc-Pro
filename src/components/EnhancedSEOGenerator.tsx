import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Copy, CheckCircle2, Loader2, Save, Sparkles, Target, FileText, List, Wand2 } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const EnhancedSEOGenerator = () => {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    targetAudience: "",
    keywords: "",
    toneOfVoice: "professional",
    technicalSpecs: ""
  });

  const [generatedContent, setGeneratedContent] = useState({
    title: "",
    description: "",
    features: [] as string[]
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copiedItems, setCopiedItems] = useState(new Set<string>());
  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const copyToClipboard = (text: string, item: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItems(prev => new Set([...prev, item]));
    toast({
      title: "Copied to clipboard",
      description: `${item} has been copied successfully.`,
    });
    
    setTimeout(() => {
      setCopiedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item);
        return newSet;
      });
    }, 2000);
  };

  const generateSEO = async () => {
    if (!formData.productName.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter a product name to generate SEO content.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    setCurrentStep(2);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-seo-content', {
        body: {
          productName: formData.productName,
          category: formData.category,
          targetAudience: formData.targetAudience,
          keywords: formData.keywords,
          toneOfVoice: formData.toneOfVoice,
          technicalSpecs: formData.technicalSpecs
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        throw new Error(error.message || 'Failed to generate SEO content');
      }

      if (!data || data.error) {
        throw new Error(data?.error || 'Invalid response from AI service');
      }

      setGeneratedContent({
        title: data.title || '',
        description: data.description || '',
        features: data.features || []
      });
      
      setCurrentStep(3);
      toast({
        title: "SEO Content Generated!",
        description: "Your AI-optimized content is ready to use.",
      });

    } catch (error) {
      console.error('Error generating SEO content:', error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate SEO content. Please try again.",
        variant: "destructive"
      });
      setCurrentStep(1);
      setGeneratedContent({
        title: "",
        description: "",
        features: []
      });
    } finally {
      setLoading(false);
    }
  };

  const saveSEOGeneration = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save your SEO generations.",
        variant: "destructive"
      });
      return;
    }

    if (!generatedContent.title || !generatedContent.description || generatedContent.features.length === 0) {
      toast({
        title: "No content to save",
        description: "Please generate SEO content first.",
        variant: "destructive"
      });
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.from('seo_generations').insert({
        user_id: user.id,
        product_name: formData.productName,
        category: formData.category,
        target_audience: formData.targetAudience,
        keywords: formData.keywords,
        tone_of_voice: formData.toneOfVoice,
        technical_specs: formData.technicalSpecs,
        generated_title: generatedContent.title,
        generated_description: generatedContent.description,
        generated_features: generatedContent.features
      });

      if (error) {
        toast({
          title: "Save failed",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Saved successfully!",
          description: "Your SEO generation has been saved to your account."
        });
      }
    } catch (error) {
      toast({
        title: "Save failed",
        description: "An unexpected error occurred while saving.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      productName: "",
      category: "",
      targetAudience: "",
      keywords: "",
      toneOfVoice: "professional",
      technicalSpecs: ""
    });
    setGeneratedContent({
      title: "",
      description: "",
      features: []
    });
    setCurrentStep(1);
    setCopiedItems(new Set());
  };

  const getStepProgress = () => {
    return ((currentStep - 1) / 2) * 100;
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            Step {currentStep} of 3
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {Math.round(getStepProgress())}% Complete
          </span>
        </div>
        <Progress value={getStepProgress()} className="h-2" />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span className={currentStep >= 1 ? "text-primary font-medium" : ""}>Input Details</span>
          <span className={currentStep >= 2 ? "text-primary font-medium" : ""}>Generate Content</span>
          <span className={currentStep >= 3 ? "text-primary font-medium" : ""}>Review & Use</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="shadow-medium bg-gradient-card border-0 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-accent" />
              Product Information
            </CardTitle>
            <CardDescription>
              Provide details about your product to generate personalized SEO content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="productName" className="text-sm font-medium">Product Name *</Label>
              <Input
                id="productName"
                placeholder="Enter your product name"
                value={formData.productName}
                onChange={(e) => handleInputChange("productName", e.target.value)}
                className="h-12 border-2 focus:border-accent transition-colors"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-medium">Category</Label>
                <Input
                  id="category"
                  placeholder="e.g., Electronics, Fashion"
                  value={formData.category}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                  className="h-12 border-2 focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="toneOfVoice" className="text-sm font-medium">Tone of Voice</Label>
                <Select value={formData.toneOfVoice} onValueChange={(value) => handleInputChange("toneOfVoice", value)}>
                  <SelectTrigger className="h-12 border-2 focus:border-accent transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="authoritative">Authoritative</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetAudience" className="text-sm font-medium">Target Audience</Label>
              <Input
                id="targetAudience"
                placeholder="e.g., Small businesses, Students, Professionals"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                className="h-12 border-2 focus:border-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keywords" className="text-sm font-medium">Keywords</Label>
              <Input
                id="keywords"
                placeholder="keyword1, keyword2, keyword3"
                value={formData.keywords}
                onChange={(e) => handleInputChange("keywords", e.target.value)}
                className="h-12 border-2 focus:border-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="technicalSpecs" className="text-sm font-medium">Technical Specifications</Label>
              <Textarea
                id="technicalSpecs"
                placeholder="Enter key specifications, features, or technical details"
                value={formData.technicalSpecs}
                onChange={(e) => handleInputChange("technicalSpecs", e.target.value)}
                rows={4}
                className="border-2 focus:border-accent transition-colors resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                onClick={generateSEO} 
                disabled={loading} 
                className="flex-1 h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-all duration-300 hover:shadow-primary"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Content...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Generate SEO Content
                  </>
                )}
              </Button>
              
              {(generatedContent.title || currentStep > 1) && (
                <Button 
                  onClick={resetForm}
                  variant="outline" 
                  className="px-6 h-12"
                >
                  Reset
                </Button>
              )}
            </div>

            {generatedContent.title && (
              <div className="flex gap-3 pt-2">
                <Button 
                  onClick={saveSEOGeneration} 
                  disabled={saving || !user} 
                  variant="secondary"
                  className="flex-1 h-12"
                >
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      {user ? "Save to Account" : "Sign in to Save"}
                    </>
                  )}
                </Button>
              </div>
            )}

            {!user && generatedContent.title && (
              <div className="text-sm text-muted-foreground text-center bg-accent-light/10 rounded-lg p-3">
                <Sparkles className="w-4 h-4 inline mr-1" />
                Sign in to save your SEO generations for future use
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="shadow-medium bg-gradient-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Generated SEO Content
            </CardTitle>
            <CardDescription>
              Your AI-generated, SEO-optimized content ready to copy and use
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-6 bg-accent-light/20 rounded-full flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-accent animate-spin" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Generating Your Content</h3>
                <p className="text-muted-foreground mb-4">Our AI is crafting SEO-optimized content for your product...</p>
                <div className="max-w-xs mx-auto space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    <span>Analyzing product information</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-200" />
                    <span>Optimizing for search engines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-500" />
                    <span>Crafting compelling content</span>
                  </div>
                </div>
              </div>
            ) : !generatedContent.title ? (
              <div className="text-center py-12 text-muted-foreground">
                <div className="w-16 h-16 mx-auto mb-6 bg-accent-light/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Ready to Generate</h3>
                <p>Fill out the form and click "Generate SEO Content" to see your results here</p>
              </div>
            ) : (
              <Tabs defaultValue="title" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="title" className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    <span className="hidden sm:inline">Title</span>
                  </TabsTrigger>
                  <TabsTrigger value="description" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span className="hidden sm:inline">Description</span>
                  </TabsTrigger>
                  <TabsTrigger value="features" className="flex items-center gap-2">
                    <List className="w-4 h-4" />
                    <span className="hidden sm:inline">Features</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="title" className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      SEO Title
                    </h4>
                    <div className="flex items-center gap-2">
                      <Badge variant={generatedContent.title.length <= 60 ? "default" : "destructive"} className="bg-success-light text-success">
                        {generatedContent.title.length}/60 chars
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(generatedContent.title, "title")}
                        className="transition-all duration-200 hover:shadow-soft"
                      >
                        {copiedItems.has("title") ? (
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 bg-accent-light/10 rounded-lg border border-accent-light/20">
                    <p className="font-medium text-foreground leading-relaxed">{generatedContent.title}</p>
                  </div>
                </TabsContent>

                <TabsContent value="description" className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      Meta Description
                    </h4>
                    <div className="flex items-center gap-2">
                      <Badge variant={generatedContent.description.length <= 160 ? "default" : "secondary"} className="bg-success-light text-success">
                        {generatedContent.description.length} chars
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(generatedContent.description, "description")}
                        className="transition-all duration-200 hover:shadow-soft"
                      >
                        {copiedItems.has("description") ? (
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 bg-accent-light/10 rounded-lg border border-accent-light/20 max-h-48 overflow-y-auto">
                    <p className="whitespace-pre-wrap leading-relaxed text-foreground">{generatedContent.description}</p>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      Key Features
                    </h4>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(generatedContent.features.map(f => `• ${f}`).join('\n'), "features")}
                      className="transition-all duration-200 hover:shadow-soft"
                    >
                      {copiedItems.has("features") ? (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="p-6 bg-accent-light/10 rounded-lg border border-accent-light/20 space-y-3 max-h-60 overflow-y-auto">
                    {generatedContent.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <p className="text-foreground leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EnhancedSEOGenerator;