/**
 * ACL (Access Control List) Hook
 * 
 * Manages user subscriptions and access to data products.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiService } from '../services/api';

interface UseACLOptions {
  /** Auto-fetch subscriptions on mount */
  autoFetch?: boolean;
}

interface UseACLResult {
  /** Set of data product identifiers the user has access to */
  subscriptions: Set<string>;
  /** Loading state */
  loading: boolean;
  /** Error message if any */
  error: string | null;
  /** Check if user has access to a specific data product */
  hasAccess: (dpIdentifier: string) => boolean;
  /** Subscribe to a data product */
  subscribe: (dpIdentifier: string, dpId: string) => Promise<boolean>;
  /** Unsubscribe from a data product */
  unsubscribe: (dpIdentifier: string, dpId: string) => Promise<boolean>;
  /** Refresh subscriptions from server */
  refresh: () => Promise<void>;
}

export function useACL(options: UseACLOptions = {}): UseACLResult {
  const { autoFetch = true } = options;
  
  const [subscriptions, setSubscriptions] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchSubscriptions = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.getMySubscriptions();
      setSubscriptions(new Set(response.subscriptions));
    } catch (err) {
      console.warn('Failed to fetch subscriptions:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch subscriptions');
      // Don't block the UI - just show everything as accessible
      setSubscriptions(new Set());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchSubscriptions();
    }
  }, [autoFetch, fetchSubscriptions]);

  const hasAccess = useCallback((dpIdentifier: string): boolean => {
    // If ACL check failed with error, grant access by default to not block UI
    // But during loading, we return false to show proper loading state
    if (error) return true;
    return subscriptions.has(dpIdentifier);
  }, [subscriptions, error]);

  const subscribe = useCallback(async (dpIdentifier: string, dpId: string): Promise<boolean> => {
    try {
      const response = await apiService.subscribe(dpIdentifier, dpId);
      
      if (response.success) {
        setSubscriptions(prev => new Set([...prev, dpIdentifier]));
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to subscribe:', err);
      setError(err instanceof Error ? err.message : 'Failed to subscribe');
      return false;
    }
  }, []);

  const unsubscribe = useCallback(async (dpIdentifier: string, dpId: string): Promise<boolean> => {
    try {
      const response = await apiService.unsubscribe(dpIdentifier, dpId);
      
      if (response.success) {
        setSubscriptions(prev => {
          const next = new Set(prev);
          next.delete(dpIdentifier);
          return next;
        });
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to unsubscribe:', err);
      setError(err instanceof Error ? err.message : 'Failed to unsubscribe');
      return false;
    }
  }, []);

  return {
    subscriptions,
    loading,
    error,
    hasAccess,
    subscribe,
    unsubscribe,
    refresh: fetchSubscriptions
  };
}

/**
 * Hook for checking access to a specific data product
 */
export function useDataProductAccess(dpIdentifier: string | undefined) {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(!!dpIdentifier);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!dpIdentifier) {
      setHasAccess(null);
      setLoading(false);
      return;
    }

    const checkAccess = async () => {
      setLoading(true);
      try {
        const response = await apiService.checkAccess(dpIdentifier);
        setHasAccess(response.hasAccess);
      } catch (err) {
        console.warn('Failed to check access:', err);
        // Grant access by default if check fails
        setHasAccess(true);
        setError(err instanceof Error ? err.message : 'Failed to check access');
      } finally {
        setLoading(false);
      }
    };

    checkAccess();
  }, [dpIdentifier]);

  return { hasAccess, loading, error };
}

export default useACL;

