import { Link } from 'react-router-dom';
import { DataProduct } from '../../types/dataproduct';
import { formatNumber } from '../../utils/formatters';
import { 
  Star, 
  Eye, 
  Brain, 
  LayoutDashboard, 
  AppWindow, 
  Sparkles, 
  Bot,
  Table2,
  TrendingUp,
  Download
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { 
  getCategoryClasses, 
  getQualityClasses, 
  button,
  themeClasses,
  text,
  bg,
  border
} from '../../theme';
import { personaBadges } from '../../config/badges';

interface DatasetCardProps {
  dataset: DataProduct;
  featured?: boolean;
}

// Curated product type configurations
const curatedProductIcons = {
  dataset: { icon: Table2, label: 'Dataset Preview', color: 'text-blue-500 dark:text-blue-400' },
  dashboards: { icon: LayoutDashboard, label: 'Dashboard', color: 'text-amber-500 dark:text-amber-400' },
  apps: { icon: AppWindow, label: 'App', color: 'text-emerald-500 dark:text-emerald-400' },
  genies: { icon: Sparkles, label: 'Genie Room', color: 'text-purple-500 dark:text-purple-400' },
  agents: { icon: Bot, label: 'Agent', color: 'text-rose-500 dark:text-rose-400' }
};

export const DatasetCard = ({ 
  dataset, 
  featured = false
}: DatasetCardProps) => {
  const {
    id,
    title,
    description,
    provider,
    category,
    downloadCount,
    rating,
    qualityScore,
    trending,
    previewImage,
    curatedProducts,
    consumerPersona
  } = dataset;

  // Category display using centralized theme
  const categoryDisplay = getCategoryClasses(category as string);
  
  // Quality score styling using centralized theme
  const qualityDisplay = getQualityClasses(qualityScore);

  // Get curated products available
  const getCuratedProductsList = () => {
    // If no curatedProducts, return empty array (no default dataset icon)
    if (!curatedProducts) return [];
    
    const products: { type: string; available: boolean; count?: number }[] = [];
    
    // Dataset preview - only show if dataset has a non-empty value
    if (curatedProducts.dataset && curatedProducts.dataset.trim() !== '') {
      products.push({ type: 'dataset', available: true });
    }
    
    if (curatedProducts.dashboards && curatedProducts.dashboards.length > 0) {
      products.push({ type: 'dashboards', available: true, count: curatedProducts.dashboards.length });
    }
    
    if (curatedProducts.apps && curatedProducts.apps.length > 0) {
      products.push({ type: 'apps', available: true, count: curatedProducts.apps.length });
    }
    
    if (curatedProducts.genies && curatedProducts.genies.length > 0) {
      products.push({ type: 'genies', available: true, count: curatedProducts.genies.length });
    }
    
    if (curatedProducts.agents && curatedProducts.agents.length > 0) {
      products.push({ type: 'agents', available: true, count: curatedProducts.agents.length });
    }
    
    // Return products as-is (no fallback to dataset icon)
    return products;
  };

  const curatedProductsList = getCuratedProductsList();

  return (
    <Link
      to={`/datasets/${id}`}
      className={themeClasses(
        "group relative overflow-hidden transition-all duration-500 hover:-translate-y-1 border-2 block cursor-pointer",
        "bg-gradient-to-br from-white via-slate-50/50 to-white dark:from-slate-800/95 dark:via-slate-700/50 dark:to-slate-800/95",
        "border-slate-200/60 dark:border-slate-600/40",
        "hover:border-blue-300/80 dark:hover:border-blue-400/70",
        "hover:bg-gradient-to-br hover:from-blue-50/30 hover:via-white hover:to-blue-50/20",
        "dark:hover:from-slate-700/80 dark:hover:via-slate-600/40 dark:hover:to-slate-700/80",
        bg.dashboard.cardShadow,
        featured
          ? "rounded-2xl lg:flex"
          : "rounded-2xl"
      )}
    >
      {/* Beautiful Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

      {/* Top Badges - Trending & Consumer Persona */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
        {/* Left side - Trending badge */}
        <div className="flex flex-col gap-1.5">
          {trending && (
            <div className={themeClasses(
              "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
              "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm border border-white/20",
              bg.dashboard.badgeShadow
            )}>
              <TrendingUp className="w-3 h-3 mr-1" />
              Trending
            </div>
          )}
        </div>
        
        {/* Right side - Consumer Persona badges */}
        {consumerPersona && consumerPersona.length > 0 && (
          <div className="flex flex-col gap-1.5 items-end">
            {consumerPersona.map((persona) => {
              const config = personaBadges[persona];
              if (!config) return null;
              const IconComponent = config.icon;
              return (
                <div
                  key={persona}
                  className={themeClasses(
                    `bg-gradient-to-r ${config.gradient} text-white`,
                    "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm border border-white/20",
                    bg.dashboard.badgeShadow
                  )}
                >
                  <IconComponent className="w-3 h-3 mr-1" />
                  {config.label}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Dataset Image - Always show with fallback */}
      <div className={cn(
        "relative overflow-hidden",
        featured ? "lg:h-auto lg:w-2/5 h-64" : "h-48"
      )}>
        <img
          src={previewImage || `https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop`}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent dark:from-slate-950/50 dark:to-transparent"></div>
        
        {/* Metrics Overlay (Quality, Rating, Downloads) */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            {/* Rating */}
            <div className={themeClasses(
              "flex items-center space-x-1 text-white text-xs font-medium bg-slate-800/80 backdrop-blur px-2 py-1 rounded-full border border-white/20",
              bg.dashboard.badgeShadow
            )}>
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>{rating.toFixed(1)} Rating</span>
            </div>
            {/* Downloads / Popularity */}
            <div className={themeClasses(
              "flex items-center space-x-1 text-white text-xs font-medium bg-slate-800/80 backdrop-blur px-2 py-1 rounded-full border border-white/20",
              bg.dashboard.badgeShadow
            )}>
              <Download className="w-3 h-3 text-blue-400" />
              <span>{formatNumber(downloadCount)} Downloads</span>
            </div>
          </div>
          {/* Quality Score */}
          <div className={themeClasses(
            "flex items-center space-x-1.5 text-white text-xs font-medium bg-slate-800/80 backdrop-blur px-2 py-1 rounded-full border border-white/20",
            bg.dashboard.badgeShadow
          )}>
            <div className={themeClasses(
              "w-2 h-2 rounded-full",
              qualityDisplay.indicator
            )}></div>
            <span>{qualityScore}% Quality</span>
          </div>
        </div>
      </div>

      <div className={cn(
        "p-6",
        featured && "lg:w-3/5"
      )}>
        {/* Badge Area - Category */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={themeClasses(
            "text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200",
            categoryDisplay.bg,
            categoryDisplay.text
          )}>
            {categoryDisplay.label}
          </span>
        </div>

        {/* Enhanced Title */}
        <h3 className={themeClasses(
          "font-semibold transition-colors mb-3",
          text.dashboard.datasetTitle,
          "group-hover:text-blue-600 dark:group-hover:text-blue-400",
          featured ? "text-xl lg:text-2xl" : "text-lg"
        )}>
          {title}
        </h3>

        {/* Enhanced Description */}
        <p className={themeClasses(
          text.dashboard.datasetSubtitle,
          "text-sm leading-relaxed mb-5 line-clamp-2"
        )}>
          {description}
        </p>

        {/* Curated Products Section - Only show if there are products */}
        {curatedProductsList.length > 0 && (
          <div className="mb-5">
            <p className={themeClasses("text-xs font-medium mb-2", text.dashboard.datasetMuted)}>
              Available Products
            </p>
            <div className="flex flex-wrap gap-2">
              {curatedProductsList.map((product, index) => {
                const config = curatedProductIcons[product.type as keyof typeof curatedProductIcons];
                if (!config) return null;
                const IconComponent = config.icon;
                return (
                  <div
                    key={index}
                    className={themeClasses(
                      "flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium",
                      "bg-slate-100/80 dark:bg-slate-700/50",
                      "border border-slate-200/60 dark:border-slate-600/40",
                      "transition-all duration-200 hover:scale-105"
                    )}
                    title={config.label}
                  >
                    <IconComponent className={cn("w-3.5 h-3.5", config.color)} />
                    <span className={text.dashboard.datasetSubtitle}>{config.label}</span>
                    {product.count && product.count > 1 && (
                      <span className="bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-bold">
                        {product.count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Provider Info - Simplified */}
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-slate-50/80 to-white dark:from-slate-700/30 dark:to-slate-800/30 border border-slate-200/40 dark:border-slate-600/25">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
            {provider.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className={themeClasses("font-medium text-sm", text.dashboard.datasetTitle)}>{provider.name}</p>
            <p className={themeClasses("text-xs", text.dashboard.datasetMuted)}>Data Provider</p>
          </div>
        </div>

        {/* Enhanced Action Buttons for Featured Cards */}
        {featured && (
          <div 
            className={themeClasses('mt-6 pt-6 border-t flex flex-col sm:flex-row gap-3', border.dashboard.section)}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={themeClasses(
                button.primary,
                "flex-1 text-center flex items-center justify-center space-x-2"
              )}
            >
              <Eye className="w-4 h-4" />
              <span>Explore Intelligence</span>
            </span>
            
            <button 
              className={themeClasses(
                button.secondary,
                "flex-1 flex items-center justify-center space-x-2"
              )}
              onClick={(e) => e.preventDefault()}
            >
              <Brain className="w-4 h-4" />
              <span>AI Sample</span>
            </button>
          </div>
        )}
      </div>
    </Link>
  );
};

export default DatasetCard;
