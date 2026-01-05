/**
 * React hooks for OpenTelemetry observability integration.
 */

import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
// Telemetry hooks disabled for now - using backend OpenTelemetry only
// import { telemetry } from './databricks-telemetry';

/**
 * Hook to automatically track page views when the route changes.
 */
export const usePageTracking = (userId?: string) => {
  const location = useLocation();

  useEffect(() => {
    const pageName = location.pathname + location.search;
    // telemetry.trackPageView(pageName, userId); // Disabled for now
    console.log(`Page view: ${pageName} (user: ${userId})`);
  }, [location, userId]);
};

/**
 * Hook to track dataset interactions.
 */
export const useDatasetTracking = () => {
  const trackDatasetView = useCallback((datasetId: string, datasetTitle: string, userId?: string) => {
    // telemetry.trackDatasetView(datasetId, datasetTitle, userId); // Disabled for now
    console.log(`Dataset view: ${datasetId} - ${datasetTitle} (user: ${userId})`);
  }, []);

  const trackDatasetDownload = useCallback((datasetId: string, datasetTitle: string, userId?: string) => {
    // telemetry.trackDatasetDownload(datasetId, datasetTitle, userId); // Disabled for now
    console.log(`Dataset download: ${datasetId} - ${datasetTitle} (user: ${userId})`);
  }, []);

  return {
    trackDatasetView,
    trackDatasetDownload,
  };
};

/**
 * Hook to track search interactions.
 */
export const useSearchTracking = () => {
  const trackSearchQuery = useCallback((query: string, resultsCount: number, userId?: string) => {
    // telemetry.trackSearchQuery(query, resultsCount, userId); // Disabled for now
    console.log(`Search query: ${query} (${resultsCount} results, user: ${userId})`);
  }, []);

  return {
    trackSearchQuery,
  };
};

/**
 * Hook to track general user actions.
 */
export const useUserActionTracking = () => {
  const trackUserAction = useCallback((action: string, details: Record<string, any> = {}) => {
    // telemetry.trackUserAction(action, details); // Disabled for now
    console.log(`User action: ${action}`, details);
  }, []);

  return {
    trackUserAction,
  };
};

/**
 * Hook to track performance metrics.
 */
export const usePerformanceTracking = () => {
  const trackLoadTime = useCallback((componentName: string, loadTime: number) => {
    // telemetry.trackPerformance('component_load_time', loadTime, 'ms'); // Disabled for now
    console.log(`Performance: ${componentName} loaded in ${loadTime}ms`);
  }, []);

  const trackError = useCallback((error: Error, componentName?: string) => {
    // telemetry.trackError(error, componentName); // Disabled for now
    console.error(`Error in ${componentName}:`, error);
  }, []);

  return {
    trackLoadTime,
    trackError,
  };
};
