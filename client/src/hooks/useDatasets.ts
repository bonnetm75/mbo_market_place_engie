/**
 * React hooks for dataset management using the backend API
 * Falls back to mock data when backend is unavailable
 */

import { useState, useEffect, useCallback } from 'react';
import { apiService, Dataset, DatasetListResponse, DatasetStats, DatasetSearchResponse, ReasoningStep } from '../services/api';
import { mockDataProducts, analyticsData } from '../data/mockData';
import { DataProduct } from '../types/dataproduct';

// Helper to check if error should trigger fallback to mock data
// This includes network errors AND API errors (404, 500, etc.)
const shouldUseFallbackData = (error: unknown): boolean => {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      // Network errors (backend not running)
      message.includes('failed to fetch') ||
      message.includes('network error') ||
      message.includes('networkerror') ||
      message.includes('net::err') ||
      message.includes('econnrefused') ||
      message.includes('timeout') ||
      // API errors (backend running but endpoint not implemented)
      message.includes('api error') ||
      message.includes('404') ||
      message.includes('not found') ||
      message.includes('500') ||
      message.includes('internal server error') ||
      message.includes('502') ||
      message.includes('503') ||
      message.includes('endpoint not found')
    );
  }
  return false;
};

// Convert mock data product to API dataset format
const convertMockToApiDataset = (mock: DataProduct): Dataset => ({
  id: mock.id,
  title: mock.title,
  description: mock.description,
  category: mock.category as string,
  type: mock.category as string,
  provider: mock.provider.name,
  size: 'N/A',
  format: 'DELTA SHARING',
  last_updated: mock.lastUpdated,
  access_type: 'public',
  tags: mock.tags,
  sample_data: [],
  columns: [],
  row_count: mock.downloadCount,
  file_size: undefined,
  schema: undefined,
  metadata: {
    rating: mock.rating,
    ratingsCount: mock.ratingsCount,
    downloadCount: mock.downloadCount,
    qualityScore: mock.qualityScore,
    previewImage: mock.previewImage,
    frequency: mock.frequency,
    sampleAvailable: mock.sampleAvailable,
    providerId: mock.provider.id,
    trending: mock.trending,
    dpIdentifier: mock.dpIdentifier,
    valueProposition: mock.valueProposition,
    consumerPersona: mock.consumerPersona,
  },
  curatedProducts: mock.curatedProducts,
  // Pass through consumerPersona directly as well for components that use it
  consumerPersona: mock.consumerPersona,
});

// ========================================
// Dataset List Hook
// ========================================

interface UseDatasetOptions {
  page?: number;
  limit?: number;
  category?: string;
  type?: string;
  enabled?: boolean;
}

