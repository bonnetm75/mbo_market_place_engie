import React from 'react';
import { 
  Brain, 
  Download, 
  Star, 
  Tag, 
  Users,
  Sparkles,
  CheckCircle,
  RefreshCw,
  Clock,
  Zap
} from 'lucide-react';
import { themeClasses, text, bg } from '../../theme';
import { SectionHeader } from '../common/SectionHeader';

// Frequency badge configuration
const getFrequencyConfig = (frequency: string) => {
  const freq = frequency.toLowerCase();
  
  if (freq === 'realtime' || freq === 'real-time' || freq === 'real time') {
    return {
      icon: Zap,
      label: 'Real-time',
      gradient: '',
      bgClass: 'bg-[#aedfb3]',
      textClass: 'text-slate-800',
      animate: true,
      pulseColor: 'bg-emerald-500'
    };
  }
  
  if (freq === 'hourly') {
    return {
      icon: RefreshCw,
      label: 'Hourly',
      gradient: 'from-blue-500 to-cyan-500',
      bgClass: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      textClass: 'text-white',
      animate: false,
      pulseColor: 'bg-blue-400'
    };
  }
  
  if (freq === 'daily') {
    return {
      icon: Clock,
      label: 'Daily',
      gradient: 'from-violet-500 to-purple-500',
      bgClass: 'bg-gradient-to-r from-violet-500 to-purple-500',
      textClass: 'text-white',
      animate: false,
      pulseColor: 'bg-violet-400'
    };
  }
  
  if (freq === 'weekly') {
    return {
      icon: Clock,
      label: 'Weekly',
      gradient: 'from-amber-500 to-orange-500',
      bgClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
      textClass: 'text-white',
      animate: false,
      pulseColor: 'bg-amber-400'
    };
  }
  
  if (freq === 'monthly') {
    return {
      icon: Clock,
      label: 'Monthly',
      gradient: 'from-slate-500 to-slate-600',
      bgClass: 'bg-gradient-to-r from-slate-500 to-slate-600',
      textClass: 'text-white',
      animate: false,
      pulseColor: 'bg-slate-400'
    };
  }
  
  // Default
  return {
    icon: Clock,
    label: frequency,
    gradient: 'from-slate-400 to-slate-500',
    bgClass: 'bg-gradient-to-r from-slate-400 to-slate-500',
    textClass: 'text-white',
    animate: false,
    pulseColor: 'bg-slate-400'
  };
};

interface Provider {
  name: string;
  businessOwner?: string;
  technicalOwner?: string;
}

interface AboutDataProductProps {
  dataset: {
    description: string;
    valueProposition?: string;
    provider: Provider | string;
    downloadCount: number;
    qualityScore: number;
    rating: number;
    frequency: string;
    tags?: string[];
  };
  qualityDisplay: { indicator: string };
  formatNumber: (n: number) => string;
}

/**
 * About Data Product Section - Displays comprehensive information about a data product
 */
