import { useState, useEffect, useCallback } from 'react';
import { apiService, DatasetPreview } from '../services/api';

interface UseDatasetPreviewResult {
  data: any[];
  columns: string[];
  loading: boolean;
  error: string | null;
  dataSource: string;
  lastUpdated: Date | null;
  refetch: () => void;
}

export const useDatasetPreview = (datasetId: string, enabled: boolean = true): UseDatasetPreviewResult => {
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<string>('api');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPreviewData = useCallback(async () => {
    if (!enabled || !datasetId) return;

    setLoading(true);
    setError(null);

    try {
      const preview: DatasetPreview = await apiService.getDatasetPreview(datasetId, 15);
      
      // Filter out _rescued_data column from both columns and data
      const filteredColumns = preview.columns.filter(col => col !== '_rescued_data');
      const filteredData = preview.sample_data.map(row => {
        const { _rescued_data, ...filteredRow } = row;
        return filteredRow;
      });
      
      setData(filteredData);
      setColumns(filteredColumns);
      setDataSource(preview.data_source);
      setLastUpdated(new Date());
      setError(null);
      
    } catch (err) {
      console.warn('Preview API failed:', err);
      // Don't use fallback data - show "Coming Soon" placeholder instead
      setData([]);
      setColumns([]);
      setDataSource('unavailable');
      setLastUpdated(null);
      setError(err instanceof Error ? err.message : 'No sample data available');
    } finally {
      setLoading(false);
    }
  }, [datasetId, enabled]);

  useEffect(() => {
    fetchPreviewData();
  }, [datasetId, enabled]);

  const refetch = useCallback(() => {
    fetchPreviewData();
  }, [fetchPreviewData]);

  return {
    data,
    columns,
    loading,
    error,
    dataSource,
    lastUpdated,
    refetch
  };
};
