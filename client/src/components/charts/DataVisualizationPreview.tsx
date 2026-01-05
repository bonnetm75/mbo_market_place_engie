import React from 'react';
import { CheckCircle, Database, Lock, AlertCircle, RefreshCw, Sparkles } from 'lucide-react';
import { Dataset } from '../../types/dataset';
import { LoadingAnimation } from '../common/LoadingAnimation';
import { themeClasses, text } from '../../theme';
import { SectionHeader } from '../common/SectionHeader';

interface DataVisualizationPreviewProps {
  data: any[];
  columns: string[];
  dataset: Dataset;
  loading: boolean;
  userHasAccess?: boolean; // Optional - defaults to true as all data products are available
  onRequestAccess?: () => void;
  dataSource?: string;
  onRefresh?: () => void;
  lastUpdated?: Date | null;
}

export const DataVisualizationPreview: React.FC<DataVisualizationPreviewProps> = ({
  data,
  columns,
  dataset,
  loading,
  userHasAccess = true, // All data products are available by default
  onRequestAccess = () => {},
  dataSource = 'api',
  onRefresh,
  lastUpdated
}) => {
  const renderAccessDeniedPlaceholder = (title: string, description: string) => (
    <div className={themeClasses(
      "bg-gradient-to-br rounded-2xl p-8 border-2 border-dashed text-center",
      "from-slate-50 to-slate-100 dark:from-slate-700/50 dark:to-slate-600/50",
      "border-slate-300 dark:border-slate-600"
    )}>
      <Lock className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
      <h3 className={themeClasses(
        "text-lg font-semibold mb-2",
        "text-slate-700 dark:text-slate-300"
      )}>{title}</h3>
      <p className={themeClasses(
        "mb-4",
        "text-slate-500 dark:text-slate-400"
      )}>{description}</p>
      <button
        onClick={onRequestAccess}
        className={themeClasses(
          "px-6 py-2 rounded-lg font-medium transition-colors",
          "bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
        )}
      >
        Request Access
      </button>
    </div>
  );

  return (
    <div className={themeClasses(
      "rounded-2xl overflow-hidden",
      "bg-white dark:bg-slate-800/95",
      "shadow-lg dark:shadow-xl",
      "border border-slate-200/60 dark:border-slate-700/60"
    )}>
      {/* Header */}
      <div className="px-6 py-5">
        <SectionHeader
          icon={Database}
          title="Dataset Preview"
          iconGradient="from-[#00AAFF] to-[#23D2B5]"
          rightContent={
            <div className="flex items-center space-x-3">
              {userHasAccess ? (
                <div className={themeClasses(
                  "flex items-center space-x-2 px-3 py-1.5 border rounded-lg",
                  "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-600"
                )}>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Access Granted</span>
                </div>
              ) : (
                <div className={themeClasses(
                  "flex items-center space-x-2 px-3 py-1.5 border rounded-lg",
                  "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-600"
                )}>
                  <Lock className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                  <span className="text-xs font-semibold text-red-700 dark:text-red-300">Access Required</span>
                </div>
              )}
              {onRefresh && (
                <button
                  onClick={onRefresh}
                  disabled={loading}
                  className={themeClasses(
                    "flex items-center space-x-2 px-3 py-1.5 rounded-lg font-medium text-xs transition-all",
                    "bg-blue-600 hover:bg-blue-700 text-white",
                    loading && "opacity-60 cursor-not-allowed"
                  )}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
                </button>
              )}
            </div>
          }
        />
      </div>

      {/* Main Content Area */}
      <div className="p-8">

      {loading ? (
        <LoadingAnimation
          variant={dataSource === 'databricks_sql_warehouse' ? 'databricks' : 'default'}
          title="Loading Dataset Preview..."
          subtitle={`Fetching real-time data from ${dataSource === 'databricks_sql_warehouse' ? 'Databricks SQL Warehouse' : 'backend API'}`}
        />
      ) : userHasAccess ? (
        <>
          {data && data.length > 0 && columns && columns.length > 0 ? (
            <div className="space-y-6">
              {/* Enhanced Data Table - Dark Mode Compatible */}
              <div className={themeClasses(
                "border-2 rounded-2xl overflow-hidden shadow-sm",
                "border-slate-200 dark:border-slate-600"
              )}>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className={themeClasses(
                        "bg-gradient-to-r border-b-2",
                        "from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-slate-600/50",
                        "border-slate-200 dark:border-slate-600"
                      )}>
                        {columns.map((column, index) => (
                          <th
                            key={index}
                            className={themeClasses(
                              "px-6 py-4 text-left text-xs font-bold uppercase tracking-wider",
                              "text-navy-800 dark:text-slate-200"
                            )}
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className={themeClasses(
                      "bg-white dark:bg-slate-800"
                    )}>
                      {data.slice(0, 10).map((row, rowIndex) => (
                        <tr key={rowIndex} className={themeClasses(
                          "border-b transition-all duration-200",
                          "border-slate-100 dark:border-slate-700",
                          "hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50",
                          "dark:hover:from-slate-700/50 dark:hover:to-slate-600/50"
                        )}>
                          {columns.map((column, colIndex) => (
                            <td
                              key={colIndex}
                              className={themeClasses(
                                "px-6 py-4 whitespace-nowrap text-sm font-medium",
                                "text-slate-700 dark:text-slate-300"
                              )}
                            >
                              {row[column] !== null && row[column] !== undefined
                                ? String(row[column])
                                : '-'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Enhanced Footer - Dark Mode Compatible */}
              <div className={themeClasses(
                "mt-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 pt-6 border-t",
                "border-slate-200 dark:border-slate-600"
              )}>
                <div className="flex flex-wrap items-center gap-6">
                  <div className={themeClasses(
                    "flex items-center space-x-2 text-sm",
                    "text-slate-500 dark:text-slate-400"
                  )}>
                    <CheckCircle className="w-4 h-4" />
                    <span>Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Never'}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Elegant "Coming Soon" placeholder when no data available
            <div className="flex flex-col items-center justify-center min-h-[280px] text-center py-8">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center mb-6 shadow-lg">
                <Database className="w-10 h-10 text-slate-400 dark:text-slate-500" />
              </div>
              <h4 className={themeClasses(
                "text-xl font-semibold mb-2",
                "text-slate-700 dark:text-slate-200"
              )}>
                Preview Coming Soon
              </h4>
              <p className={themeClasses(
                "text-sm max-w-md mb-5",
                "text-slate-500 dark:text-slate-400"
              )}>
                The data preview for this product is currently being prepared. 
                Check back soon to explore sample data and schema information.
              </p>
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#00AAFF]/10 to-[#23D2B5]/10 dark:from-[#00AAFF]/20 dark:to-[#23D2B5]/20 rounded-full border border-[#00AAFF]/20 dark:border-[#00AAFF]/30">
                <Sparkles className="w-4 h-4 text-[#00AAFF]" />
                <span className="text-sm font-medium text-[#00AAFF]">
                  In Development
                </span>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderAccessDeniedPlaceholder(
            "Dataset Preview",
            "View sample data and column structure"
          )}
          {renderAccessDeniedPlaceholder(
            "Data Summary", 
            "Access dataset statistics and metadata"
          )}
        </div>
      )}
      </div>
    </div>
  );
};