// Shared Category Definitions for ENGIE Data Intelligence Marketplace
// Used by Sidebar and MarketplacePage to avoid code duplication
// Colors follow ENGIE Fluid Design System

import { 
  Users, 
  GitBranch, 
  TrendingUp, 
  Leaf, 
  Zap, 
  Network, 
  Building2, 
  Car,
  Briefcase,
  DollarSign,
  ShoppingCart,
  Scale,
  UserCog,
  HeartPulse,
  Server,
  Lightbulb,
  LucideIcon
} from 'lucide-react';
import { DatasetCategory } from '../types/dataset';

// Category item interface for shared use
export interface CategoryItem {
  icon: LucideIcon;
  label: string;
  description: string;
  path: string;
  urlCategory: string;  // kebab-case for URL
  enumValue: DatasetCategory;
  color: string;        // Tailwind color name
  count: number;        // Will be updated dynamically
  // Styling properties
  bgColor: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  countBg: string;
  countText: string;
  progressColor: string;
  hoverBg: string;
  // Card styling for MarketplacePage
  gradient: string;
  iconBgLight: string;
  // Optional flags
  featured?: boolean;
  trending?: boolean;
  premium?: boolean;
}

// Business Domains - Core energy operations
export const businessDomains: CategoryItem[] = [
  { 
    icon: Users, 
    label: 'Customer & Consumption', 
    description: 'Customer data & consumption patterns',
    path: '/marketplace?category=customer-consumption',
    urlCategory: 'customer-consumption',
    enumValue: DatasetCategory.CUSTOMER_CONSUMPTION,
    color: 'blue',
    count: 2,
    bgColor: 'bg-gradient-to-br from-[#e7eefc] to-[#c0d4f9]',
    borderColor: 'border-[#7fadef]',
    iconBg: 'bg-gradient-to-br from-[#007acd] to-[#005aa0]',
    iconColor: 'text-white',
    textColor: 'text-[#005aa0]',
    countBg: 'bg-[#007acd]',
    countText: 'text-white',
    progressColor: 'from-[#3c8cde] via-[#007acd] to-[#005aa0]',
    hoverBg: 'hover:from-[#c0d4f9] hover:to-[#e7eefc]',
    gradient: 'from-blue-500 via-blue-600 to-blue-700',
    iconBgLight: 'bg-blue-400/20',
  },
  { 
    icon: GitBranch, 
    label: 'Energy Balancing & Portfolio Management', 
    description: 'Portfolio & demand management',
    path: '/marketplace?category=energy-balancing',
    urlCategory: 'energy-balancing',
    enumValue: DatasetCategory.ENERGY_BALANCING,
    color: 'teal',
    count: 1,
    bgColor: 'bg-gradient-to-br from-teal-50 to-teal-100',
    borderColor: 'border-teal-300',
    iconBg: 'bg-gradient-to-br from-teal-500 to-teal-600',
    iconColor: 'text-white',
    textColor: 'text-teal-700',
    countBg: 'bg-teal-500',
    countText: 'text-white',
    progressColor: 'from-teal-400 via-teal-500 to-teal-600',
    hoverBg: 'hover:from-teal-100 hover:to-teal-200',
    gradient: 'from-teal-500 via-teal-600 to-teal-700',
    iconBgLight: 'bg-teal-400/20',
  },
  { 
    icon: TrendingUp, 
    label: 'Energy Trading & Risk Management', 
    description: 'Trading & risk management',
    path: '/marketplace?category=energy-trading',
    urlCategory: 'energy-trading',
    enumValue: DatasetCategory.ENERGY_TRADING,
    color: 'orange',
    count: 2,
    bgColor: 'bg-gradient-to-br from-[#fff5ed] to-[#ffeada]',
    borderColor: 'border-[#ff8c47]',
    iconBg: 'bg-gradient-to-br from-[#bc5921] to-[#8e441a]',
    iconColor: 'text-white',
    textColor: 'text-[#8e441a]',
    countBg: 'bg-[#bc5921]',
    countText: 'text-white',
    progressColor: 'from-[#d96929] via-[#bc5921] to-[#8e441a]',
    hoverBg: 'hover:from-[#ffeada] hover:to-[#ffc89d]',
    gradient: 'from-orange-500 via-orange-600 to-orange-700',
    iconBgLight: 'bg-orange-400/20',
  },
  { 
    icon: Leaf, 
    label: 'Climate, Energy Transition & Decarbonization', 
    description: 'Energy transition & sustainability',
    path: '/marketplace?category=climate-decarbonization',
    urlCategory: 'climate-decarbonization',
    enumValue: DatasetCategory.CLIMATE_DECARBONIZATION,
    color: 'green',
    count: 2,
    bgColor: 'bg-gradient-to-br from-[#e2f3e3] to-[#aedfb3]',
    borderColor: 'border-[#63be74]',
    iconBg: 'bg-gradient-to-br from-[#008836] to-[#006725]',
    iconColor: 'text-white',
    textColor: 'text-[#006725]',
    countBg: 'bg-[#008836]',
    countText: 'text-white',
    progressColor: 'from-[#199d47] via-[#008836] to-[#006725]',
    hoverBg: 'hover:from-[#aedfb3] hover:to-[#e2f3e3]',
    gradient: 'from-green-500 via-green-600 to-green-700',
    iconBgLight: 'bg-green-400/20',
  },
  { 
    icon: Zap, 
    label: 'Electricity & Utilities Generation and Storage', 
    description: 'Power generation & storage',
    path: '/marketplace?category=electricity-generation',
    urlCategory: 'electricity-generation',
    enumValue: DatasetCategory.ELECTRICITY_GENERATION,
    color: 'yellow',
    count: 7,
    bgColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
    borderColor: 'border-yellow-400',
    iconBg: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    iconColor: 'text-white',
    textColor: 'text-yellow-700',
    countBg: 'bg-yellow-500',
    countText: 'text-white',
    progressColor: 'from-yellow-400 via-yellow-500 to-yellow-600',
    hoverBg: 'hover:from-yellow-100 hover:to-yellow-200',
    gradient: 'from-yellow-500 via-yellow-600 to-yellow-700',
    iconBgLight: 'bg-yellow-400/20',
  },
  { 
    icon: Network, 
    label: 'Gas & Power Networks', 
    description: 'Grid & network operations',
    path: '/marketplace?category=gas-power-networks',
    urlCategory: 'gas-power-networks',
    enumValue: DatasetCategory.GAS_POWER_NETWORKS,
    color: 'slate',
    count: 3,
    bgColor: 'bg-gradient-to-br from-[#f6f8f9] to-[#ebeef1]',
    borderColor: 'border-[#9eadb8]',
    iconBg: 'bg-gradient-to-br from-[#60798b] to-[#435c6e]',
    iconColor: 'text-white',
    textColor: 'text-[#435c6e]',
    countBg: 'bg-[#60798b]',
    countText: 'text-white',
    progressColor: 'from-[#778c9b] via-[#60798b] to-[#435c6e]',
    hoverBg: 'hover:from-[#ebeef1] hover:to-[#ccd4da]',
    gradient: 'from-slate-500 via-slate-600 to-slate-700',
    iconBgLight: 'bg-slate-400/20',
  },
  {
    icon: Building2,
    label: 'Decentralized Energy & On-Site Solutions',
    description: 'On-site solutions & microgrids',
    path: '/marketplace?category=decentralized-energy',
    urlCategory: 'decentralized-energy',
    enumValue: DatasetCategory.DECENTRALIZED_ENERGY,
    color: 'ultramarine',
    count: 1,
    bgColor: 'bg-gradient-to-br from-[#eceef7] to-[#ccd1e9]',
    borderColor: 'border-[#7986bf]',
    iconBg: 'bg-gradient-to-br from-[#44549b] to-[#2b3d83]',
    iconColor: 'text-white',
    textColor: 'text-[#2b3d83]',
    countBg: 'bg-[#44549b]',
    countText: 'text-white',
    progressColor: 'from-[#6372b2] via-[#44549b] to-[#2b3d83]',
    hoverBg: 'hover:from-[#ccd1e9] hover:to-[#9fa9d4]',
    gradient: 'from-indigo-500 via-indigo-600 to-indigo-700',
    iconBgLight: 'bg-indigo-400/20',
  },
  {
    icon: Car,
    label: 'Mobility & EV Charging',
    description: 'Electric mobility solutions',
    path: '/marketplace?category=mobility-ev',
    urlCategory: 'mobility-ev',
    enumValue: DatasetCategory.MOBILITY_EV,
    color: 'lime',
    count: 1,
    bgColor: 'bg-gradient-to-br from-lime-50 to-lime-100',
    borderColor: 'border-lime-400',
    iconBg: 'bg-gradient-to-br from-lime-500 to-lime-600',
    iconColor: 'text-white',
    textColor: 'text-lime-700',
    countBg: 'bg-lime-500',
    countText: 'text-white',
    progressColor: 'from-lime-400 via-lime-500 to-lime-600',
    hoverBg: 'hover:from-lime-100 hover:to-lime-200',
    gradient: 'from-lime-500 via-lime-600 to-lime-700',
    iconBgLight: 'bg-lime-400/20',
  }
];

