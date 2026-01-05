import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryItem } from '../../data/categories';

// Category images - high quality energy/business related images
export const categoryImages: Record<string, string> = {
  'customer-consumption': 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=600&fit=crop',
  'energy-balancing': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=600&fit=crop',
  'energy-trading': 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=600&fit=crop',
  'climate-decarbonization': 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=600&fit=crop',
  'electricity-generation': 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=600&fit=crop',
  'gas-power-networks': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
  'decentralized-energy': 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600&h=600&fit=crop',
  'mobility-ev': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=600&fit=crop',
  'business-construction': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=600&fit=crop',
  'finance': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=600&fit=crop',
  'procurement': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop',
  'legal': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=600&fit=crop',
  'human-resources': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=600&fit=crop',
  'health-safety': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=600&fit=crop',
  'information-technology': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=600&fit=crop',
  'strategy-innovation': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=600&fit=crop',
};

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=600&fit=crop';

interface CategoryCardProps {
  category: CategoryItem;
  count: number;
  index?: number;
  showDescription?: boolean;
  isLoading?: boolean;
}

/**
 * Premium Category Card with elegant design
 * Used in HomePage and MarketplacePage for domain exploration
 */
export const CategoryCard = ({ 
  category, 
  count, 
  index = 0,
  showDescription = true,
  isLoading = false
}: CategoryCardProps) => {
  const imageUrl = categoryImages[category.urlCategory] || DEFAULT_IMAGE;
  
  return (
    <Link
      to={`/marketplace?category=${category.urlCategory}`}
      className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={imageUrl} 
          alt={category.label}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      
      {/* Gradient overlays */}
      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-85 group-hover:opacity-90 transition-opacity duration-300`}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
      
      {/* Icon badge - top left */}
      <div className="absolute top-3 left-3 lg:top-4 lg:left-4 z-10">
        <div className="w-10 h-10 lg:w-11 lg:h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/25 group-hover:bg-white/30 group-hover:scale-105 transition-all duration-300">
          <category.icon className="w-5 h-5 lg:w-5.5 lg:h-5.5 text-white" />
        </div>
      </div>
      
      {/* Content - Centered title and description */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 lg:p-5 z-10 text-center">
        {/* Category Title - Large and centered */}
        <h3 className="text-white text-xl lg:text-2xl xl:text-3xl font-bold leading-tight mb-2 drop-shadow-lg">
          {category.label}
        </h3>
        
        {/* Description */}
        {showDescription && category.description && (
          <p className="text-white/80 text-xs lg:text-sm font-normal leading-relaxed line-clamp-2 max-w-[90%]">
            {category.description}
          </p>
        )}
      </div>
      
      {/* Data Product Count Badge - Bottom */}
      <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5 z-10 flex justify-center">
        <div className="flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full border border-white/25 group-hover:bg-white/25 transition-all duration-300">
          <span className="text-white text-xs lg:text-sm font-semibold">
            {isLoading ? "-" : `${count} Data Product${count !== 1 ? 's' : ''}`}
          </span>
          <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;

