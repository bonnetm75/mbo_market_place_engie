import React from 'react';
import { themeClasses } from '../../theme';

// Enhanced shimmer effect with elegant gradients - Dark Mode Compatible
const ShimmerEffect = () => (
  <div className="absolute inset-0 overflow-hidden rounded-lg">
    <div className={themeClasses(
      "absolute inset-0 -translate-x-full bg-gradient-to-r animate-shimmer",
      "from-transparent via-white/40 to-transparent dark:via-slate-400/30"
    )}></div>
    <div className={themeClasses(
      "absolute inset-0 bg-gradient-to-r",
      "from-slate-200/20 via-slate-100/40 to-slate-200/20",
      "dark:from-slate-600/20 dark:via-slate-500/40 dark:to-slate-600/20"
    )}></div>
  </div>
);

// Elegant pulsing skeleton base
const SkeletonBase: React.FC<{ 
  className?: string; 
  children?: React.ReactNode;
  variant?: 'default' | 'rounded' | 'circle';
  shimmer?: boolean;
}> = ({ 
  className = '', 
  children, 
  variant = 'default',
  shimmer = true 
}) => {
  const variantClasses = {
    default: 'rounded-lg',
    rounded: 'rounded-xl',
    circle: 'rounded-full'
  };

  return (
    <div className={themeClasses(
      `relative overflow-hidden bg-gradient-to-r ${variantClasses[variant]} ${className}`,
      "from-slate-200/60 via-slate-100/80 to-slate-200/60",
      "dark:from-slate-600/60 dark:via-slate-500/80 dark:to-slate-600/60"
    )}>
      {shimmer && <ShimmerEffect />}
      {children}
    </div>
  );
};

// Elegant dataset card skeleton for marketplace - Dark Mode Compatible
export const DatasetCardSkeleton: React.FC = () => (
  <div className={themeClasses(
    "group backdrop-blur-sm rounded-2xl border p-6 shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden",
    "bg-white/80 dark:bg-slate-800/80 border-slate-200/60 dark:border-slate-600/60",
    "dark:shadow-white/10 dark:hover:shadow-white/20"
  )}>
    {/* Elegant background gradient */}
    <div className={themeClasses(
      "absolute inset-0 bg-gradient-to-br",
      "from-blue-50/30 via-white/40 to-purple-50/30",
      "dark:from-blue-900/30 dark:via-slate-700/40 dark:to-purple-900/30"
    )}></div>
    
    {/* Floating orbs for elegance */}
    <div className={themeClasses(
      "absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br rounded-full blur-xl animate-pulse",
      "from-blue-200/20 to-purple-200/20 dark:from-blue-600/20 dark:to-purple-600/20"
    )}></div>
    <div className={themeClasses(
      "absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br rounded-full blur-lg animate-pulse",
      "from-emerald-200/20 to-blue-200/20 dark:from-emerald-600/20 dark:to-blue-600/20"
    )} style={{ animationDelay: '0.5s' }}></div>
    
    <div className="relative space-y-4">
      {/* Header with elegant spacing */}
      <div className="flex justify-between items-start">
        <div className="space-y-3 flex-1">
          <SkeletonBase className="h-7 w-3/4" variant="rounded" />
          <div className="flex items-center space-x-2">
            <SkeletonBase className="w-5 h-5" variant="circle" />
            <SkeletonBase className="h-4 w-32" variant="rounded" />
          </div>
        </div>
        <SkeletonBase className="w-16 h-7" variant="rounded" />
      </div>

      {/* Description with natural line breaks */}
      <div className="space-y-3">
        <SkeletonBase className="h-4 w-full" />
        <SkeletonBase className="h-4 w-[90%]" />
        <SkeletonBase className="h-4 w-[75%]" />
      </div>

      {/* Elegant tag pills */}
      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3].map((i) => (
          <SkeletonBase 
            key={i}
            className={`h-6 ${i === 1 ? 'w-20' : i === 2 ? 'w-16' : 'w-14'} opacity-${100 - i * 15}`} 
            variant="rounded"
          />
        ))}
      </div>

      {/* Premium footer */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100/60">
        <div className="flex items-center space-x-3">
          <SkeletonBase className="w-8 h-8" variant="circle" />
          <div className="space-y-1">
            <SkeletonBase className="h-3 w-16" />
            <SkeletonBase className="h-2 w-12" />
          </div>
        </div>
        <SkeletonBase className="h-9 w-28" variant="rounded" />
      </div>
    </div>
  </div>
);