// Corporate Functions - Support and administrative domains
export const corporateFunctions: CategoryItem[] = [
  { 
    icon: Briefcase, 
    label: 'Business Development & Construction', 
    description: 'Construction & development',
    path: '/marketplace?category=business-construction',
    urlCategory: 'business-construction',
    enumValue: DatasetCategory.BUSINESS_CONSTRUCTION,
    color: 'indigo',
    count: 0,
    bgColor: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
    borderColor: 'border-indigo-300',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    iconColor: 'text-white',
    textColor: 'text-indigo-700',
    countBg: 'bg-indigo-500',
    countText: 'text-white',
    progressColor: 'from-indigo-400 via-indigo-500 to-indigo-600',
    hoverBg: 'hover:from-indigo-100 hover:to-indigo-200',
    gradient: 'from-indigo-500 via-indigo-600 to-indigo-700',
    iconBgLight: 'bg-indigo-400/20',
  },
  { 
    icon: DollarSign, 
    label: 'Finance', 
    description: 'Financial data & analytics',
    path: '/marketplace?category=finance',
    urlCategory: 'finance',
    enumValue: DatasetCategory.FINANCE,
    color: 'emerald',
    count: 0,
    bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    borderColor: 'border-emerald-300',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    iconColor: 'text-white',
    textColor: 'text-emerald-700',
    countBg: 'bg-emerald-500',
    countText: 'text-white',
    progressColor: 'from-emerald-400 via-emerald-500 to-emerald-600',
    hoverBg: 'hover:from-emerald-100 hover:to-emerald-200',
    gradient: 'from-emerald-500 via-emerald-600 to-emerald-700',
    iconBgLight: 'bg-emerald-400/20',
  },
  { 
    icon: ShoppingCart, 
    label: 'Procurement', 
    description: 'Procurement data',
    path: '/marketplace?category=procurement',
    urlCategory: 'procurement',
    enumValue: DatasetCategory.PROCUREMENT,
    color: 'rose',
    count: 0,
    bgColor: 'bg-gradient-to-br from-rose-50 to-rose-100',
    borderColor: 'border-rose-300',
    iconBg: 'bg-gradient-to-br from-rose-500 to-rose-600',
    iconColor: 'text-white',
    textColor: 'text-rose-700',
    countBg: 'bg-rose-500',
    countText: 'text-white',
    progressColor: 'from-rose-400 via-rose-500 to-rose-600',
    hoverBg: 'hover:from-rose-100 hover:to-rose-200',
    gradient: 'from-rose-500 via-rose-600 to-rose-700',
    iconBgLight: 'bg-rose-400/20',
  },
  { 
    icon: Scale, 
    label: 'Legal', 
    description: 'Regulatory compliance',
    path: '/marketplace?category=legal',
    urlCategory: 'legal',
    enumValue: DatasetCategory.LEGAL,
    color: 'navy',
    count: 1,
    bgColor: 'bg-gradient-to-br from-[#f6f8fd] to-[#e7eefc]',
    borderColor: 'border-[#3c8cde]',
    iconBg: 'bg-gradient-to-br from-[#0b2d4e] to-[#051a2e]',
    iconColor: 'text-white',
    textColor: 'text-[#0b2d4e]',
    countBg: 'bg-[#0b2d4e]',
    countText: 'text-white',
    progressColor: 'from-[#004478] via-[#0b2d4e] to-[#051a2e]',
    hoverBg: 'hover:from-[#e7eefc] hover:to-[#c0d4f9]',
    gradient: 'from-slate-700 via-slate-800 to-slate-900',
    iconBgLight: 'bg-slate-400/20',
  },
  { 
    icon: UserCog, 
    label: 'Human Resources', 
    description: 'HR data & analytics',
    path: '/marketplace?category=human-resources',
    urlCategory: 'human-resources',
    enumValue: DatasetCategory.HUMAN_RESOURCES,
    color: 'purple',
    count: 0,
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
    borderColor: 'border-purple-300',
    iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
    iconColor: 'text-white',
    textColor: 'text-purple-700',
    countBg: 'bg-purple-500',
    countText: 'text-white',
    progressColor: 'from-purple-400 via-purple-500 to-purple-600',
    hoverBg: 'hover:from-purple-100 hover:to-purple-200',
    gradient: 'from-purple-500 via-purple-600 to-purple-700',
    iconBgLight: 'bg-purple-400/20',
  },
  { 
    icon: HeartPulse, 
    label: 'Health & Safety and Security', 
    description: 'Safety & security data',
    path: '/marketplace?category=health-safety',
    urlCategory: 'health-safety',
    enumValue: DatasetCategory.HEALTH_SAFETY,
    color: 'red',
    count: 0,
    bgColor: 'bg-gradient-to-br from-[#fff7f5] to-[#ffeae5]',
    borderColor: 'border-[#ff8979]',
    iconBg: 'bg-gradient-to-br from-[#db3735] to-[#aa2424]',
    iconColor: 'text-white',
    textColor: 'text-[#aa2424]',
    countBg: 'bg-[#db3735]',
    countText: 'text-white',
    progressColor: 'from-[#f34e46] via-[#db3735] to-[#aa2424]',
    hoverBg: 'hover:from-[#ffeae5] hover:to-[#ffc5b9]',
    gradient: 'from-red-500 via-red-600 to-red-700',
    iconBgLight: 'bg-red-400/20',
  },
  { 
    icon: Server, 
    label: 'Information Technology', 
    description: 'IT systems & data',
    path: '/marketplace?category=information-technology',
    urlCategory: 'information-technology',
    enumValue: DatasetCategory.INFORMATION_TECHNOLOGY,
    color: 'sky',
    count: 0,
    bgColor: 'bg-gradient-to-br from-sky-50 to-sky-100',
    borderColor: 'border-sky-300',
    iconBg: 'bg-gradient-to-br from-sky-500 to-sky-600',
    iconColor: 'text-white',
    textColor: 'text-sky-700',
    countBg: 'bg-sky-500',
    countText: 'text-white',
    progressColor: 'from-sky-400 via-sky-500 to-sky-600',
    hoverBg: 'hover:from-sky-100 hover:to-sky-200',
    gradient: 'from-sky-500 via-sky-600 to-sky-700',
    iconBgLight: 'bg-sky-400/20',
  },
  { 
    icon: Lightbulb, 
    label: 'Strategy, Research & Innovation', 
    description: 'Research & innovation',
    path: '/marketplace?category=strategy-innovation',
    urlCategory: 'strategy-innovation',
    enumValue: DatasetCategory.STRATEGY_INNOVATION,
    color: 'amber',
    count: 0,
    bgColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    borderColor: 'border-amber-300',
    iconBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
    iconColor: 'text-white',
    textColor: 'text-amber-700',
    countBg: 'bg-amber-500',
    countText: 'text-white',
    progressColor: 'from-amber-400 via-amber-500 to-amber-600',
    hoverBg: 'hover:from-amber-100 hover:to-amber-200',
    gradient: 'from-amber-500 via-amber-600 to-amber-700',
    iconBgLight: 'bg-amber-400/20',
  },
];

