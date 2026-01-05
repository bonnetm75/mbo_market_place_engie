import React from 'react';
import { LucideIcon } from 'lucide-react';
import { themeClasses, text } from '../../theme';

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  iconGradient?: string;
  rightContent?: React.ReactNode;
  variant?: 'default' | 'compact';
}

/**
 * Unified section header component for consistent styling across data product pages
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  icon: Icon,
  title,
  subtitle,
  iconGradient = 'from-blue-500 to-purple-600',
  rightContent,
  variant = 'default'
}) => {
  const isCompact = variant === 'compact';

  return (
    <div className={themeClasses(
      "flex items-center justify-between",
      isCompact ? "pb-4" : "pb-6",
      "border-b border-slate-200/60 dark:border-slate-600/40"
    )}>
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 bg-gradient-to-br ${iconGradient} rounded-xl flex items-center justify-center shadow-md`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className={themeClasses(
            isCompact ? "text-xl font-semibold" : "text-2xl font-bold",
            text.dashboard.datasetTitle
          )}>
            {title}
          </h2>
          {subtitle && (
            <p className={themeClasses("text-sm mt-0.5", text.dashboard.datasetMuted)}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {rightContent && (
        <div className="flex items-center">
          {rightContent}
        </div>
      )}
    </div>
  );
};

/**
 * Skeleton loader for section header
 */
export const SectionHeaderSkeleton: React.FC<{ variant?: 'default' | 'compact' }> = ({ 
  variant = 'default' 
}) => {
  const isCompact = variant === 'compact';
  
  return (
    <div className={themeClasses(
      "flex items-center justify-between animate-pulse",
      isCompact ? "pb-4" : "pb-6",
      "border-b border-slate-200/60 dark:border-slate-600/40"
    )}>
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-600 rounded-xl"></div>
        <div className="space-y-2">
          <div className={`${isCompact ? 'w-36 h-6' : 'w-48 h-7'} bg-slate-200 dark:bg-slate-600 rounded`}></div>
          <div className="w-24 h-3 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default SectionHeader;

