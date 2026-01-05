import { theme } from './colors';
import { cn } from '../utils/cn';

/**
 * Theme utility functions for consistent color usage
 * and easy Tailwind class generation
 */

// Generate Tailwind background classes with dark mode support
export const bg = {
  primary: 'bg-navy-800 dark:bg-slate-900',
  secondary: 'bg-slate-50 dark:bg-slate-700/50',
  white: 'bg-white dark:bg-slate-800',
  accent: 'bg-blue-600 dark:bg-blue-500',
  success: 'bg-emerald-500 dark:bg-emerald-600',
  warning: 'bg-amber-500 dark:bg-amber-600',
  error: 'bg-crimson-500 dark:bg-crimson-600',
  
  // Gradient backgrounds
  gradient: {
    engie: 'bg-gradient-engie',
    intelligence: 'bg-gradient-intelligence',
    light: 'bg-gradient-light dark:bg-gradient-to-b dark:from-slate-900 dark:to-slate-800',
    emerald: 'bg-gradient-emerald',
    amber: 'bg-gradient-amber',
    darkSurface: 'bg-gradient-to-br from-slate-900 to-slate-800',
  },
  
  // Card backgrounds - Enhanced contrast for dark mode
  card: 'bg-white dark:bg-slate-800/90',
  cardHover: 'hover:bg-slate-50 dark:hover:bg-slate-600/50',
  
  // Glass effect - More elegant dark mode
  glass: 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md',
  
  // Page backgrounds - Enhanced contrast
  page: 'bg-gradient-to-b from-slate-50 via-white to-blue-50/30 dark:from-black dark:via-slate-950 dark:to-slate-900',
  
  // Header specific backgrounds
  header: {
    primary: 'bg-white/95 dark:bg-slate-900/95',
    dropdown: 'bg-white dark:bg-slate-800',
    dropdownHeader: 'bg-slate-50 dark:bg-slate-700',
    button: 'bg-slate-100 dark:bg-slate-700/70',
    buttonHover: 'hover:bg-slate-200 dark:hover:bg-slate-600',
  },
  
  // Sidebar specific backgrounds - Enhanced contrast
  sidebar: {
    primary: 'bg-gradient-to-b from-white via-slate-50/30 to-white dark:from-slate-900 dark:via-slate-800/80 dark:to-slate-900',
    overlay: 'bg-navy-900/50 dark:bg-black/80',
    logoSection: 'bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    adminSection: 'bg-gradient-to-br from-indigo-50 via-slate-50 to-purple-50 dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    footerSection: 'bg-gradient-to-br from-emerald-50 via-slate-50 to-blue-50 dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    navItemActive: 'bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 dark:from-blue-500 dark:via-blue-600 dark:to-blue-700',
    navItemHover: 'hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 dark:hover:from-slate-700/70 dark:hover:to-slate-600/70',
    categoryCard: 'bg-white dark:bg-slate-800/95',
    categoryCardHover: 'hover:shadow-lg dark:hover:shadow-slate-900/30',
    closeButton: 'hover:bg-slate-100 dark:hover:bg-slate-600',
  },
  
  // Footer specific backgrounds
  footer: {
    primary: 'bg-white dark:bg-slate-900',
    section: 'bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900',
  },
  
  // Dashboard specific backgrounds - ENGIE Brand Gradient (#00AAFF → #23D2B5)
  dashboard: {
    hero: 'bg-gradient-engie-hero',
    heroOverlay: 'bg-gradient-to-r from-white/5 to-transparent dark:from-black/20 dark:to-transparent',
    heroEnhanced: 'dark:from-[#008ACC] dark:to-[#1BA896]',
    heroTextBg: 'dark:bg-black/20 dark:backdrop-blur-sm dark:rounded-lg dark:px-4 dark:py-2',
    statCard: 'bg-white dark:bg-gradient-to-br dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    statCardPattern: 'bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-500/20 dark:via-indigo-500/15 dark:to-purple-500/10',
    statCardIcon: 'bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-600 dark:via-indigo-600 dark:to-purple-600',
    chartCard: 'bg-white dark:bg-gradient-to-br dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    chartTooltip: 'bg-white dark:bg-slate-800',
    activityCard: 'bg-white dark:bg-gradient-to-br dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    datasetCard: 'bg-white dark:bg-gradient-to-br dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
    datasetCardHover: 'hover:bg-gradient-to-br hover:from-blue-50/50 hover:to-white dark:hover:bg-gradient-to-br dark:hover:from-slate-700 dark:hover:via-slate-600/80 dark:hover:to-slate-700',
    beautifulBorder: 'border-slate-200/80 dark:border-slate-600/50',
    accentBorder: 'hover:border-blue-300/70 dark:hover:border-blue-400/60',
    elegantCard: 'bg-gradient-to-br from-white via-slate-50/30 to-white dark:from-slate-800 dark:via-slate-700/50 dark:to-slate-800',
    lightShadow: 'shadow-lg hover:shadow-xl',
    elegantShadow: 'shadow-md hover:shadow-lg',
    cardShadow: 'shadow-lg hover:shadow-xl dark:shadow-white/10 dark:hover:shadow-white/20',
    whiteShadow: 'dark:shadow-white/10 dark:hover:shadow-white/20',
    badgeShadow: 'shadow-lg dark:shadow-white/20',
    panelShadow: 'shadow-lg dark:shadow-white/15',
  },
} as const;

