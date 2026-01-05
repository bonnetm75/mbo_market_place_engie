import React from 'react';
import { 
  Sparkles, 
  BarChart3, 
  Smartphone, 
  Bot,
  ArrowRight,
  Zap,
  Database,
  TrendingUp,
  Play,
  Brain,
  BarChart2,
  Lock
} from 'lucide-react';
import { CuratedProducts as CuratedProductsType, CuratedProductItem } from '../../types/dataset';
import { apiService } from '../../services/api';
import { themeClasses, text } from '../../theme';
import { SectionHeader } from '../common/SectionHeader';

interface CuratedProductsProps {
  curatedProducts?: CuratedProductsType;
  datasetTitle: string;
  userHasAccess?: boolean;
}

interface ProductItemProps {
  item: CuratedProductItem;
  icon: React.ReactNode;
  category: string;
  categoryColor: string;
  userHasAccess?: boolean;
}

const ProductItem: React.FC<ProductItemProps> = ({ 
  item, 
  icon, 
  category, 
  categoryColor,
  userHasAccess = true
}) => {
  const handleClick = async () => {
    // Don't allow click if user doesn't have access
    if (!userHasAccess) return;
    try {
      // Get workspace URL from API for proper redirection
      const workspaceUrl = await apiService.getWorkspaceUrl();
      
      // Special handling for dataset products
      if (category === 'Dataset' && workspaceUrl) {
        // Parse the dataset URL format: {catalog}.{schema}.{table}
        const parts = item.url.split('.');
        if (parts.length === 3) {
          const [catalog, schema, table] = parts;
          const explorerUrl = `https://${workspaceUrl}/explore/data/${catalog}/${schema}/${table}`;
          console.log(`Opening Databricks catalog explorer: ${explorerUrl}`);
          window.open(explorerUrl, '_blank');
          return;
        } else {
          console.warn('Dataset URL does not match expected format catalog.schema.table:', item.url);
        }
      }
      
      // Standard handling for other product types
      let fullUrl = item.url;
      if (item.url.startsWith('/') && workspaceUrl) {
        fullUrl = `https://${workspaceUrl}${item.url}`;
      } else if (!item.url.startsWith('http') && workspaceUrl) {
        fullUrl = `https://${workspaceUrl}/${item.url}`;
      }
      
      window.open(fullUrl, '_blank');
    } catch (error) {
      console.error('Error getting workspace URL:', error);
      // Fallback: open URL as-is
      window.open(item.url, '_blank');
    }
  };

  // Create elegant icon-based designs for each product type
  const getIconDesign = () => {
    switch (category) {
      case 'Genie Room':
        return (
          <div className="w-full h-full bg-gradient-to-br from-purple-500 via-purple-600 to-indigo-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative">
              <Bot className="w-20 h-20 text-white drop-shadow-lg" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-purple-800" />
              </div>
            </div>
          </div>
        );
      case 'Dashboard':
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative">
              <BarChart3 className="w-20 h-20 text-white drop-shadow-lg" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-blue-800" />
              </div>
            </div>
          </div>
        );
      case 'Databricks App':
        return (
          <div className="w-full h-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative">
              <Smartphone className="w-20 h-20 text-white drop-shadow-lg" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 rounded-full flex items-center justify-center">
                <Play className="w-2 h-2 text-emerald-800" />
              </div>
            </div>
          </div>
        );
      case 'AI Agent':
        return (
          <div className="w-full h-full bg-gradient-to-br from-amber-500 via-orange-600 to-red-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative">
              <Zap className="w-20 h-20 text-white drop-shadow-lg" />
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
                <Brain className="w-3 h-3 text-orange-800" />
              </div>
            </div>
          </div>
        );
      case 'Dataset':
        return (
          <div className="w-full h-full bg-gradient-to-br from-slate-500 via-slate-600 to-gray-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative">
              <Database className="w-20 h-20 text-white drop-shadow-lg" />
              <div className="absolute -bottom-1 -left-1 w-5 h-5 bg-blue-400 rounded-full flex items-center justify-center">
                <BarChart2 className="w-3 h-3 text-slate-800" />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center">
            <Database className="w-20 h-20 text-white drop-shadow-lg" />
          </div>
        );
    }
  };

  // Preview mode when user doesn't have access
  if (!userHasAccess) {
    return (
      <div 
        className={themeClasses(
          "relative bg-gradient-to-r backdrop-blur-sm rounded-2xl border overflow-hidden",
          "from-slate-50/95 via-slate-100/90 to-slate-50/95 dark:from-slate-800/70 dark:via-slate-700/60 dark:to-slate-800/70",
          "border-slate-200/60 dark:border-slate-600/40",
          "opacity-75"
        )}
      >
        {/* Lock overlay */}
        <div className="absolute top-4 right-4 z-20">
          <div className={themeClasses(
            "w-8 h-8 rounded-lg flex items-center justify-center",
            "bg-slate-200/80 dark:bg-slate-700/80"
          )}>
            <Lock className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </div>
        </div>
        
        <div className="relative flex h-full">
          {/* Compact icon section */}
          <div className="flex-shrink-0 w-24 relative">
            <div className="h-full min-h-[120px] relative overflow-hidden rounded-l-2xl grayscale opacity-60">
              {getIconDesign()}
            </div>
            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${categoryColor} shadow-lg backdrop-blur-md border border-white/20`}>
                {category}
              </span>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="flex-1 p-4 flex flex-col justify-center">
            <h4 className={themeClasses(
              "font-bold text-base leading-tight mb-1",
              "text-slate-600 dark:text-slate-400"
            )}>
              {item.title}
            </h4>
            
            <p className={themeClasses(
              "text-sm leading-relaxed line-clamp-2",
              "text-slate-500 dark:text-slate-500"
            )}>
              {item.description}
            </p>
            
            <div className="mt-2 flex items-center space-x-2 text-xs text-slate-400 dark:text-slate-500">
              <Lock className="w-3 h-3" />
              <span>Subscribe to access</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={handleClick}
      className={themeClasses(
        "group cursor-pointer relative bg-gradient-to-r backdrop-blur-sm rounded-2xl border overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.01]",
        "from-white/95 via-white/90 to-white/95 dark:from-slate-800/95 dark:via-slate-700/90 dark:to-slate-800/95",
        "border-slate-200/60 dark:border-slate-600/60",
        "hover:border-slate-300/80 dark:hover:border-slate-500/80",
        "dark:shadow-white/10 dark:hover:shadow-white/20"
      )}
    >
      {/* Enhanced gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-blue-500/0 to-emerald-500/0 group-hover:from-purple-500/5 group-hover:via-blue-500/5 group-hover:to-emerald-500/5 rounded-2xl transition-all duration-500"></div>
      
      {/* Subtle animated background glow */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-blue-400/8 to-purple-400/8 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
      
      <div className="relative flex h-full">
        {/* Product Icon Section - Horizontal layout with elegant icons */}
        <div className="flex-shrink-0 w-48 relative">
          <div className="h-full relative overflow-hidden rounded-l-2xl">
            {/* Use custom image if provided, otherwise use elegant icon design */}
            {item.image ? (
              <>
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Elegant overlay gradient for images */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/0 via-black/5 to-black/20 opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              </>
            ) : (
              /* Elegant icon design */
              <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                {getIconDesign()}
              </div>
            )}
            
            {/* Floating category badge */}
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${categoryColor} shadow-xl backdrop-blur-md border border-white/20`}>
                {category}
              </span>
            </div>
            
            {/* Status indicator with elegant design */}
            <div className={themeClasses(
              "absolute bottom-4 left-4 flex items-center space-x-2 backdrop-blur-md rounded-full px-3 py-1.5 shadow-lg border",
              "bg-white/95 dark:bg-slate-800/95",
              "border-white/40 dark:border-slate-600/40"
            )}>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Ready</span>
            </div>
          </div>
        </div>
        
        {/* Content Section - Takes remaining space */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <h4 className={themeClasses(
                "font-bold transition-colors text-xl leading-tight pr-4",
                "text-slate-800 dark:text-slate-200",
                "group-hover:text-blue-700 dark:group-hover:text-blue-400"
              )}>
                {item.title}
              </h4>
              <div className={themeClasses(
                "flex-shrink-0 w-10 h-10 bg-gradient-to-br rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm",
                "from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600"
              )}>
                {icon}
              </div>
            </div>
            
            <p className={themeClasses(
              "text-sm leading-relaxed mb-4 line-clamp-3",
              "text-slate-600 dark:text-slate-300"
            )}>
              {item.description}
            </p>
          </div>
          
          {/* Elegant action footer */}
          <div className={themeClasses(
            "flex items-center justify-between pt-4 border-t transition-colors",
            "border-slate-100 dark:border-slate-700",
            "group-hover:border-slate-200 dark:group-hover:border-slate-600"
          )}>
            <div className="flex items-center space-x-3">
              <div className={themeClasses(
                "w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center",
                "from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30"
              )}>
                <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
              </div>
              <span className={themeClasses(
                "text-sm font-medium transition-colors",
                "text-slate-700 dark:text-slate-300",
                "group-hover:text-slate-900 dark:group-hover:text-slate-100"
              )}>
                Launch Product
              </span>
            </div>
            
            <div className={themeClasses(
              "flex items-center space-x-2 transition-colors",
              "text-blue-600 dark:text-blue-400",
              "group-hover:text-blue-700 dark:group-hover:text-blue-300"
            )}>
              <span className="text-sm font-semibold">Open</span>
              <div className={themeClasses(
                "w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center transition-all duration-300 shadow-sm",
                "from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30",
                "group-hover:bg-gradient-to-br group-hover:from-blue-200 group-hover:to-purple-200",
                "dark:group-hover:from-blue-800/40 dark:group-hover:to-purple-800/40"
              )}>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CuratedProducts: React.FC<CuratedProductsProps> = ({ 
  curatedProducts, 
  datasetTitle,
  userHasAccess = true
}) => {
  if (!curatedProducts) {
    return null;
  }

  // Check if there are any curated products
  const hasProducts = 
    (curatedProducts.genies && curatedProducts.genies.length > 0) ||
    (curatedProducts.dashboards && curatedProducts.dashboards.length > 0) ||
    (curatedProducts.apps && curatedProducts.apps.length > 0) ||
    (curatedProducts.agents && curatedProducts.agents.length > 0) ||
    curatedProducts.dataset;

  if (!hasProducts) {
    return null;
  }

  return (
    <div className={themeClasses(
      "rounded-2xl overflow-hidden",
      "bg-white dark:bg-slate-800/95",
      "shadow-lg dark:shadow-xl",
      "border border-slate-200/60 dark:border-slate-700/60"
    )}>
      <div className="px-6 py-5">
        <SectionHeader
          icon={Sparkles}
          title="Curated Products"
          iconGradient="from-[#00AAFF] to-[#23D2B5]"
        />
      </div>
      
      <div className="px-6 pb-6">

        {/* Products Grid - Optimized for horizontal cards */}
        <div className="space-y-6">
        {/* Genie Rooms */}
        {curatedProducts.genies && curatedProducts.genies.length > 0 && (
          curatedProducts.genies.map((item, index) => (
            <div key={`genie-${index}`} data-product-type="genies">
              <ProductItem
                item={item}
                icon={<Bot className="w-5 h-5 text-purple-600 dark:text-purple-300" />}
                category="Genie Room"
                categoryColor="bg-purple-100 text-purple-700"
                userHasAccess={userHasAccess}
              />
            </div>
          ))
        )}

        {/* Dashboards */}
        {curatedProducts.dashboards && curatedProducts.dashboards.length > 0 && (
          curatedProducts.dashboards.map((item, index) => (
            <div key={`dashboard-${index}`} data-product-type="dashboards">
              <ProductItem
                item={item}
                icon={<BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-300" />}
                category="Dashboard"
                categoryColor="bg-blue-100 text-blue-700"
                userHasAccess={userHasAccess}
              />
            </div>
          ))
        )}

        {/* Apps */}
        {curatedProducts.apps && curatedProducts.apps.length > 0 && (
          curatedProducts.apps.map((item, index) => (
            <div key={`app-${index}`} data-product-type="apps">
              <ProductItem
                item={item}
                icon={<Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-300" />}
                category="Databricks App"
                categoryColor="bg-emerald-100 text-emerald-700"
                userHasAccess={userHasAccess}
              />
            </div>
          ))
        )}

        {/* Agents */}
        {curatedProducts.agents && curatedProducts.agents.length > 0 && (
          curatedProducts.agents.map((item, index) => (
            <div key={`agent-${index}`} data-product-type="agents">
              <ProductItem
                item={item}
                icon={<Zap className="w-5 h-5 text-amber-600 dark:text-amber-300" />}
                category="AI Agent"
                categoryColor="bg-amber-100 text-amber-700"
                userHasAccess={userHasAccess}
              />
            </div>
          ))
        )}

        {/* Dataset Link */}
        {curatedProducts.dataset && (
          <div data-product-type="dataset">
            <ProductItem
              item={{
                title: "Explore Dataset",
                description: `Direct access to the ${datasetTitle} dataset for custom analysis and exploration. Query, filter, and analyze the complete dataset using SQL or notebook interfaces.`,
                url: curatedProducts.dataset,
                image: '' // Will use default image
              }}
              icon={<Database className="w-5 h-5 text-slate-600 dark:text-slate-300" />}
              category="Dataset"
              categoryColor="bg-slate-100 text-slate-700"
              userHasAccess={userHasAccess}
            />
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default CuratedProducts;
