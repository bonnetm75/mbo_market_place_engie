import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { BarChart3, TrendingUp } from 'lucide-react';
import { themeClasses, bg, text, border } from '../../theme/utils';

interface BarChartProps {
  data: any[];
  xKey: string;
  yKey: string;
  title?: string;
  color?: string;
  minimal?: boolean;
}

const BarChart = ({ 
  data, 
  xKey, 
  yKey, 
  title,
  color = '#000835',
  minimal = false
}: BarChartProps) => {
  
  // Calculate trend
  const currentValue = data[data.length - 1]?.[yKey] || 0;
  const previousValue = data[data.length - 2]?.[yKey] || 0;
  const trendPercentage = previousValue !== 0 ? ((currentValue - previousValue) / previousValue) * 100 : 0;
  const isPositiveTrend = trendPercentage > 0;

  const chartContent = (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 20,
        }}
      >
        <defs>
          <linearGradient id={`gradient-${yKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.9}/>
            <stop offset="95%" stopColor={color} stopOpacity={0.6}/>
          </linearGradient>
        </defs>
        
        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke="var(--grid-color)" 
          opacity={0.7}
          horizontal={true}
          vertical={false}
        />
        
        <XAxis 
          dataKey={xKey} 
          tick={{ fontSize: 12, fill: 'var(--text-color)', fontWeight: 500 }}
          axisLine={{ stroke: 'var(--grid-color)', strokeWidth: 1 }}
          tickLine={{ stroke: 'var(--grid-color)' }}
          tickMargin={10}
        />
        
        <YAxis 
          tick={{ fontSize: 12, fill: 'var(--text-color)', fontWeight: 500 }}
          axisLine={{ stroke: 'var(--grid-color)', strokeWidth: 1 }}
          tickLine={{ stroke: 'var(--grid-color)' }}
          tickMargin={10}
        />
        
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'var(--tooltip-bg)', 
            border: '1px solid var(--grid-color)',
            borderRadius: '12px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-color)'
          }}
          labelStyle={{ color: 'var(--text-color)', fontWeight: 600, marginBottom: '4px' }}
          cursor={{ fill: 'rgba(46, 91, 186, 0.1)', radius: 4 }}
        />
        
        <Bar 
          dataKey={yKey} 
          fill={`url(#gradient-${yKey})`}
          radius={[6, 6, 0, 0]}
          animationDuration={1500}
          animationEasing="ease-out"
        />
      </RechartsBarChart>
    </ResponsiveContainer>
  );

  if (minimal) {
    return chartContent;
  }

  return (
    <div 
      className={themeClasses(
        'p-6 group transition-all duration-500 rounded-xl border hover:-translate-y-1',
        bg.dashboard.elegantCard,
        bg.dashboard.beautifulBorder,
        bg.dashboard.accentBorder,
        bg.dashboard.cardShadow
      )}
      style={{
        '--grid-color': 'rgb(226 232 240)', // slate-200 for light mode
        '--text-color': 'rgb(71 85 105)', // slate-600 for light mode
        '--tooltip-bg': 'white'
      } as React.CSSProperties}
    >
      <style>
        {`
          .dark [style*="--grid-color"] {
            --grid-color: rgb(100 116 139) !important;
          }
          .dark [style*="--text-color"] {
            --text-color: rgb(255 255 255) !important;
          }
          .dark [style*="--tooltip-bg"] {
            --tooltip-bg: rgb(30 41 59) !important;
          }
        `}
      </style>
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={themeClasses(
            'w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-300 group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300 shadow-lg',
            bg.dashboard.statCardIcon
          )}>
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h3 className={themeClasses(
              'text-lg font-bold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-300',
              text.dashboard.chartTitle
            )}>
              {title}
            </h3>
            <p className={themeClasses('text-sm', text.dashboard.chartSubtitle)}>Monthly intelligence metrics</p>
          </div>
        </div>
        
        {/* Trend Indicator */}
        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${
          isPositiveTrend 
            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' 
            : 'bg-crimson-100 dark:bg-crimson-900/30 text-crimson-700 dark:text-crimson-300'
        }`}>
          <TrendingUp className={`w-3 h-3 ${isPositiveTrend ? '' : 'rotate-180'}`} />
          <span>{isPositiveTrend ? '+' : ''}{trendPercentage.toFixed(1)}%</span>
        </div>
      </div>
      
      {/* Chart Container */}
      <div className="h-72">
        {chartContent}
      </div>
      
      {/* Summary */}
      <div className={themeClasses('mt-4 pt-4 border-t', border.dashboard.section)}>
        <div className="flex items-center justify-between text-sm">
          <span className={themeClasses(text.dashboard.activityText)}>Latest Value</span>
          <span className={themeClasses('font-semibold', text.dashboard.chartTitle)}>
            {typeof currentValue === 'number' && currentValue > 1000 
              ? `${(currentValue / 1000).toFixed(1)}K`
              : currentValue
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default BarChart;