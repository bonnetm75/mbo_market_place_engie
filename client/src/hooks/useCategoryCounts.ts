/**
 * Hook for fetching and caching category counts
 * ENGIE Data Intelligence Marketplace
 * 
 * Categories are stored as UPPERCASE_SNAKE_CASE (e.g., "CUSTOMER_CONSUMPTION")
 * Use getCategoryDisplayName() from categories.ts for display
 */

import { useState, useEffect, useCallback } from 'react';
import { mockDataProducts } from '../data/mockData';

interface CategoryCountsResponse {
  counts: Record<string, number>;
  total: number;
  cached: boolean;
  cache_age_seconds: number;
}

interface UseCategoryCountsResult {
  counts: Record<string, number>;
  total: number;
  loading: boolean;
  error: string | null;
  isUsingMockData: boolean;
  refetch: () => Promise<void>;
}

// Local cache to avoid refetching on every component mount
let localCache: {
  data: CategoryCountsResponse | null;
  timestamp: number;
} = { data: null, timestamp: 0 };

const LOCAL_CACHE_TTL = 5 * 60 * 1000; // 5 minutes local cache

/**
 * Compute category counts from mock data
 * Returns counts keyed by UPPERCASE_SNAKE_CASE category
 */
function computeMockCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  
  for (const dataProduct of mockDataProducts) {
    const category = dataProduct.category as string;
    counts[category] = (counts[category] || 0) + 1;
  }
  
  return counts;
}

/**
 * Hook to fetch category counts with caching
 * Returns counts keyed by UPPERCASE_SNAKE_CASE category
 */
export function useCategoryCounts(): UseCategoryCountsResult {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  const fetchCounts = useCallback(async (forceRefresh = false) => {
    // Check local cache first (unless forcing refresh)
    const now = Date.now();
    if (!forceRefresh && localCache.data && (now - localCache.timestamp) < LOCAL_CACHE_TTL) {
      setCounts(localCache.data.counts);
      setTotal(localCache.data.total);
      setLoading(false);
      setIsUsingMockData(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analytics/category-counts');
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      // Check content type before parsing
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error(`Expected JSON but got ${contentType}`);
      }
      
      const data: CategoryCountsResponse = await response.json();
      
      // Cache the response - counts are keyed by UPPERCASE_SNAKE_CASE
      localCache = { data, timestamp: now };
      
      setCounts(data.counts);
      setTotal(data.total);
      setIsUsingMockData(false);
      
    } catch (err) {
      // This is expected when backend is not running - use mock data silently
      console.info('Using mock data for category counts (backend may not be running)');
      
      // Fallback to mock data
      const mockCounts = computeMockCounts();
      setCounts(mockCounts);
      setTotal(mockDataProducts.length);
      setIsUsingMockData(true);
      setError(null); // Don't show error, we have fallback data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCounts();
  }, [fetchCounts]);

  return {
    counts,
    total,
    loading,
    error,
    isUsingMockData,
    refetch: () => fetchCounts(true),
  };
}

/**
 * Get count for a specific category
 * @param counts - The counts object from useCategoryCounts
 * @param category - The category key (UPPERCASE_SNAKE_CASE, e.g., "CUSTOMER_CONSUMPTION")
 */
export function getCategoryCount(
  counts: Record<string, number>,
  category: string
): number {
  return counts[category] || 0;
}
