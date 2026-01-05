import { useState, useEffect, useCallback } from 'react';
import { apiService, DatasetPreview } from '../services/api';

interface UseSampleDataResult {
  data: any[];
  columns: string[];
  loading: boolean;
  error: string | null;
  dataSource: string;
  refetch: () => void;
}

export const useSampleData = (datasetId: string, enabled: boolean = true): UseSampleDataResult => {
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<string>('api');

  const fetchData = useCallback(async () => {
    if (!enabled || !datasetId) return;

    setLoading(true);
    setError(null);

    try {
      // Use the preview endpoint (both endpoints now have the same behavior)
      const preview: DatasetPreview = await apiService.getDatasetPreview(datasetId, 15);
      setData(preview.sample_data);
      setColumns(preview.columns);
      setDataSource(preview.data_source);
      setError(null);
      
    } catch (err) {
      // If API call fails, use fallback data
      console.warn('Preview API failed, using fallback data:', err);
      const fallbackResult = apiService.getFallbackSampleData();
      setData(fallbackResult.data);
      setColumns(fallbackResult.columns);
      setDataSource('fallback');
      setError(err instanceof Error ? err.message : 'No sample data available');
    } finally {
      setLoading(false);
    }
  }, [datasetId, enabled]);

  useEffect(() => {
    fetchData();
  }, [datasetId, enabled]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    columns,
    loading,
    error,
    dataSource,
    refetch
  };
}; 