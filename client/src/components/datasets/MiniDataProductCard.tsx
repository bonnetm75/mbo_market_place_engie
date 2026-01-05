import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  TrendingUp,
  Table2,
  LayoutDashboard,
  AppWindow,
  Sparkles,
  Bot
} from 'lucide-react';
import { DataProduct } from '../../types/dataproduct';
import { themeClasses, text, bg, getCategoryClasses } from '../../theme';

interface MiniDataProductCardProps {
  product: DataProduct;
}

// Curated product icons (compact version)
const curatedIcons = {
  dataset: { icon: Table2, color: 'text-blue-500' },
  dashboards: { icon: LayoutDashboard, color: 'text-amber-500' },
  apps: { icon: AppWindow, color: 'text-emerald-500' },
  genies: { icon: Sparkles, color: 'text-purple-500' },
  agents: { icon: Bot, color: 'text-rose-500' }
};

/**
 * Mini Data Product Card - Compact version of DatasetCard for related products
 */
export const MiniDataProductCard: React.FC<MiniDataProductCardProps> = ({ product }) => {
  const {
    id,
    title,
    category,
    rating,
    trending,
    previewImage,
    curatedProducts,
    provider
  } = product;

  const categoryDisplay = getCategoryClasses(category as string);

  // Get available curated products
  const getAvailableProducts = () => {
    if (!curatedProducts) return [];
    const available: string[] = [];
    if (curatedProducts.dataset) available.push('dataset');
    if (curatedProducts.dashboards?.length) available.push('dashboards');
    if (curatedProducts.apps?.length) available.push('apps');
    if (curatedProducts.genies?.length) available.push('genies');
    if (curatedProducts.agents?.length) available.push('agents');
    return available;
  };

  const availableProducts = getAvailableProducts();

  // Get provider name safely
  const providerName = typeof provider === 'string' ? provider : provider?.name || 'Unknown';

  return (
    <Link
      to={`/datasets/${id}`}
      className={themeClasses(
        "group relative block overflow-hidden rounded-xl border transition-all duration-300",
        "bg-white dark:bg-slate-800/80",
        "border-slate-200/60 dark:border-slate-600/40",
        "hover:border-blue-300 dark:hover:border-blue-500",
        "hover:shadow-lg hover:-translate-y-0.5"
      )}
    >
      {/* Image Section */}
      <div className="relative h-28 overflow-hidden">
        <img
          src={previewImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop'}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
        
        {/* Trending Badge - Top Left */}
        {trending && (
          <div className="absolute top-2 left-2">
            <div className={themeClasses(
              "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
              "px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center",
              "backdrop-blur-sm border border-white/20",
              bg.dashboard.badgeShadow
            )}>
              <TrendingUp className="w-2.5 h-2.5 mr-0.5" />
              Trending
            </div>
          </div>
        )}

        {/* Rating Badge - Bottom Right */}
        <div className="absolute bottom-2 right-2">
          <div className={themeClasses(
            "flex items-center space-x-1 text-white text-[10px] font-medium",
            "bg-slate-800/80 backdrop-blur px-1.5 py-0.5 rounded-full border border-white/20",
            bg.dashboard.badgeShadow
          )}>
            <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-3">
        {/* Title */}
        <h4 className={themeClasses(
          "font-semibold text-sm leading-tight line-clamp-2 mb-1.5 transition-colors",
          text.dashboard.datasetTitle,
          "group-hover:text-blue-600 dark:group-hover:text-blue-400"
        )}>
          {title}
        </h4>

        {/* Provider */}
        <div className="flex items-center space-x-1.5 mb-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0">
            {providerName.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
          </div>
          <span className={themeClasses("text-[11px] truncate", text.dashboard.datasetMuted)}>
            {providerName}
          </span>
        </div>

        {/* Category & Curated Products Row */}
        <div className="flex items-center justify-between gap-2">
          {/* Category Badge */}
          <span className={themeClasses(
            "px-2 py-0.5 rounded text-[10px] font-semibold truncate",
            categoryDisplay.bg,
            categoryDisplay.text
          )}>
            {categoryDisplay.label}
          </span>

          {/* Curated Products Icons */}
          {availableProducts.length > 0 && (
            <div className="flex items-center -space-x-1">
              {availableProducts.slice(0, 4).map((type) => {
                const config = curatedIcons[type as keyof typeof curatedIcons];
                if (!config) return null;
                const IconComponent = config.icon;
                return (
                  <div
                    key={type}
                    className={themeClasses(
                      "w-5 h-5 rounded-full flex items-center justify-center",
                      "bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600",
                      "shadow-sm"
                    )}
                    title={type.charAt(0).toUpperCase() + type.slice(1)}
                  >
                    <IconComponent className={`w-2.5 h-2.5 ${config.color}`} />
                  </div>
                );
              })}
              {availableProducts.length > 4 && (
                <div className={themeClasses(
                  "w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold",
                  "bg-slate-100 dark:bg-slate-600 border border-slate-200 dark:border-slate-500",
                  text.dashboard.datasetMuted
                )}>
                  +{availableProducts.length - 4}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

/**
 * Skeleton loader for MiniDataProductCard
 */
export const MiniDataProductCardSkeleton: React.FC = () => (
  <div className={themeClasses(
    "rounded-xl overflow-hidden border animate-pulse",
    "bg-white dark:bg-slate-800/80",
    "border-slate-200/60 dark:border-slate-600/40"
  )}>
    {/* Image Skeleton */}
    <div className="h-28 bg-slate-200 dark:bg-slate-600"></div>
    
    {/* Content Skeleton */}
    <div className="p-3 space-y-2">
      {/* Title */}
      <div className="h-4 bg-slate-200 dark:bg-slate-600 rounded w-full"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-600 rounded w-3/4"></div>
      {/* Provider */}
      <div className="flex items-center space-x-1.5">
        <div className="w-4 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
        <div className="h-3 w-20 bg-slate-200 dark:bg-slate-600 rounded"></div>
      </div>
      {/* Category & Products */}
      <div className="flex items-center justify-between">
        <div className="h-4 w-16 bg-slate-200 dark:bg-slate-600 rounded"></div>
        <div className="flex -space-x-1">
          <div className="w-5 h-5 bg-slate-200 dark:bg-slate-600 rounded-full"></div>
          <div className="w-5 h-5 bg-slate-200 dark:bg-slate-600 rounded-full"></div>
          <div className="w-5 h-5 bg-slate-200 dark:bg-slate-600 rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);

export default MiniDataProductCard;

