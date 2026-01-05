import { useState, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Dataset, ReasoningStep } from '../services/api';

interface StreamingSearchResult {
  datasets: Dataset[];
  reasoningSteps: ReasoningStep[];
  reportSummary: string | null;
  generatedSql: string | null;
  isLoading: boolean;
  isFinal: boolean;
  error: string | null;
  search: (query: string, category?: string) => void;
  cancel: () => void;
}

export const useStreamingSearch = (): StreamingSearchResult => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [reasoningSteps, setReasoningSteps] = useState<ReasoningStep[]>([]);
  const [reportSummary, setReportSummary] = useState<string | null>(null);
  const [generatedSql, setGeneratedSql] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFinal, setIsFinal] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  const search = useCallback((query: string, category?: string) => {
    // Cancel any existing search
    cancel();
    
    // Reset state
    setDatasets([]);
    setReasoningSteps([]);
    setReportSummary(null);
    setGeneratedSql(null);
    setError(null);
    setIsLoading(true);
    setIsFinal(false);
    
    // Create new abort controller
    const abortController = new AbortController();
    abortControllerRef.current = abortController;
    
    // Build URL
    const params = new URLSearchParams({ q: query });
    if (category) params.set('category', category);
    const url = `/api/dataproducts/search/stream?${params.toString()}`;
    
    // Start SSE connection
    fetch(url, { signal: abortController.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('No response body');
        }
        
        const decoder = new TextDecoder();
        let buffer = '';
        
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          
          // Process complete SSE messages
          const lines = buffer.split('\n\n');
          buffer = lines.pop() || ''; // Keep incomplete message in buffer
          
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            
            try {
              const data = JSON.parse(line.slice(6));
              
              // Use flushSync to force immediate re-render for streaming updates
              switch (data.type) {
                case 'step':
                  flushSync(() => {
                    setReasoningSteps(prev => {
                      const stepKey = `${data.step.type}:${data.step.title}`;
                      const existingIndex = prev.findIndex(
                        s => `${s.type}:${s.title}` === stepKey
                      );
                      
                      if (existingIndex >= 0) {
                        const updated = [...prev];
                        updated[existingIndex] = data.step;
                        return updated;
                      }
                      return [...prev, data.step];
                    });
                  });
                  break;
                  
                case 'results':
                  flushSync(() => {
                    setDatasets(data.data || []);
                    setReportSummary(data.report_summary || null);
                    setGeneratedSql(data.sql || null);
                    setIsFinal(true);
                    setIsLoading(false);
                  });
                  break;
                  
                case 'error':
                  flushSync(() => {
                    setError(data.message);
                    setIsLoading(false);
                    setIsFinal(true);
                  });
                  break;
                  
                case 'fallback':
                  break;
              }
            } catch (e) {
              console.warn('Failed to parse SSE message:', line);
            }
          }
        }
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          // Search was cancelled
          return;
        }
        console.error('Streaming search error:', err);
        setError(err.message);
        setIsLoading(false);
        setIsFinal(true);
      });
  }, [cancel]);

  return {
    datasets,
    reasoningSteps,
    reportSummary,
    generatedSql,
    isLoading,
    isFinal,
    error,
    search,
    cancel
  };
};

export default useStreamingSearch;

