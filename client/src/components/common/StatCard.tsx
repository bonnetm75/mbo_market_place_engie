import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { themeClasses, bg, text, border } from '../../theme/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  change?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

const StatCard = ({ title, value, icon, change, className }: StatCardProps) => {
  return (
    <div className={themeClasses(
      "rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden border",
      bg.dashboard.elegantCard,
      bg.dashboard.beautifulBorder,
      bg.dashboard.accentBorder,
      bg.dashboard.cardShadow,
      className
    )}>
      {/* Background Pattern */}
      <div className={themeClasses(
        "absolute top-0 right-0 w-20 h-20 rounded-bl-full",
        bg.dashboard.statCardPattern
      )}></div>
      
      <div className="relative">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <p className={themeClasses('text-sm font-medium mb-1', text.dashboard.statTitle)}>{title}</p>
            <h3 className={themeClasses(
              'text-2xl lg:text-3xl font-bold transition-colors',
              text.dashboard.statValue,
              'group-hover:text-blue-600 dark:group-hover:text-blue-400'
            )}>
              {value}
            </h3>
          </div>
          
          <div className={themeClasses(
            'w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300 group-hover:scale-110',
            bg.dashboard.statCardIcon
          )}>
            {icon}
          </div>
        </div>
        
        {change && (
          <div className="flex items-center justify-between">
            <div className={cn(
              "flex items-center space-x-1 text-sm font-medium px-3 py-1 rounded-full",
              change.isPositive 
                ? "text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/30" 
                : "text-crimson-700 dark:text-crimson-300 bg-crimson-100 dark:bg-crimson-900/30"
            )}>
              {change.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{change.isPositive ? '+' : ''}{change.value}%</span>
            </div>
            <span className={themeClasses('text-xs', text.dashboard.statTitle)}>from last period</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;