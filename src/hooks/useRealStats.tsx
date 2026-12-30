import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface RealStats {
  totalUsers: number;
  totalGenerations: number;
  avgRating: number;
  ratingCount: number;
}

export const useRealStats = () => {
  const [stats, setStats] = useState<RealStats>({
    totalUsers: 0,
    totalGenerations: 0,
    avgRating: 0,
    ratingCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Get total users count
        const { count: userCount } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true });

        // Get total generations count  
        const { count: generationCount } = await supabase
          .from('seo_generations')
          .select('*', { count: 'exact', head: true });

        // Get ratings data
        const { data: ratings } = await supabase
          .from('user_ratings')
          .select('rating');

        const ratingCount = ratings?.length || 0;
        const avgRating = ratingCount > 0 
          ? Number((ratings.reduce((sum, r) => sum + r.rating, 0) / ratingCount).toFixed(1))
          : 0;

        setStats({
          totalUsers: userCount || 0,
          totalGenerations: generationCount || 0,
          avgRating,
          ratingCount
        });
      } catch (error) {
        console.error('Error fetching real stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading };
};