import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Copy, CheckCircle2, Loader2, User, LogOut, LogIn, Save } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const SEOGenerator = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  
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
    
    // Reset the copied state after 2 seconds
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

      // Reset content on error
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Auth */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              AI Product SEO Generator
            </h1>
            <p className="text-muted-foreground text-lg">
              Transform your product information into SEO-optimized content that converts
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  {user.email}
                </div>
                <Button variant="outline" size="sm" onClick={() => signOut()}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={() => navigate('/auth')}>
                <LogIn className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle>Product Information</CardTitle>
              <CardDescription>
                Enter your product details to generate SEO-optimized content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productName">Product Name *</Label>
                <Input
                  id="productName"
                  placeholder="Enter product name"
                  value={formData.productName}
                  onChange={(e) => handleInputChange("productName", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  placeholder="e.g., Electronics, Software, Fashion"
                  value={formData.category}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Input
                  id="targetAudience"
                  placeholder="e.g., Small businesses, Students, Professionals"
                  value={formData.targetAudience}
                  onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  placeholder="keyword1, keyword2, keyword3"
                  value={formData.keywords}
                  onChange={(e) => handleInputChange("keywords", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="toneOfVoice">Tone of Voice</Label>
                <Select value={formData.toneOfVoice} onValueChange={(value) => handleInputChange("toneOfVoice", value)}>
                  <SelectTrigger>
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

              <div className="space-y-2">
                <Label htmlFor="technicalSpecs">Technical Specifications</Label>
                <Textarea
                  id="technicalSpecs"
                  placeholder="Enter key specifications, features, or technical details"
                  value={formData.technicalSpecs}
                  onChange={(e) => handleInputChange("technicalSpecs", e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={generateSEO} disabled={loading} className="flex-1">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating SEO Content...
                    </>
                  ) : (
                    "Generate SEO Content"
                  )}
                </Button>
                
                {generatedContent.title && (
                  <Button 
                    onClick={saveSEOGeneration} 
                    disabled={saving || !user} 
                    variant="secondary"
                    className="px-6"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        {user ? "Save" : "Sign in to Save"}
                      </>
                    )}
                  </Button>
                )}
              </div>

              {!user && generatedContent.title && (
                <div className="text-sm text-muted-foreground text-center mt-2">
                  💡 Sign in to save your SEO generations for later use
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle>Generated SEO Content</CardTitle>
              <CardDescription>
                Your AI-generated, SEO-optimized content ready to use
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!generatedContent.title ? (
                <div className="text-center py-8 text-muted-foreground">
                  <div className="w-16 h-16 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p>Generate SEO content to see results here</p>
                </div>
              ) : (
                <Tabs defaultValue="title" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="title">Title</TabsTrigger>
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                  </TabsList>

                  <TabsContent value="title" className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">SEO Title</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant={generatedContent.title.length <= 60 ? "default" : "destructive"}>
                          {generatedContent.title.length}/60 chars
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(generatedContent.title, "title")}
                        >
                          {copiedItems.has("title") ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/50 rounded-lg">
                      <p>{generatedContent.title}</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="description" className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Meta Description</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant={generatedContent.description.length <= 160 ? "default" : "secondary"}>
                          {generatedContent.description.length} chars
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(generatedContent.description, "description")}
                        >
                          {copiedItems.has("description") ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/50 rounded-lg max-h-40 overflow-y-auto">
                      <p className="whitespace-pre-wrap">{generatedContent.description}</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="features" className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Key Features</h4>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(generatedContent.features.map(f => `• ${f}`).join('\n'), "features")}
                      >
                        {copiedItems.has("features") ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <div className="p-4 bg-secondary/50 rounded-lg space-y-2">
                      {generatedContent.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <p className="text-sm">{feature}</p>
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
    </div>
  );
};

export default SEOGenerator;