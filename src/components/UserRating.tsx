import { useState, useEffect } from "react";
import { Star, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface UserRating {
  id: string;
  user_id: string;
  rating: number;
  feedback: string | null;
  created_at: string;
}

interface RatingStats {
  average: number;
  count: number;
}

const UserRating = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [userRating, setUserRating] = useState<UserRating | null>(null);
  const [stats, setStats] = useState<RatingStats>({ average: 0, count: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    fetchRatingStats();
    if (user) {
      fetchUserRating();
    }
  }, [user]);

  const fetchRatingStats = async () => {
    try {
      const { data, error } = await supabase
        .from('user_ratings')
        .select('rating');

      if (error) throw error;

      if (data && data.length > 0) {
        const average = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
        setStats({ average: Math.round(average * 10) / 10, count: data.length });
      }
    } catch (error) {
      console.error('Error fetching rating stats:', error);
    }
  };

  const fetchUserRating = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_ratings')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data) {
        setUserRating(data);
        setRating(data.rating);
        setFeedback(data.feedback || "");
      }
    } catch (error) {
      console.error('Error fetching user rating:', error);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to rate the website.",
        variant: "destructive",
      });
      return;
    }

    if (rating === 0) {
      toast({
        title: "Please select a rating",
        description: "Choose a star rating before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const ratingData = {
        user_id: user.id,
        rating,
        feedback: feedback.trim() || null,
      };

      let error;
      if (userRating) {
        ({ error } = await supabase
          .from('user_ratings')
          .update(ratingData)
          .eq('id', userRating.id));
      } else {
        ({ error } = await supabase
          .from('user_ratings')
          .insert([ratingData]));
      }

      if (error) throw error;

      toast({
        title: "Thank you!",
        description: userRating ? "Your rating has been updated." : "Your rating has been submitted.",
      });

      await Promise.all([fetchUserRating(), fetchRatingStats()]);
      setShowFeedback(false);
    } catch (error) {
      console.error('Error submitting rating:', error);
      toast({
        title: "Error",
        description: "Failed to submit your rating. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-center">
          Rate Our Website
        </CardTitle>
        <div className="text-center text-sm text-muted-foreground">
          {stats.count > 0 ? (
            <>
              <span className="font-medium text-foreground">{stats.average}</span>/5 
              from <span className="font-medium">{stats.count}</span> users
            </>
          ) : (
            "Be the first to rate!"
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Star Rating */}
        <div className="flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={cn(
                "p-1 transition-colors",
                rating >= star ? "text-yellow-400" : "text-muted-foreground hover:text-yellow-200"
              )}
            >
              <Star className="w-6 h-6 fill-current" />
            </button>
          ))}
        </div>

        {/* Feedback Toggle */}
        {rating > 0 && (
          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFeedback(!showFeedback)}
              className="text-xs"
            >
              <MessageSquare className="w-3 h-3 mr-1" />
              {showFeedback ? "Hide" : "Add"} feedback
            </Button>
          </div>
        )}

        {/* Feedback Textarea */}
        {showFeedback && (
          <Textarea
            placeholder="Tell us what you think..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="resize-none"
            rows={3}
          />
        )}

        {/* Submit Button */}
        {rating > 0 && (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full"
            size="sm"
          >
            {isSubmitting ? "Submitting..." : userRating ? "Update Rating" : "Submit Rating"}
          </Button>
        )}

        {/* Current User Rating Display */}
        {userRating && !showFeedback && (
          <div className="text-xs text-center text-muted-foreground">
            Your rating: {userRating.rating}/5
            {userRating.feedback && (
              <div className="mt-1 italic">"{userRating.feedback}"</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UserRating;