// Generate Tailwind text classes with dark mode support - Enhanced contrast
export const text = {
  primary: 'text-navy-800 dark:text-slate-50',
  secondary: 'text-slate-500 dark:text-slate-300',
  accent: 'text-blue-600 dark:text-blue-300',
  muted: 'text-slate-400 dark:text-slate-400',
  inverse: 'text-white dark:text-slate-900',
  success: 'text-emerald-600 dark:text-emerald-300',
  warning: 'text-amber-600 dark:text-amber-300',
  error: 'text-crimson-600 dark:text-crimson-300',
  onSurface: 'text-slate-900 dark:text-slate-50',
  
  // Header specific text colors for better contrast
  header: {
    primary: 'text-navy-800 dark:text-slate-50',
    secondary: 'text-slate-600 dark:text-slate-200',
    muted: 'text-slate-500 dark:text-slate-300',
    accent: 'text-blue-600 dark:text-blue-300',
  },
  
  // Sidebar specific text colors - Enhanced contrast
  sidebar: {
    primary: 'text-navy-800 dark:text-slate-50',
    secondary: 'text-slate-700 dark:text-slate-100',
    muted: 'text-slate-500 dark:text-slate-300',
    accent: 'text-blue-600 dark:text-blue-300',
    navItemActive: 'text-white dark:text-white',
    navItemInactive: 'text-slate-700 dark:text-slate-200',
    navItemHover: 'hover:text-blue-800 dark:hover:text-blue-200',
    categoryTitle: 'text-slate-700 dark:text-slate-100',
    categoryDescription: 'text-slate-500 dark:text-slate-300',
    sectionTitle: 'bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 dark:from-blue-300 dark:via-blue-400 dark:to-blue-500 bg-clip-text text-transparent',
  },
  
  // Footer specific text colors
  footer: {
    primary: 'text-navy-800 dark:text-slate-50',
    secondary: 'text-slate-600 dark:text-slate-300',
    muted: 'text-slate-500 dark:text-slate-400',
    brand: 'text-navy-700 dark:text-white',
    brandSecondary: 'text-slate-600 dark:text-slate-400',
    link: 'text-slate-600 dark:text-slate-300 hover:text-navy-700 dark:hover:text-slate-100',
  },
  
  // Dashboard specific text colors - Enhanced contrast
  dashboard: {
    title: 'text-navy-800 dark:text-white',
    statTitle: 'text-slate-500 dark:text-slate-300',
    statValue: 'text-navy-800 dark:text-white',
    chartTitle: 'text-navy-800 dark:text-white',
    chartSubtitle: 'text-slate-500 dark:text-slate-300',
    activityText: 'text-slate-600 dark:text-white',
    activityMuted: 'text-slate-500 dark:text-slate-300',
    datasetTitle: 'text-navy-800 dark:text-white',
    datasetSubtitle: 'text-slate-600 dark:text-slate-200',
    datasetMuted: 'text-slate-500 dark:text-slate-300',
    heroText: 'text-slate-300 dark:text-white',
    heroTitle: 'text-white dark:text-white',
    heroSubtitle: 'text-slate-300 dark:text-white',
    heroStats: 'text-blue-400 dark:text-white',
    heroStatsLabel: 'text-slate-400 dark:text-white',
    heroBadge: 'text-blue-400 dark:text-white',
  },
  
  // Text gradients
  gradient: {
    engie: 'text-gradient-engie',
    intelligence: 'text-gradient-intelligence',
  },
} as const;

