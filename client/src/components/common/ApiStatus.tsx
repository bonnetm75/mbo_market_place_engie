import { useState, useEffect } from 'react';
import { useHealth } from '../../hooks/useDatasets';
import { apiService } from '../../services/api';

interface ApiStatusProps {
  compact?: boolean;
}

const ApiStatus: React.FC<ApiStatusProps> = ({ compact = false }) => {
  const { health, isHealthy, loading, error, refetch } = useHealth();
  const [lastChecked, setLastChecked] = useState<Date>(new Date());

  useEffect(() => {
    setLastChecked(new Date());
  }, [health]);

  const getStatusColor = () => {
    if (loading) return 'text-yellow-600';
    if (error) return 'text-red-600';
    if (isHealthy) return 'text-green-600';
    return 'text-orange-600';
  };

  const getStatusText = () => {
    if (loading) return 'Checking...';
    if (error) return 'Disconnected';
    if (isHealthy) return 'Connected';
    if (health?.status === 'degraded') return 'Degraded';
    return 'Unknown';
  };

  const getStatusIcon = () => {
    if (loading) return '🔄';
    if (error) return '❌';
    if (isHealthy) return '✅';
    if (health?.status === 'degraded') return '⚠️';
    return '❓';
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm">{getStatusIcon()}</span>
        <span className={`text-sm font-medium ${getStatusColor()}`}>
          API: {getStatusText()}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">API Status</h3>
        <button
          onClick={() => refetch()}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          disabled={loading}
        >
          {loading ? 'Checking...' : 'Refresh'}
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-neutral-700">Connection:</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm">{getStatusIcon()}</span>
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {getStatusText()}
            </span>
          </div>
        </div>

        {health && (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Database:</span>
              <span className={`text-sm ${health.database.connected ? 'text-green-600' : 'text-orange-600'}`}>
                {health.database.connected ? '✅ Connected' : health.database.fallback_mode ? '⚠️ Fallback Mode' : '❌ Disconnected'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Environment:</span>
              <span className="text-sm text-neutral-600 capitalize">
                {health.environment}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Version:</span>
              <span className="text-sm text-neutral-600">
                {health.version}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Uptime:</span>
              <span className="text-sm text-neutral-600">
                {Math.floor(health.uptime_seconds / 60)} minutes
              </span>
            </div>
          </>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-neutral-700">Last Checked:</span>
          <span className="text-sm text-neutral-600">
            {lastChecked.toLocaleTimeString()}
          </span>
        </div>

        {error && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {health?.database.error && (
          <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-md">
            <p className="text-sm text-orange-700">
              Database: {health.database.error}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-neutral-200">
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">
            API URL: {apiService.isConfigured() ? '✅' : '❌'}
          </span>
          <button
            onClick={() => apiService.debugConfig()}
            className="text-xs text-neutral-500 hover:text-neutral-700"
          >
            Debug
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiStatus;
