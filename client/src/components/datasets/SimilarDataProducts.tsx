import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { themeClasses } from '../../theme';
import { SectionHeader } from '../common/SectionHeader';
import { MiniDataProductCard, MiniDataProductCardSkeleton } from './MiniDataProductCard';
import { DataProduct } from '../../types/dataproduct';

// Flexible product type that works with both API Dataset and DataProduct
type ProductLike = DataProduct | {
  id: string;
  title: string;
  description: string;
  category: string;
  trending?: boolean;
  previewImage?: string;
  rating?: number;
  provider?: any;
  curatedProducts?: any;
  [key: string]: any;
};

interface SimilarDataProductsProps {
  currentProductId: string;
  category: string;
  categoryLabel: string;
  products: ProductLike[];
  maxProducts?: number;
}

// Normalize API Dataset or DataProduct to a consistent format for MiniDataProductCard
const normalizeProduct = (product: ProductLike): DataProduct => {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    category: product.category,
    trending: product.trending ?? false,
    previewImage: product.previewImage || (product as any).preview_image,
    rating: product.rating ?? 4.5,
    ratingsCount: (product as any).ratingsCount ?? 0,
    downloadCount: (product as any).downloadCount ?? 0,
    qualityScore: (product as any).qualityScore ?? 85,
    frequency: (product as any).frequency ?? 'Daily',
    lastUpdated: (product as any).lastUpdated ?? (product as any).last_updated ?? new Date().toISOString(),
    dpIdentifier: (product as any).dpIdentifier ?? '',
    valueProposition: (product as any).valueProposition ?? '',
    tags: product.tags ?? [],
    provider: typeof product.provider === 'string' 
      ? { id: '1', name: product.provider, businessOwner: '', technicalOwner: '' }
      : product.provider ?? { id: '1', name: 'Unknown', businessOwner: '', technicalOwner: '' },
    curatedProducts: product.curatedProducts,
    consumerPersona: (product as any).consumerPersona,
  } as DataProduct;
};

/**
 * Similar Data Products Section - Shows related products from same category or trending
 */
export const SimilarDataProducts: React.FC<SimilarDataProductsProps> = ({
  currentProductId,
  category,
  categoryLabel,
  products,
  maxProducts = 8
}) => {
  // Filter: same category OR trending, excluding current product
  const recommendedProducts = products
    .filter(d => d.id !== currentProductId)
    .filter(d => d.category === category || d.trending)
    // Sort: same category first, then trending
    .sort((a, b) => {
      const aScore = (a.category === category ? 2 : 0) + (a.trending ? 1 : 0);
      const bScore = (b.category === category ? 2 : 0) + (b.trending ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, maxProducts);

  if (recommendedProducts.length === 0) {
    return null;
  }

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
          icon={Sparkles}
          title="Recommended Data Products"
          iconGradient="from-[#00AAFF] to-[#23D2B5]"
        />
      </div>

      {/* Products Grid */}
      <div className="px-6 pb-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {recommendedProducts.map((product) => (
          <MiniDataProductCard 
            key={product.id} 
            product={normalizeProduct(product)} 
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Skeleton loader for SimilarDataProducts section
 */
export const SimilarDataProductsSkeleton: React.FC = () => (
  <div className={themeClasses(
    "rounded-2xl overflow-hidden",
    "bg-white dark:bg-slate-800/95",
    "shadow-lg dark:shadow-xl",
    "border border-slate-200/60 dark:border-slate-700/60"
  )}>
    {/* Header Skeleton */}
    <div className="px-6 py-5 border-b border-slate-200/60 dark:border-slate-600/40">
      <div className="flex items-center space-x-3 animate-pulse">
        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-600 rounded-xl"></div>
        <div className="w-48 h-7 bg-slate-200 dark:bg-slate-600 rounded"></div>
      </div>
    </div>

    {/* Products Grid Skeleton */}
    <div className="px-6 py-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {[1, 2, 3, 4].map((i) => (
        <MiniDataProductCardSkeleton key={i} />
      ))}
    </div>

    {/* View All Skeleton */}
    <div className="px-6 pb-6 animate-pulse">
      <div className="h-11 bg-slate-200 dark:bg-slate-600 rounded-xl"></div>
    </div>
  </div>
);

export default SimilarDataProducts;