// Generate Tailwind border classes with dark mode support - Enhanced contrast
export const border = {
  light: 'border-slate-200 dark:border-slate-600',
  medium: 'border-slate-300 dark:border-slate-500',
  strong: 'border-slate-400 dark:border-slate-400',
  accent: 'border-blue-200 dark:border-blue-500',
  success: 'border-emerald-200 dark:border-emerald-500',
  warning: 'border-amber-200 dark:border-amber-500',
  error: 'border-crimson-200 dark:border-crimson-500',
  primary: 'border-navy-800 dark:border-slate-500',
  
  // Header specific borders
  header: {
    light: 'border-slate-200 dark:border-slate-600',
    dropdown: 'border-slate-200 dark:border-slate-600',
  },
  
  // Sidebar specific borders - Enhanced contrast
  sidebar: {
    light: 'border-slate-300 dark:border-slate-600',
    section: 'border-slate-300 dark:border-slate-600',
  },
  
  // Footer specific borders
  footer: {
    top: 'border-slate-200 dark:border-slate-700',
    section: 'border-slate-200 dark:border-slate-700',
  },
  
  // Dashboard specific borders - Enhanced contrast
  dashboard: {
    card: 'border-slate-200 dark:border-slate-600',
    section: 'border-slate-200 dark:border-slate-600',
    strong: 'border-slate-300 dark:border-slate-500',
    accent: 'border-blue-200 dark:border-blue-500',
  },
} as const;

// Generate button classes
export const button = {
  primary: 'btn-engie',
  secondary: 'btn-outline-engie',
  intelligence: 'btn-intelligence',
  success: 'btn-emerald',
  
  // Custom button variants
  ghost: 'hover:bg-slate-100 text-slate-700 transition-colors',
  link: 'text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline',
} as const;

// Generate card classes with dark mode support
export const card = {
  default: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-card hover:shadow-engie transition-all duration-300 hover:-translate-y-1',
  featured: 'bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-700 border-2 border-blue-700 dark:border-blue-500 rounded-xl shadow-engie-lg hover:shadow-intelligence transition-all duration-300',
  intelligence: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-card hover:shadow-intelligence transition-all duration-300 hover:-translate-y-1',
  glass: 'bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-white/20 dark:border-slate-600/20',
} as const;

// Generate badge classes
export const badge = {
  default: 'badge-engie',
  intelligence: 'badge-intelligence',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
  
  // Status badges
  verified: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  pending: 'bg-amber-100 text-amber-700 border border-amber-200',
  premium: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white',
  subscribed: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white',
} as const;

// Shadow utilities
export const shadow = {
  card: 'shadow-card',
  engie: 'shadow-engie',
  engieLg: 'shadow-engie-lg',
  intelligence: 'shadow-intelligence',
  dropdown: 'shadow-dropdown',
} as const;

// Animation utilities
export const animate = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  slideIn: 'animate-slide-in',
  slideInRight: 'animate-slide-in-right',
  pulse: 'animate-pulse',
  bounce: 'animate-bounce-subtle',
  float: 'animate-float',
} as const;

// Quality score utilities
export const getQualityClasses = (score: number) => {
  return {
    indicator: score >= 90 ? 'bg-emerald-400' : score >= 70 ? 'bg-amber-400' : 'bg-crimson-400',
    bg: score >= 90 ? 'bg-emerald-100' : score >= 70 ? 'bg-amber-100' : 'bg-crimson-100',
    text: score >= 90 ? 'text-emerald-700' : score >= 70 ? 'text-amber-700' : 'text-crimson-700',
    border: score >= 90 ? 'border-emerald-200' : score >= 70 ? 'border-amber-200' : 'border-crimson-200',
  };
};

// Category display names - maps UPPERCASE_SNAKE_CASE to user-friendly text
const categoryDisplayNames: Record<string, string> = {
  'CUSTOMER_CONSUMPTION': 'Customer & Consumption',
  'ENERGY_BALANCING': 'Energy Balancing',
  'ENERGY_TRADING': 'Energy Trading',
  'CLIMATE_DECARBONIZATION': 'Climate & Decarbonization',
  'ELECTRICITY_GENERATION': 'Electricity Generation',
  'GAS_POWER_NETWORKS': 'Gas & Power Networks',
  'DECENTRALIZED_ENERGY': 'Decentralized Energy',
  'MOBILITY_EV': 'Mobility & EV',
  'BUSINESS_CONSTRUCTION': 'Business & Construction',
  'FINANCE': 'Finance',
  'PROCUREMENT': 'Procurement',
  'LEGAL': 'Legal',
  'HUMAN_RESOURCES': 'Human Resources',
  'HEALTH_SAFETY': 'Health & Safety',
  'INFORMATION_TECHNOLOGY': 'Information Technology',
  'STRATEGY_INNOVATION': 'Strategy & Innovation',
};

