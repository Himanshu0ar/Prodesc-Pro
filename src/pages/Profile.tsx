import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { 
  User, 
  FileText, 
  Calendar, 
  Trash2, 
  Copy, 
  CheckCircle2, 
  Loader2,
  Target,
  List,
  BarChart3
} from "lucide-react";
import { format } from "date-fns";

interface SEOGeneration {
  id: string;
  product_name: string;
  category: string;
  target_audience: string;
  keywords: string;
  tone_of_voice: string;
  technical_specs: string;
  generated_title: string;
  generated_description: string;
  generated_features: string[];
  created_at: string;
  updated_at: string;
}

const Profile = () => {
  const { user } = useAuth();
  const [generations, setGenerations] = useState<SEOGeneration[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [copiedItems, setCopiedItems] = useState(new Set<string>());

  useEffect(() => {
    if (user) {
      fetchGenerations();
    }
  }, [user]);

  const fetchGenerations = async () => {
    try {
      const { data, error } = await supabase
        .from('seo_generations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Failed to load generations",
          description: error.message,
          variant: "destructive"
        });
      } else {
        setGenerations(data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while loading your generations.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteGeneration = async (id: string) => {
    setDeleting(id);
    try {
      const { error } = await supabase
        .from('seo_generations')
        .delete()
        .eq('id', id);

      if (error) {
        toast({
          title: "Delete failed",
          description: error.message,
          variant: "destructive"
        });
      } else {
        setGenerations(prev => prev.filter(gen => gen.id !== id));
        toast({
          title: "Deleted successfully",
          description: "SEO generation has been deleted."
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while deleting.",
        variant: "destructive"
      });
    } finally {
      setDeleting(null);
    }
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

  if (loading) {
  return (
    <div className="min-h-screen bg-gradient-subtle pt-20">
      <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your profile...</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = {
    total: generations.length,
    thisMonth: generations.filter(gen => 
      new Date(gen.created_at) >= new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    ).length,
    categories: [...new Set(generations.map(gen => gen.category).filter(Boolean))].length
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Your Profile</h1>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-soft bg-gradient-card border-0">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{stats.total}</div>
                <div className="text-sm text-muted-foreground">Total Generations</div>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-card border-0">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{stats.thisMonth}</div>
                <div className="text-sm text-muted-foreground">This Month</div>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-card border-0">
              <CardContent className="p-6 text-center">
                <Target className="w-8 h-8 text-success mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{stats.categories}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Generations List */}
        <Card className="shadow-medium bg-gradient-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Your SEO Generations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {generations.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2 text-foreground">No generations yet</h3>
                <p>Start creating SEO content to see your generations here.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {generations.map((generation) => (
                  <Card key={generation.id} className="border border-border">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{generation.product_name}</CardTitle>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {generation.category && (
                              <Badge variant="secondary">{generation.category}</Badge>
                            )}
                            {generation.tone_of_voice && (
                              <Badge variant="outline">{generation.tone_of_voice}</Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Created {format(new Date(generation.created_at), 'MMM d, yyyy at h:mm a')}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteGeneration(generation.id)}
                          disabled={deleting === generation.id}
                          className="text-destructive hover:text-destructive"
                        >
                          {deleting === generation.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="title" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-4">
                          <TabsTrigger value="title">Title</TabsTrigger>
                          <TabsTrigger value="description">Description</TabsTrigger>
                          <TabsTrigger value="features">Features</TabsTrigger>
                        </TabsList>

                        <TabsContent value="title" className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm text-muted-foreground">SEO Title</h4>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(generation.generated_title, `title-${generation.id}`)}
                            >
                              {copiedItems.has(`title-${generation.id}`) ? (
                                <CheckCircle2 className="w-4 h-4 text-success" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          <div className="p-3 bg-accent-light/10 rounded-lg border border-accent-light/20">
                            <p className="text-sm font-medium">{generation.generated_title}</p>
                          </div>
                        </TabsContent>

                        <TabsContent value="description" className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm text-muted-foreground">Meta Description</h4>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(generation.generated_description, `desc-${generation.id}`)}
                            >
                              {copiedItems.has(`desc-${generation.id}`) ? (
                                <CheckCircle2 className="w-4 h-4 text-success" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          <div className="p-3 bg-accent-light/10 rounded-lg border border-accent-light/20 max-h-32 overflow-y-auto">
                            <p className="text-sm whitespace-pre-wrap">{generation.generated_description}</p>
                          </div>
                        </TabsContent>

                        <TabsContent value="features" className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm text-muted-foreground">Key Features</h4>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(
                                generation.generated_features.map(f => `• ${f}`).join('\n'), 
                                `features-${generation.id}`
                              )}
                            >
                              {copiedItems.has(`features-${generation.id}`) ? (
                                <CheckCircle2 className="w-4 h-4 text-success" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          <div className="p-3 bg-accent-light/10 rounded-lg border border-accent-light/20 space-y-2 max-h-40 overflow-y-auto">
                            {generation.generated_features.map((feature, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                                <p className="text-sm">{feature}</p>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;