interface UseDatasetResult {
  datasets: Dataset[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  isUsingMockData: boolean;
}

export const useDatasets = (options: UseDatasetOptions = {}): UseDatasetResult => {
  const { page = 1, limit = 20, category, type, enabled = true } = options;
  
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  const fetchDatasets = useCallback(async () => {
    if (!enabled) return;

    setLoading(true);
    setError(null);

    try {
      const response: DatasetListResponse = await apiService.getDatasets({
        page,
        limit,
        category,
        type
      });

      setDatasets(response.data);
      setTotal(response.total);
      setIsUsingMockData(false);
    } catch (err) {
      // Log the error to console for debugging
      console.warn('⚠️ API Error loading datasets:', err instanceof Error ? err.message : err);
      
      // Always fall back to mock data for any API/network errors
      if (shouldUseFallbackData(err)) {
        console.log('📦 Using fallback mock data for datasets');
        let filteredMocks = mockDataProducts;
        
        // Apply category filter if provided
        if (category) {
          filteredMocks = filteredMocks.filter(d => d.category === category);
        }
        
        // Apply pagination
        const start = (page - 1) * limit;
        const paginatedMocks = filteredMocks.slice(start, start + limit);
        
        setDatasets(paginatedMocks.map(convertMockToApiDataset));
        setTotal(filteredMocks.length);
        setIsUsingMockData(true);
        setError(null); // No error shown - using fallback data
      } else {
        // Unexpected error - still try to use fallback data
        console.log('📦 Unexpected error, falling back to mock data');
        setDatasets(mockDataProducts.map(convertMockToApiDataset));
        setTotal(mockDataProducts.length);
        setIsUsingMockData(true);
        setError(null); // Don't show error, we have fallback data
      }
    } finally {
      setLoading(false);
    }
  }, [page, limit, category, type, enabled]);

  useEffect(() => {
    fetchDatasets();
  }, [page, limit, category, type, enabled]);

  const refetch = useCallback(async () => {
    await fetchDatasets();
  }, [fetchDatasets]);

  return {
    datasets,
    total,
    page,
    limit,
    loading,
    error,
    refetch,
    isUsingMockData
  };
};

// ========================================
// Single Dataset Hook
// ========================================

interface UseSingleDatasetResult {
  dataset: Dataset | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  isUsingMockData: boolean;
}

export const useDataset = (id: string, enabled: boolean = true): UseSingleDatasetResult => {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  const fetchDataset = useCallback(async () => {
    if (!enabled || !id) return;

    setLoading(true);
    setError(null);

    try {
      const data = await apiService.getDataset(id);
      setDataset(data);
      setIsUsingMockData(false);
    } catch (err) {
      // Log the error to console for debugging
      console.warn(`⚠️ API Error loading dataset ${id}:`, err instanceof Error ? err.message : err);
      
      // Always try to find in mock data for any error
      console.log('📦 Using fallback mock data for dataset:', id);
      const mockDataset = mockDataProducts.find(d => d.id === id);
      if (mockDataset) {
        setDataset(convertMockToApiDataset(mockDataset));
        setIsUsingMockData(true);
        setError(null); // No error shown - using fallback data
      } else {
        // Dataset not found in mock data either
        setError('Dataset not found');
      setDataset(null);
        setIsUsingMockData(false);
      }
    } finally {
      setLoading(false);
    }
  }, [id, enabled]);

  useEffect(() => {
    fetchDataset();
  }, [id, enabled]);

  const refetch = useCallback(async () => {
    await fetchDataset();
  }, [fetchDataset]);

  return {
    dataset,
    loading,
    error,
    refetch,
    isUsingMockData
  };
};

// ========================================
// Dataset Search Hook
// ========================================

export type SearchMode = 'classic' | 'semantic';

interface UseDatasetSearchOptions {
  query: string;
  category?: string;
  type?: string;
  mode?: SearchMode;
  enabled?: boolean;
}

interface UseDatasetSearchResult {
  datasets: Dataset[];
  total: number;
  loading: boolean;
  error: string | null;
  search: (query: string, filters?: { category?: string; type?: string; mode?: SearchMode }) => Promise<void>;
  isUsingMockData: boolean;
  searchMode: SearchMode;
  generatedSql?: string;
  // Deep Research fields
  reportSummary?: string;
  reasoningSteps: ReasoningStep[];
  isFinal: boolean;
}

export const useDatasetSearch = (options: UseDatasetSearchOptions): UseDatasetSearchResult => {
  const { query: initialQuery, category, type, mode = 'classic', enabled = true } = options;
  
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);
  const [searchMode, setSearchMode] = useState<SearchMode>(mode);
  const [generatedSql, setGeneratedSql] = useState<string | undefined>();
  // Deep Research fields
  const [reportSummary, setReportSummary] = useState<string | undefined>();
  const [reasoningSteps, setReasoningSteps] = useState<ReasoningStep[]>([]);
  const [isFinal, setIsFinal] = useState(true);

  const performSearch = useCallback(async (
    searchQuery: string, 
    filters: { category?: string; type?: string; mode?: SearchMode } = {}
  ) => {
    if (!searchQuery.trim()) {
      setDatasets([]);
      setTotal(0);
      return;
    }

    setLoading(true);
    setError(null);

    const searchModeToUse = filters.mode || mode;

    try {
      const response: DatasetSearchResponse = await apiService.searchDatasets({
        query: searchQuery,
        category: filters.category || category,
        type: filters.type || type,
        mode: searchModeToUse
      });

      setDatasets(response.data);
      setTotal(response.total);
      setSearchMode(response.search_mode || searchModeToUse);
      setGeneratedSql(response.generated_sql);
      setReportSummary(response.report_summary);
      setReasoningSteps(response.reasoning_steps || []);
      setIsFinal(response.is_final ?? true);
      setIsUsingMockData(false);
    } catch (err) {
      // Log the error to console for debugging
      console.warn('⚠️ API Error searching datasets:', err instanceof Error ? err.message : err);
      
      // Always fall back to searching in mock data for any error
      console.log('📦 Using fallback mock data for search');
      const query = searchQuery.toLowerCase();
      let results = mockDataProducts.filter(d => 
        d.title.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.tags.some(tag => tag.toLowerCase().includes(query)) ||
        d.provider.name.toLowerCase().includes(query)
      );
      
      // Apply category filter
      if (filters.category || category) {
        const catFilter = filters.category || category;
        results = results.filter(d => d.category === catFilter);
      }
      
      setDatasets(results.map(convertMockToApiDataset));
      setTotal(results.length);
      setSearchMode('classic');
      setGeneratedSql(undefined);
      setReportSummary(undefined);
      setReasoningSteps([]);
      setIsFinal(true);
      setIsUsingMockData(true);
      setError(null); // No error shown - using fallback data
    } finally {
      setLoading(false);
    }
  }, [category, type, mode]);