// Category utilities - returns styling and display name for category badges
export const getCategoryClasses = (category: string) => {
  const categoryMap: Record<string, { bg: string; text: string }> = {
    // Business Domains
    'CUSTOMER_CONSUMPTION': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300' },
    'ENERGY_BALANCING': { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-300' },
    'ENERGY_TRADING': { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-300' },
    'CLIMATE_DECARBONIZATION': { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300' },
    'ELECTRICITY_GENERATION': { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300' },
    'GAS_POWER_NETWORKS': { bg: 'bg-slate-100 dark:bg-slate-700/50', text: 'text-slate-700 dark:text-slate-300' },
    'DECENTRALIZED_ENERGY': { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-300' },
    'MOBILITY_EV': { bg: 'bg-lime-100 dark:bg-lime-900/30', text: 'text-lime-700 dark:text-lime-300' },
    // Corporate Functions
    'BUSINESS_CONSTRUCTION': { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-300' },
    'FINANCE': { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300' },
    'PROCUREMENT': { bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-700 dark:text-rose-300' },
    'LEGAL': { bg: 'bg-slate-200 dark:bg-slate-700/50', text: 'text-slate-800 dark:text-slate-200' },
    'HUMAN_RESOURCES': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300' },
    'HEALTH_SAFETY': { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300' },
    'INFORMATION_TECHNOLOGY': { bg: 'bg-sky-100 dark:bg-sky-900/30', text: 'text-sky-700 dark:text-sky-300' },
    'STRATEGY_INNOVATION': { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300' },
  };
  
  const styles = categoryMap[category] || { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300' };
  const label = categoryDisplayNames[category] || category;
  
  return { ...styles, label };
};

// Status utilities
export const getStatusClasses = (status: 'verified' | 'pending' | 'error' | 'premium' | 'subscribed') => {
  const statusMap = {
    verified: {
      container: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
      icon: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    pending: {
      container: 'bg-amber-100 text-amber-700 border border-amber-200',
      icon: 'text-amber-600',
      bg: 'bg-amber-100',
    },
    error: {
      container: 'bg-crimson-100 text-crimson-700 border border-crimson-200',
      icon: 'text-crimson-600',
      bg: 'bg-crimson-100',
    },
    premium: {
      container: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white',
      icon: 'text-white',
      bg: 'bg-purple-500',
    },
    subscribed: {
      container: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white',
      icon: 'text-white',
      bg: 'bg-emerald-500',
    },
  };
  
  return statusMap[status];
};

// Layout utilities
export const layout = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  section: 'py-8 lg:py-12',
  grid: {
    responsive2: 'grid-responsive-2',
    responsive3: 'grid-responsive-3',
    responsive4: 'grid-responsive-4',
    engie: 'grid-engie',
    intelligence: 'grid-intelligence',
  },
  spacing: {
    responsive: 'space-responsive',
    section: 'mb-6 lg:mb-8',
  },
} as const;

// Interactive state utilities
export const interactive = {
  hover: {
    lift: 'hover-lift',
    glow: 'hover-glow',
    scale: 'hover:scale-105 transition-transform duration-200',
    shadow: 'hover:shadow-xl transition-shadow duration-300',
  },
  focus: {
    ring: 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
    border: 'focus:border-blue-500',
  },
  active: {
    scale: 'active:scale-95',
    shadow: 'active:shadow-md',
  },
} as const;

// Responsive utilities
export const responsive = {
  text: {
    xl: 'text-responsive-xl',
    '2xl': 'text-responsive-2xl',
    '3xl': 'text-responsive-3xl',
  },
  padding: {
    responsive: 'p-responsive',
    x: 'px-responsive',
    y: 'py-responsive',
  },
  hidden: {
    mobile: 'mobile-hidden',
    tablet: 'tablet-hidden',
  },
  only: {
    mobile: 'mobile-only',
    tablet: 'tablet-only',
  },
} as const;

// Utility function to combine theme classes with custom classes
export const themeClasses = (...classes: (string | undefined | null | false)[]) => {
  return cn(...classes);
};

// Function to get CSS variables from theme
export const getCSSVariables = () => {
  return {
    '--color-primary': theme.brand.primary.navy[800],
    '--color-primary-hover': theme.brand.primary.navy[700],
    '--color-secondary': theme.neutral.grey[500],
    '--color-accent': theme.brand.primary.blue[600],
    '--color-success': theme.semantic.success[500],
    '--color-warning': theme.semantic.warning[500],
    '--color-error': theme.semantic.error[500],
    '--color-background': theme.neutral.white,
    '--color-surface': theme.neutral.grey[50],
    '--color-border': theme.neutral.grey[200],
    '--shadow-card': '0 4px 6px -1px rgba(0, 8, 53, 0.1), 0 2px 4px -1px rgba(0, 8, 53, 0.06)',
    '--shadow-engie': '0 10px 25px -5px rgba(0, 8, 53, 0.1), 0 4px 6px -2px rgba(0, 8, 53, 0.05)',
  };
};

// Export all utilities as a single object for easier importing
export const themeUtils = {
  bg,
  text,
  border,
  button,
  card,
  badge,
  shadow,
  animate,
  layout,
  interactive,
  responsive,
  getQualityClasses,
  getCategoryClasses,
  getStatusClasses,
  themeClasses,
  getCSSVariables,
} as const;

export default themeUtils;
