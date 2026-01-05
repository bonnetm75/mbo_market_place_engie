import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { themeClasses } from '../../theme';

interface ChartData {
  month: string;
  downloads?: number;
  revenue?: number;
}

interface ModernAreaChartProps {
  data: ChartData[];
  dataKey: string;
  title: string;
  color: string;
  gradientId: string;
  formatValue?: (value: number) => string;
}

interface ModernLineChartProps {
  data: ChartData[];
  dataKey: string;
  title: string;
  color: string;
  formatValue?: (value: number) => string;
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label, formatValue }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className={themeClasses(
        "rounded-xl p-4 shadow-2xl border backdrop-blur-sm",
        "bg-white/95 dark:bg-slate-800/95",
        "border-slate-200/60 dark:border-slate-600/60",
        "dark:shadow-white/20"
      )}>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
          {label}
        </p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
            {formatValue ? formatValue(entry.value) : entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Modern Area Chart Component
export const ModernAreaChart: React.FC<ModernAreaChartProps> = ({
  data,
  dataKey,
  title,
  color,
  gradientId,
  formatValue
}) => {
  return (
    <div className="w-full h-full">
      {/* Chart Styles */}
      <style>
        {`
          .dark .recharts-cartesian-grid-horizontal line,
          .dark .recharts-cartesian-grid-vertical line {
            stroke: rgb(71 85 105) !important;
            stroke-opacity: 0.3 !important;
          }
          
          .recharts-cartesian-grid-horizontal line,
          .recharts-cartesian-grid-vertical line {
            stroke: rgb(203 213 225) !important;
            stroke-opacity: 0.4 !important;
          }
          
          .dark .recharts-text {
            fill: rgb(203 213 225) !important;
          }
          
          .recharts-text {
            fill: rgb(71 85 105) !important;
          }
        `}
      </style>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={color} stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id={`${gradientId}-dark`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.6}/>
              <stop offset="95%" stopColor={color} stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fontWeight: 500 }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fontWeight: 500 }}
            tickFormatter={formatValue}
          />
          <Tooltip content={<CustomTooltip formatValue={formatValue} />} />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={3}
            fill={`url(#${gradientId})`}
            className="dark:fill-[url(#${gradientId}-dark)]"
            dot={{ fill: color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: color, strokeWidth: 2, fill: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// Modern Line Chart Component
export const ModernLineChart: React.FC<ModernLineChartProps> = ({
  data,
  dataKey,
  title,
  color,
  formatValue
}) => {
  return (
    <div className="w-full h-full">
      {/* Chart Styles */}
      <style>
        {`
          .dark .recharts-cartesian-grid-horizontal line,
          .dark .recharts-cartesian-grid-vertical line {
            stroke: rgb(71 85 105) !important;
            stroke-opacity: 0.3 !important;
          }
          
          .recharts-cartesian-grid-horizontal line,
          .recharts-cartesian-grid-vertical line {
            stroke: rgb(203 213 225) !important;
            stroke-opacity: 0.4 !important;
          }
          
          .dark .recharts-text {
            fill: rgb(203 213 225) !important;
          }
          
          .recharts-text {
            fill: rgb(71 85 105) !important;
          }
        `}
      </style>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fontWeight: 500 }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fontWeight: 500 }}
            tickFormatter={formatValue}
          />
          <Tooltip content={<CustomTooltip formatValue={formatValue} />} />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={3}
            dot={{ fill: color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: color, strokeWidth: 2, fill: '#fff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Modern Donut Chart Component for additional analytics
interface DonutChartData {
  name: string;
  value: number;
  color: string;
}

interface ModernDonutChartProps {
  data: DonutChartData[];
  title: string;
  centerText?: string;
  centerValue?: string;
}

export const ModernDonutChart: React.FC<ModernDonutChartProps> = ({
  data,
  title,
  centerText,
  centerValue
}) => {
  const RADIAN = Math.PI / 180;
  
  const renderCustomizedLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight={600}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="w-full h-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={80}
            innerRadius={40}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Center Text */}
      {(centerText || centerValue) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            {centerValue && (
              <div className="text-2xl font-bold text-slate-800 dark:text-white">
                {centerValue}
              </div>
            )}
            {centerText && (
              <div className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {centerText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Gradient Sparkline Component for mini charts
interface SparklineProps {
  data: number[];
  color: string;
  height?: number;
}

export const GradientSparkline: React.FC<SparklineProps> = ({
  data,
  color,
  height = 60
}) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((max - value) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full" style={{ height }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`sparkline-gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.8}/>
            <stop offset="100%" stopColor={color} stopOpacity={0.1}/>
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
        <polygon
          fill={`url(#sparkline-gradient-${color})`}
          points={`0,100 ${points} 100,100`}
        />
      </svg>
    </div>
  );
};