  useEffect(() => {
    if (enabled && initialQuery) {
      performSearch(initialQuery, { category, type, mode });
    }
  }, [enabled, initialQuery, category, type, mode, performSearch]);

  const search = useCallback(async (
    query: string, 
    filters: { category?: string; type?: string; mode?: SearchMode } = {}
  ) => {
    await performSearch(query, filters);
  }, [performSearch]);

  return {
    datasets,
    total,
    loading,
    error,
    search,
    isUsingMockData,
    searchMode,
    generatedSql,
    reportSummary,
    reasoningSteps,
    isFinal
  };
};

// ========================================
// Dataset Statistics Hook
// ========================================

interface UseDatasetStatsResult {
  stats: DatasetStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  isUsingMockData: boolean;
}

export const useDatasetStats = (enabled: boolean = true): UseDatasetStatsResult => {
  const [stats, setStats] = useState<DatasetStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  const fetchStats = useCallback(async () => {
    if (!enabled) return;

    setLoading(true);
    setError(null);

    try {
      console.log('🔍 Fetching dataset stats from API...');
      const data = await apiService.getDatasetStats();
      console.log('✅ Dataset stats received:', data);
      setStats(data);
      setIsUsingMockData(false);
    } catch (err) {
      // Log the error to console for debugging
      console.warn('⚠️ API Error fetching dataset stats:', err instanceof Error ? err.message : err);
      
      // Always fall back to mock analytics data for any error
      console.log('📦 Using fallback mock statistics');
      const mockStats: DatasetStats = {
        total_datasets: analyticsData.totalDataProducts,
        categories: analyticsData.categoryBreakdown.map(c => ({
          name: c.category,
          count: c.count
        })),
        providers: [
          { name: 'ENGIE Grid Solutions', count: 3 },
          { name: 'ENGIE Renewables', count: 4 },
          { name: 'ENGIE Trading', count: 2 },
        ],
        data_formats: [
          { name: 'DELTA SHARING', count: 20 },
          { name: 'CSV', count: 15 },
          { name: 'Parquet', count: 10 },
          { name: 'JSON', count: 8 },
        ],
        access_types: [
          { name: 'RESTRICTED', count: 18 },
          { name: 'PUBLIC', count: 2 },
        ],
        total_size_gb: 150.5,
        last_updated: new Date().toISOString(),
      };
      setStats(mockStats);
      setIsUsingMockData(true);
      setError(null); // No error shown - using fallback data
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    fetchStats();
  }, [enabled]);

  const refetch = useCallback(async () => {
    await fetchStats();
  }, [fetchStats]);

  return {
    stats,
    loading,
    error,
    refetch,
    isUsingMockData
  };
};

// ========================================
// System Health Hook
// ========================================

interface UseHealthResult {
  health: any | null;
  isHealthy: boolean;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useHealth = (enabled: boolean = true): UseHealthResult => {
  const [health, setHealth] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = useCallback(async () => {
    if (!enabled) return;

    setLoading(true);
    setError(null);

    try {
      const data = await apiService.getHealth();
      setHealth(data);
    } catch (err) {
      // Health check failing is expected when backend is down or API not implemented
      // Log to console but don't show error to user
      console.warn('⚠️ Health check failed:', err instanceof Error ? err.message : err);
      console.log('📦 Backend unavailable or API not implemented, using offline state');
      setHealth({ status: 'offline', message: 'Backend unavailable, using mock data' });
      setError(null); // No error shown to user
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    fetchHealth();
  }, [enabled]);

  const refetch = useCallback(async () => {
    await fetchHealth();
  }, [fetchHealth]);

  const isHealthy = health?.status === 'healthy';

  return {
    health,
    isHealthy,
    loading,
    error,
    refetch
  };
};