// Elegant dataset details skeleton - Dark Mode Compatible
export const DatasetDetailsSkeleton: React.FC = () => (
  <div className="space-y-8">
    {/* Hero Image Skeleton */}
    <div className={themeClasses(
      "backdrop-blur-sm rounded-3xl border shadow-xl overflow-hidden relative",
      "bg-white/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-600/60",
      "dark:shadow-white/10"
    )}>
      <div className={themeClasses(
        "absolute inset-0 bg-gradient-to-br",
        "from-blue-50/40 via-white/60 to-purple-50/40",
        "dark:from-blue-900/40 dark:via-slate-700/60 dark:to-purple-900/40"
      )}></div>
      <div className="relative aspect-video">
        <SkeletonBase className="w-full h-full" shimmer={true} />
        {/* Floating elements for elegance */}
        <div className="absolute top-6 left-6 flex space-x-2">
          <SkeletonBase className="w-20 h-7" variant="rounded" />
          <SkeletonBase className="w-16 h-7" variant="rounded" />
        </div>
      </div>
    </div>

    {/* Main Content Skeleton */}
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/60 p-8 shadow-xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/40 via-white/60 to-blue-50/30"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/20 to-transparent rounded-full blur-2xl"></div>
      
      <div className="relative space-y-8">
        {/* Header Section */}
        <div className="space-y-4">
          <SkeletonBase className="h-10 w-2/3" variant="rounded" />
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((i) => (
              <SkeletonBase 
                key={i}
                className={`h-7 ${i === 1 ? 'w-24' : i === 2 ? 'w-20' : 'w-28'}`} 
                variant="rounded"
              />
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <SkeletonBase className="h-5 w-full" />
          <SkeletonBase className="h-5 w-[95%]" />
          <SkeletonBase className="h-5 w-[88%]" />
          <SkeletonBase className="h-5 w-[82%]" />
        </div>

        {/* Elegant stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gradient-to-br from-slate-50/60 to-blue-50/40 rounded-2xl p-6 border border-slate-200/40">
              <div className="text-center space-y-3">
                <SkeletonBase className="h-10 w-20 mx-auto" variant="rounded" />
                <SkeletonBase className="h-4 w-24 mx-auto" />
                <SkeletonBase className="h-3 w-16 mx-auto" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional content areas */}
        <div className="space-y-6">
          <SkeletonBase className="h-7 w-1/3" variant="rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <SkeletonBase className="h-40 w-full" variant="rounded" />
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <SkeletonBase key={i} className={`h-4 w-${i % 2 === 0 ? 'full' : '5/6'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Elegant sidebar skeleton - Dark Mode Compatible
export const SidebarSkeleton: React.FC = () => (
  <div className={themeClasses(
    "backdrop-blur-sm rounded-3xl border p-8 shadow-xl relative overflow-hidden sticky top-24",
    "bg-white/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-600/60",
    "dark:shadow-white/10"
  )}>
    {/* Background elements */}
    <div className={themeClasses(
      "absolute inset-0 bg-gradient-to-br",
      "from-purple-50/30 via-white/60 to-blue-50/30",
      "dark:from-purple-900/30 dark:via-slate-700/60 dark:to-blue-900/30"
    )}></div>
    <div className={themeClasses(
      "absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-bl rounded-full blur-xl animate-pulse",
      "from-purple-200/20 to-blue-200/20 dark:from-purple-600/20 dark:to-blue-600/20"
    )}></div>
    
    <div className="relative space-y-8">
      {/* Premium action button */}
      <SkeletonBase className="h-14 w-full" variant="rounded" />

      {/* Curated products preview */}
      <div className="space-y-4">
        <SkeletonBase className="h-6 w-3/4" variant="rounded" />
        <SkeletonBase className="h-4 w-full" />
        
        {/* Product type cards */}
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={themeClasses(
              "bg-gradient-to-br rounded-xl p-4 border",
              "from-slate-50/60 to-blue-50/40 dark:from-slate-700/60 dark:to-slate-600/40",
              "border-slate-200/40 dark:border-slate-600/40"
            )}>
              <div className="space-y-2">
                <SkeletonBase className="w-8 h-8 mx-auto" variant="circle" />
                <SkeletonBase className="h-3 w-full" />
                <SkeletonBase className="h-2 w-3/4 mx-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing section */}
      <div className={themeClasses(
        "space-y-4 pt-6 border-t",
        "border-slate-200/60 dark:border-slate-600/60"
      )}>
        <SkeletonBase className="h-5 w-1/2" variant="rounded" />
        <SkeletonBase className="h-10 w-2/3" variant="rounded" />
        <SkeletonBase className="h-4 w-full" />
        <SkeletonBase className="h-4 w-4/5" />
      </div>

      {/* Stats */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex justify-between items-center py-2">
            <SkeletonBase className="h-4 w-1/3" />
            <SkeletonBase className="h-4 w-1/4" variant="rounded" />
          </div>
        ))}
      </div>

      {/* Additional actions */}
      <div className="space-y-3 pt-4 border-t border-slate-200/60">
        <SkeletonBase className="h-10 w-full" variant="rounded" />
        <SkeletonBase className="h-8 w-3/4 mx-auto" variant="rounded" />
      </div>
    </div>
  </div>
);

// Elegant curated products skeleton - Dark Mode Compatible
export const CuratedProductsSkeleton: React.FC = () => (
  <div className={themeClasses(
    "relative rounded-3xl shadow-2xl border overflow-hidden",
    "bg-gradient-to-br from-white/95 via-blue-50/40 to-purple-50/40",
    "dark:from-slate-800/95 dark:via-slate-700/40 dark:to-slate-800/95",
    "border-slate-200/60 dark:border-slate-600/60",
    "dark:shadow-white/10"
  )}>
    {/* Background decorations */}
    <div className="absolute inset-0">
      <div className={themeClasses(
        "absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br rounded-full blur-2xl animate-pulse",
        "from-purple-200/20 to-blue-200/20 dark:from-purple-600/20 dark:to-blue-600/20"
      )}></div>
      <div className={themeClasses(
        "absolute bottom-0 right-1/4 w-24 h-24 bg-gradient-to-tl rounded-full blur-xl animate-pulse",
        "from-emerald-200/20 to-purple-200/20 dark:from-emerald-600/20 dark:to-purple-600/20"
      )} style={{ animationDelay: '1s' }}></div>
    </div>
    
    <div className="relative p-8">
      <div className="space-y-8">
        {/* Elegant header */}
        <div className="text-center space-y-4">
          <div className="relative">
            <SkeletonBase className="w-20 h-20 mx-auto" variant="rounded" />
            {/* Floating accent */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-300/40 to-purple-300/40 rounded-full animate-pulse"></div>
          </div>
          <SkeletonBase className="h-9 w-80 mx-auto" variant="rounded" />
          <SkeletonBase className="h-5 w-64 mx-auto" />
          
          {/* Decorative dots */}
          <div className="flex justify-center space-x-2 pt-2">
            {[1, 2, 3].map((i) => (
              <SkeletonBase 
                key={i}
                className="w-2 h-2" 
                variant="circle"
                shimmer={false}
              />
            ))}
          </div>
        </div>

        {/* Elegant product cards */}
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className={themeClasses(
              "group backdrop-blur-sm rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-500 relative",
              "bg-white/95 dark:bg-slate-800/95",
              "border-slate-200/60 dark:border-slate-600/60",
              "dark:hover:shadow-white/20"
            )}>
              {/* Card decorations */}
              <div className={themeClasses(
                "absolute inset-0 bg-gradient-to-r",
                "from-white/90 via-white/95 to-white/90",
                "dark:from-slate-800/90 dark:via-slate-800/95 dark:to-slate-800/90"
              )}></div>
              <div className={themeClasses(
                "absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br rounded-full blur-xl",
                "from-blue-200/10 to-purple-200/10 dark:from-blue-600/10 dark:to-purple-600/10"
              )}></div>
              
              <div className="relative flex h-full min-h-[120px]">
                {/* Icon section */}
                <div className="flex-shrink-0 w-48 relative">
                  <div className={themeClasses(
                    "h-full bg-gradient-to-br rounded-l-2xl relative overflow-hidden",
                    "from-slate-200/60 via-slate-100/80 to-slate-200/60",
                    "dark:from-slate-700/60 dark:via-slate-600/80 dark:to-slate-700/60"
                  )}>
                    <ShimmerEffect />
                    {/* Icon placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <SkeletonBase className="w-16 h-16" variant="circle" shimmer={false} />
                    </div>
                    {/* Corner badge */}
                    <div className="absolute top-4 left-4">
                      <SkeletonBase className="w-16 h-6" variant="rounded" shimmer={false} />
                    </div>
                    {/* Status indicator */}
                    <div className="absolute bottom-4 left-4">
                      <SkeletonBase className="w-12 h-6" variant="rounded" shimmer={false} />
                    </div>
                  </div>
                </div>
                
                {/* Content section */}
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2 flex-1">
                      <SkeletonBase className="h-6 w-3/4" variant="rounded" />
                      <SkeletonBase className="h-4 w-1/2" />
                    </div>
                    <SkeletonBase className="w-12 h-12" variant="rounded" shimmer={false} />
                  </div>
                  
                  <div className="space-y-2">
                    <SkeletonBase className="h-4 w-full" />
                    <SkeletonBase className="h-4 w-5/6" />
                  </div>
                  
                  <div className="flex justify-between items-center pt-3">
                    <div className="flex items-center space-x-3">
                      <SkeletonBase className="w-8 h-8" variant="circle" shimmer={false} />
                      <SkeletonBase className="h-4 w-20" />
                    </div>
                    <SkeletonBase className="h-8 w-20" variant="rounded" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Elegant data visualization skeleton - Dark Mode Compatible
export const DataVisualizationSkeleton: React.FC = () => (
  <div className={themeClasses(
    "backdrop-blur-sm rounded-3xl border p-8 shadow-2xl relative overflow-hidden",
    "bg-white/95 dark:bg-slate-800/95",
    "border-slate-200/60 dark:border-slate-600/60",
    "dark:shadow-white/10"
  )}>
    {/* Background elements */}
    <div className={themeClasses(
      "absolute inset-0 bg-gradient-to-br",
      "from-blue-50/30 via-white/60 to-emerald-50/30",
      "dark:from-blue-900/30 dark:via-slate-700/60 dark:to-emerald-900/30"
    )}></div>
    <div className={themeClasses(
      "absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl rounded-full blur-3xl animate-pulse",
      "from-blue-200/20 to-emerald-200/20 dark:from-blue-600/20 dark:to-emerald-600/20"
    )}></div>
    
    <div className="relative space-y-8">
      {/* Elegant header */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <SkeletonBase className="h-7 w-64" variant="rounded" />
          <SkeletonBase className="h-4 w-48" />
        </div>
        <div className="flex space-x-3">
          <SkeletonBase className="w-10 h-10" variant="rounded" shimmer={false} />
          <SkeletonBase className="w-10 h-10" variant="rounded" shimmer={false} />
          <SkeletonBase className="w-10 h-10" variant="rounded" shimmer={false} />
        </div>
      </div>

      {/* Chart area with elegant design */}
      <div className="relative">
        <div className={themeClasses(
          "bg-gradient-to-br rounded-2xl p-6 border",
          "from-slate-50/80 to-blue-50/60 dark:from-slate-700/80 dark:to-blue-900/60",
          "border-slate-200/40 dark:border-slate-600/40"
        )}>
          <SkeletonBase className="h-72 w-full" variant="rounded" />
          
          {/* Chart axes hints */}
          <div className="absolute bottom-8 left-8 right-8 flex justify-between">
            {[1, 2, 3, 4, 5].map((i) => (
              <SkeletonBase key={i} className="w-1 h-4" variant="rounded" shimmer={false} />
            ))}
          </div>
          <div className="absolute top-8 left-8 bottom-16 flex flex-col justify-between">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonBase key={i} className="w-4 h-1" variant="rounded" shimmer={false} />
            ))}
          </div>
        </div>
      </div>

      {/* Elegant legend */}
      <div className="flex justify-center">
        <div className={themeClasses(
          "backdrop-blur-sm rounded-2xl border p-4",
          "bg-white/80 dark:bg-slate-800/80",
          "border-slate-200/40 dark:border-slate-600/40"
        )}>
          <div className="flex space-x-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-3">
                <SkeletonBase className="w-4 h-4" variant="circle" shimmer={false} />
                <SkeletonBase className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className={themeClasses(
            "bg-gradient-to-br rounded-xl p-4 border",
            "from-slate-50/60 to-blue-50/40 dark:from-slate-700/60 dark:to-blue-900/40",
            "border-slate-200/40 dark:border-slate-600/40"
          )}>
            <div className="space-y-3 text-center">
              <SkeletonBase className="h-8 w-16 mx-auto" variant="rounded" />
              <SkeletonBase className="h-4 w-20 mx-auto" />
              <SkeletonBase className="h-3 w-24 mx-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Marketplace grid skeleton
export const MarketplaceGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }, (_, i) => (
      <DatasetCardSkeleton key={i} />
    ))}
  </div>
);

// Enhanced shimmer and skeleton animation styles
export const SkeletonStyles = () => (
  <style>{`
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(200%); }
    }
    
    @keyframes skeleton-pulse {
      0%, 100% { 
        opacity: 1;
        transform: scale(1);
      }
      50% { 
        opacity: 0.7;
        transform: scale(1.02);
      }
    }
    
    @keyframes elegant-float {
      0%, 100% { 
        transform: translateY(0px) rotate(0deg);
        opacity: 0.6;
      }
      50% { 
        transform: translateY(-10px) rotate(2deg);
        opacity: 0.9;
      }
    }
    
    .animate-shimmer {
      animation: shimmer 2.5s infinite linear;
    }
    
    .animate-skeleton-pulse {
      animation: skeleton-pulse 2s infinite ease-in-out;
    }
    
    .animate-elegant-float {
      animation: elegant-float 4s infinite ease-in-out;
    }
    
    /* Custom skeleton gradient animations - Dark Mode Compatible */
    .skeleton-gradient {
      background: linear-gradient(
        90deg,
        rgba(203, 213, 225, 0.4) 0%,
        rgba(241, 245, 249, 0.8) 50%,
        rgba(203, 213, 225, 0.4) 100%
      );
      background-size: 200% 100%;
      animation: skeleton-wave 2s infinite ease-in-out;
    }
    
    .dark .skeleton-gradient {
      background: linear-gradient(
        90deg,
        rgba(71, 85, 105, 0.4) 0%,
        rgba(100, 116, 139, 0.8) 50%,
        rgba(71, 85, 105, 0.4) 100%
      );
    }
    
    @keyframes skeleton-wave {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    
    /* Improved backdrop blur support */
    .skeleton-blur {
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
  `}</style>
);