// All categories combined
export const allCategories: CategoryItem[] = [...businessDomains, ...corporateFunctions];

/**
 * Category display names lookup
 * Maps UPPERCASE_SNAKE_CASE to user-friendly display names
 */
export const categoryDisplayNames: Record<string, string> = {
  'CUSTOMER_CONSUMPTION': 'Customer & Consumption',
  'ENERGY_BALANCING': 'Energy Balancing & Portfolio Management',
  'ENERGY_TRADING': 'Energy Trading & Risk Management',
  'CLIMATE_DECARBONIZATION': 'Climate, Energy Transition & Decarbonization',
  'ELECTRICITY_GENERATION': 'Electricity & Utilities Generation and Storage',
  'GAS_POWER_NETWORKS': 'Gas & Power Networks',
  'DECENTRALIZED_ENERGY': 'Decentralized Energy & On-Site Solutions',
  'MOBILITY_EV': 'Mobility & EV Charging',
  'BUSINESS_CONSTRUCTION': 'Business Development & Construction',
  'FINANCE': 'Finance',
  'PROCUREMENT': 'Procurement',
  'LEGAL': 'Legal',
  'HUMAN_RESOURCES': 'Human Resources',
  'HEALTH_SAFETY': 'Health & Safety and Security',
  'INFORMATION_TECHNOLOGY': 'Information Technology',
  'STRATEGY_INNOVATION': 'Strategy, Research & Innovation',
};

