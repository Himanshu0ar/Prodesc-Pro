import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface RatingStats {
  average: number;
  count: number;
}

export const useRatingStats = () => {
  const [stats, setStats] = useState<RatingStats>({ average: 0, count: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('user_ratings')
        .select('rating');

      if (error) throw error;

      if (data && data.length > 0) {
        const average = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
        setStats({ 
          average: Math.round(average * 10) / 10, 
          count: data.length 
        });
      } else {
        setStats({ average: 0, count: 0 });
      }
    } catch (error) {
      console.error('Error fetching rating stats:', error);
      setStats({ average: 0, count: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    // Set up real-time subscription
    const channel = supabase
      .channel('rating-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_ratings'
        },
        () => {
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { stats, loading, refetch: fetchStats };
};