export const AboutDataProduct: React.FC<AboutDataProductProps> = ({ 
  dataset, 
  qualityDisplay, 
  formatNumber 
}) => {
  const provider = typeof dataset.provider === 'string' 
    ? { name: dataset.provider, businessOwner: '', technicalOwner: '' }
    : dataset.provider;

  const frequencyConfig = getFrequencyConfig(dataset.frequency);
  const FrequencyIcon = frequencyConfig.icon;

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
          icon={Brain}
          title="About This Data Product"
          iconGradient="from-[#00AAFF] to-[#23D2B5]"
          rightContent={
            <div className={`relative flex items-center space-x-2 px-3 py-1.5 rounded-full ${frequencyConfig.bgClass} shadow-md`}>
              {/* Pulse animation for realtime */}
              {frequencyConfig.animate && (
                <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${frequencyConfig.pulseColor} opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${frequencyConfig.pulseColor}`}></span>
                </span>
              )}
              <FrequencyIcon className={`w-3.5 h-3.5 ${frequencyConfig.textClass} ${frequencyConfig.animate ? 'animate-pulse' : ''}`} />
              <span className={`text-xs font-semibold ${frequencyConfig.textClass}`}>
                {frequencyConfig.label}
              </span>
            </div>
          }
        />
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        {/* Description - Hero Section */}
        <div className="mb-6">
          <p className={themeClasses(
            "text-lg leading-relaxed font-medium",
            "text-slate-800 dark:text-slate-100"
          )}>
            {dataset.description}
          </p>
        </div>

        {/* Value Proposition - Highlighted */}
        {dataset.valueProposition && (
          <div className="mb-6 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
            <div className={themeClasses(
              "pl-5 py-3",
              "text-slate-600 dark:text-slate-300"
            )}>
              <div className="flex items-center space-x-2 mb-1">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">Value Proposition</span>
              </div>
              <p className="text-base leading-relaxed">
                {dataset.valueProposition}
              </p>
            </div>
          </div>
        )}

        {/* Provider Row - Compact */}
        <div className={themeClasses(
          "flex items-center space-x-4 p-4 rounded-xl mb-6",
          "bg-slate-50 dark:bg-slate-700/40"
        )}>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md flex-shrink-0">
            {provider.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <span className={themeClasses("font-semibold truncate", text.dashboard.datasetTitle)}>
                {provider.name}
              </span>
              <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 rounded text-[10px] font-bold uppercase">
                Provider
              </span>
            </div>
            <div className={themeClasses("text-sm flex items-center space-x-3 mt-0.5", text.dashboard.datasetMuted)}>
              {provider.businessOwner && <span>Business Owner: <span className="font-medium">{provider.businessOwner}</span></span>}
              {provider.businessOwner && provider.technicalOwner && <span>•</span>}
              {provider.technicalOwner && <span>Technical Owner: <span className="font-medium">{provider.technicalOwner}</span></span>}
            </div>
          </div>
        </div>

        {/* Compact Stats Row - Centered */}
        <div className="flex items-center justify-center gap-6 py-3 border-t border-b border-slate-200/60 dark:border-slate-600/40">
          {/* Downloads */}
          <div className="flex items-center space-x-1.5">
            <Download className="w-4 h-4 text-blue-500" />
            <span className={themeClasses("text-sm", text.dashboard.datasetMuted)}>Downloads</span>
            <span className={themeClasses("font-bold", text.dashboard.datasetTitle)}>{formatNumber(dataset.downloadCount)}</span>
          </div>
          
          <div className="w-px h-5 bg-slate-300 dark:bg-slate-600"></div>
          
          {/* Quality */}
          <div className="flex items-center space-x-1.5">
            <div className={themeClasses("w-2 h-2 rounded-full", qualityDisplay.indicator)}></div>
            <span className={themeClasses("text-sm", text.dashboard.datasetMuted)}>Quality</span>
            <span className={themeClasses("font-bold", text.dashboard.datasetTitle)}>{dataset.qualityScore}%</span>
          </div>
          
          <div className="w-px h-5 bg-slate-300 dark:bg-slate-600"></div>
          
          {/* Rating */}
          <div className="flex items-center space-x-1.5">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className={themeClasses("text-sm", text.dashboard.datasetMuted)}>Rating</span>
            <span className={themeClasses("font-bold", text.dashboard.datasetTitle)}>{dataset.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Tags - Inline */}
        {dataset.tags && dataset.tags.length > 0 && (
          <div className="flex items-center flex-wrap gap-2 pt-4">
            <Tag className="w-3.5 h-3.5 text-slate-400 mr-1" />
            {dataset.tags.map((tag: string, index: number) => (
              <span 
                key={index}
                className={themeClasses(
                  "px-2 py-1 rounded-md text-xs font-medium",
                  "bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400",
                  "hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-300",
                  "transition-colors cursor-pointer"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Skeleton loader for AboutDataProduct section
 */
export const AboutDataProductSkeleton: React.FC = () => (
  <div className={themeClasses(
    "rounded-2xl overflow-hidden animate-pulse",
    "bg-white dark:bg-slate-800/95",
    "shadow-lg dark:shadow-xl",
    "border border-slate-200/60 dark:border-slate-700/60"
  )}>
    {/* Header Skeleton */}
    <div className="px-6 py-5 border-b border-slate-200/60 dark:border-slate-600/40">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-slate-200 dark:bg-slate-600 rounded-xl"></div>
          <div className="w-48 h-6 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
        <div className="w-32 h-8 bg-slate-200 dark:bg-slate-600 rounded-lg"></div>
      </div>
    </div>

    {/* Content Skeleton */}
    <div className="px-6 pb-6 pt-6 space-y-6">
      {/* Description */}
      <div className="space-y-3">
        <div className="h-5 bg-slate-200 dark:bg-slate-600 rounded w-full"></div>
        <div className="h-5 bg-slate-200 dark:bg-slate-600 rounded w-5/6"></div>
        <div className="h-5 bg-slate-200 dark:bg-slate-600 rounded w-4/6"></div>
      </div>

      {/* Value Proposition */}
      <div className="flex">
        <div className="w-1 bg-slate-200 dark:bg-slate-600 rounded-full mr-4"></div>
        <div className="flex-1 space-y-2">
          <div className="w-32 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-600 rounded w-full"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-600 rounded w-3/4"></div>
        </div>
      </div>

      {/* Provider */}
      <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-700/40">
        <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-xl"></div>
        <div className="flex-1 space-y-2">
          <div className="w-40 h-5 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-56 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex items-center justify-between py-3 border-t border-b border-slate-200/60 dark:border-slate-600/40">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-20 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-12 h-5 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-600"></div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-slate-200 dark:bg-slate-600 rounded-full"></div>
          <div className="w-16 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-10 h-5 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-600"></div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-14 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
          <div className="w-8 h-5 bg-slate-200 dark:bg-slate-600 rounded"></div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex items-center gap-2 pt-2">
        <div className="w-4 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
        <div className="w-16 h-6 bg-slate-200 dark:bg-slate-600 rounded-md"></div>
        <div className="w-20 h-6 bg-slate-200 dark:bg-slate-600 rounded-md"></div>
        <div className="w-14 h-6 bg-slate-200 dark:bg-slate-600 rounded-md"></div>
        <div className="w-18 h-6 bg-slate-200 dark:bg-slate-600 rounded-md"></div>
      </div>
    </div>
  </div>
);

export default AboutDataProduct;