/**
 * Get display name for a category
 * @param category - Category key (UPPERCASE_SNAKE_CASE)
 * @returns User-friendly display name
 */
export const getCategoryDisplayName = (category: string): string => {
  return categoryDisplayNames[category] || category;
};

// Helper to get category by URL slug
export const getCategoryByUrl = (urlCategory: string): CategoryItem | undefined => {
  return allCategories.find(cat => cat.urlCategory === urlCategory);
};

// Helper to get category by enum value (UPPERCASE_SNAKE_CASE)
export const getCategoryByEnum = (enumValue: DatasetCategory | string): CategoryItem | undefined => {
  return allCategories.find(cat => cat.enumValue === enumValue);
};

// Helper to get hover gradient classes for icon (used in Sidebar)
export const getIconHoverClasses = (color: string): string => {
  const colorMap: Record<string, string> = {
    // ENGIE Primary Colors
    'blue': 'group-hover:from-[#007acd] group-hover:to-[#005aa0]',
    'navy': 'group-hover:from-[#0b2d4e] group-hover:to-[#051a2e]',
    // ENGIE Secondary Colors
    'green': 'group-hover:from-[#008836] group-hover:to-[#006725]',
    'orange': 'group-hover:from-[#bc5921] group-hover:to-[#8e441a]',
    'red': 'group-hover:from-[#db3735] group-hover:to-[#aa2424]',
    'ultramarine': 'group-hover:from-[#44549b] group-hover:to-[#2b3d83]',
    // Extended Palette Colors
    'emerald': 'group-hover:from-emerald-500 group-hover:to-emerald-600',
    'teal': 'group-hover:from-teal-500 group-hover:to-teal-600',
    'amber': 'group-hover:from-amber-500 group-hover:to-amber-600',
    'yellow': 'group-hover:from-yellow-500 group-hover:to-yellow-600',
    'lime': 'group-hover:from-lime-500 group-hover:to-lime-600',
    'purple': 'group-hover:from-purple-500 group-hover:to-purple-600',
    'indigo': 'group-hover:from-indigo-500 group-hover:to-indigo-600',
    'rose': 'group-hover:from-rose-500 group-hover:to-rose-600',
    'sky': 'group-hover:from-sky-500 group-hover:to-sky-600',
    'slate': 'group-hover:from-slate-500 group-hover:to-slate-600',
    'cyan': 'group-hover:from-cyan-500 group-hover:to-cyan-600',
    'fuchsia': 'group-hover:from-fuchsia-500 group-hover:to-fuchsia-600',
    'violet': 'group-hover:from-violet-500 group-hover:to-violet-600',
  };
  return colorMap[color] || colorMap['blue'];
};

// Helper to update category counts based on datasets
export const updateCategoryCounts = (
  categories: CategoryItem[], 
  datasets: { category: DatasetCategory }[]
): CategoryItem[] => {
  return categories.map(cat => ({
    ...cat,
    count: datasets.filter(d => d.category === cat.enumValue).length
  }));
};

