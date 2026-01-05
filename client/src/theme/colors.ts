/**
 * ENGIE Data Intelligence Marketplace - Color Theme System
 * Based on ENGIE Fluid Design System
 * https://www.engie.design/fluid-design-system/foundations/colors/
 */

// ENGIE Official Brand Gradient Colors
export const engieGradient = {
  // Light mode colors
  start: '#00AAFF',  // ENGIE Cyan Blue
  end: '#23D2B5',    // ENGIE Teal/Mint
  css: 'linear-gradient(135deg, #00AAFF 0%, #23D2B5 100%)',
  cssReverse: 'linear-gradient(135deg, #23D2B5 0%, #00AAFF 100%)',
  cssVertical: 'linear-gradient(180deg, #00AAFF 0%, #23D2B5 100%)',
  // Dark mode optimized - Deep Navy/Teal Elegant Gradient
  dark: {
    start: '#0a1929',    // Deep Navy (ENGIE brand inspired)
    mid: '#0d3d56',      // Deep Blue-Teal transition
    end: '#134e4a',      // Deep Teal
    css: 'linear-gradient(135deg, #0a1929 0%, #0d3d56 50%, #134e4a 100%)',
    cssReverse: 'linear-gradient(135deg, #134e4a 0%, #0d3d56 50%, #0a1929 100%)',
    cssVertical: 'linear-gradient(180deg, #0a1929 0%, #0d3d56 50%, #134e4a 100%)',
    // Accent colors for overlays (original brand colors at low opacity)
    accentBlue: 'rgba(0, 170, 255, 0.15)',
    accentTeal: 'rgba(35, 210, 181, 0.15)',
  },
} as const;

// Core Brand Colors - ENGIE Fluid Design Tokens
export const brandColors = {
  // Primary Brand Colors - ENGIE Blue
  primary: {
    blue: {
      50: '#f6f8fd',
      100: '#e7eefc',
      200: '#c0d4f9',
      300: '#7fadef',
      400: '#3c8cde',
      500: '#007acd', // ENGIE Primary Blue
      600: '#007acd',
      700: '#005aa0',
      800: '#004478',
      900: '#0b2d4e',
      950: '#051a2e',
    },
    // ENGIE Deep Navy for dark backgrounds
    navy: {
      50: '#f6f8fd',
      100: '#e7eefc',
      200: '#c0d4f9',
      300: '#7fadef',
      400: '#3c8cde',
      500: '#005aa0',
      600: '#004478',
      700: '#0b2d4e',
      800: '#051a2e',
      900: '#021520',
      950: '#010a10',
    },
  },
  
  // Secondary Brand Colors
  secondary: {
    // ENGIE Green - Success and sustainability
    green: {
      50: '#f3faf4',
      100: '#e2f3e3',
      200: '#aedfb3',
      300: '#63be74',
      400: '#199d47',
      500: '#008836', // ENGIE Primary Green
      600: '#008836',
      700: '#006725',
      800: '#004d1c',
      900: '#0a3315',
      950: '#051a0a',
    },
    // Orange for accents and warnings
    orange: {
      50: '#fff5ed',
      100: '#ffeada',
      200: '#ffc89d',
      300: '#ff8c47',
      400: '#d96929',
      500: '#bc5921',
      600: '#bc5921',
      700: '#8e441a',
      800: '#693315',
      900: '#442312',
      950: '#221109',
    },
    // Red for errors
    red: {
      50: '#fff7f5',
      100: '#ffeae5',
      200: '#ffc5b9',
      300: '#ff8979',
      400: '#f34e46',
      500: '#db3735',
      600: '#db3735',
      700: '#aa2424',
      800: '#7f1d1b',
      900: '#521814',
      950: '#290c0a',
    },
    // Ultramarine for special accents
    ultramarine: {
      50: '#f6f7fb',
      100: '#eceef7',
      200: '#ccd1e9',
      300: '#9fa9d4',
      400: '#7986bf',
      500: '#6372b2',
      600: '#44549b',
      700: '#2b3d83',
      800: '#1a2a6c',
      900: '#0d1a4a',
      950: '#060d25',
    },
  },
} as const;

// Neutral Colors - ENGIE Grey Scale
export const neutralColors = {
  grey: {
    0: '#ffffff',
    50: '#f6f8f9',
    100: '#f6f8f9',
    200: '#ebeef1',
    300: '#ccd4da',
    400: '#9eadb8',
    500: '#778c9b',
    600: '#60798b',
    700: '#435c6e',
    800: '#334551',
    900: '#232d35',
    950: '#171d21',
    1000: '#171d21',
  },
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
} as const;

// Semantic Colors - UI States and Feedback
export const semanticColors = {
  success: {
    50: '#f3faf4',
    100: '#e2f3e3',
    200: '#aedfb3',
    300: '#63be74',
    400: '#199d47',
    500: '#008836',
    600: '#008836',
    700: '#006725',
    800: '#004d1c',
    900: '#0a3315',
    950: '#051a0a',
  },
  warning: {
    50: '#fff5ed',
    100: '#ffeada',
    200: '#ffc89d',
    300: '#ff8c47',
    400: '#d96929',
    500: '#bc5921',
    600: '#bc5921',
    700: '#8e441a',
    800: '#693315',
    900: '#442312',
    950: '#221109',
  },
  error: {
    50: '#fff7f5',
    100: '#ffeae5',
    200: '#ffc5b9',
    300: '#ff8979',
    400: '#f34e46',
    500: '#db3735',
    600: '#db3735',
    700: '#aa2424',
    800: '#7f1d1b',
    900: '#521814',
    950: '#290c0a',
  },
  info: {
    50: '#f6f8fd',
    100: '#e7eefc',
    200: '#c0d4f9',
    300: '#7fadef',
    400: '#3c8cde',
    500: '#007acd',
    600: '#007acd',
    700: '#005aa0',
    800: '#004478',
    900: '#0b2d4e',
    950: '#051a2e',
  },
} as const;

// Component-Specific Color Schemes
export const componentColors = {
  // Background variations
  backgrounds: {
    light: {
      primary: neutralColors.white,
      secondary: neutralColors.grey[50],
      accent: brandColors.primary.blue[50],
      surface: neutralColors.white,
      overlay: 'rgba(0, 0, 0, 0.5)',
    },
    dark: {
      primary: neutralColors.grey[900],
      secondary: neutralColors.grey[800],
      accent: brandColors.primary.navy[900],
      surface: neutralColors.grey[800],
      overlay: 'rgba(0, 0, 0, 0.8)',
    },
    gradient: {
      light: 'linear-gradient(135deg, #f6f8f9 0%, #ffffff 100%)',
      engie: 'linear-gradient(135deg, #007acd 0%, #005aa0 100%)',
      intelligence: 'linear-gradient(135deg, #005aa0 0%, #0b2d4e 100%)',
      green: 'linear-gradient(135deg, #008836 0%, #006725 100%)',
      orange: 'linear-gradient(135deg, #bc5921 0%, #8e441a 100%)',
      darkEngie: 'linear-gradient(135deg, #0b2d4e 0%, #021520 100%)',
      darkSurface: 'linear-gradient(135deg, #232d35 0%, #334551 100%)',
    },
  },
  
  // Text colors
  text: {
    light: {
      primary: neutralColors.grey[900],
      secondary: neutralColors.grey[600],
      accent: brandColors.primary.blue[600],
      muted: neutralColors.grey[500],
      inverse: neutralColors.white,
      onSurface: neutralColors.grey[900],
    },
    dark: {
      primary: neutralColors.grey[100],
      secondary: neutralColors.grey[400],
      accent: brandColors.primary.blue[400],
      muted: neutralColors.grey[500],
      inverse: neutralColors.grey[900],
      onSurface: neutralColors.grey[100],
    },
    gradient: {
      engie: 'linear-gradient(135deg, #007acd 0%, #005aa0 100%)',
      intelligence: 'linear-gradient(135deg, #005aa0 0%, #0b2d4e 100%)',
    },
  },
  
  // Border colors
  borders: {
    light: {
      light: neutralColors.grey[200],
      medium: neutralColors.grey[300],
      strong: neutralColors.grey[400],
      accent: brandColors.primary.blue[200],
      success: semanticColors.success[200],
      warning: semanticColors.warning[200],
      error: semanticColors.error[200],
    },
    dark: {
      light: neutralColors.grey[700],
      medium: neutralColors.grey[600],
      strong: neutralColors.grey[500],
      accent: brandColors.primary.blue[600],
      success: semanticColors.success[600],
      warning: semanticColors.warning[600],
      error: semanticColors.error[600],
    },
  },
  
  // Interactive element colors
  interactive: {
    primary: {
      bg: brandColors.primary.blue[600],
      hover: brandColors.primary.blue[700],
      active: brandColors.primary.blue[800],
      text: neutralColors.white,
    },
    secondary: {
      bg: neutralColors.grey[100],
      hover: neutralColors.grey[200],
      active: neutralColors.grey[300],
      text: neutralColors.grey[900],
    },
    success: {
      bg: semanticColors.success[500],
      hover: semanticColors.success[600],
      active: semanticColors.success[700],
      text: neutralColors.white,
    },
    warning: {
      bg: semanticColors.warning[500],
      hover: semanticColors.warning[600],
      active: semanticColors.warning[700],
      text: neutralColors.white,
    },
    error: {
      bg: semanticColors.error[500],
      hover: semanticColors.error[600],
      active: semanticColors.error[700],
      text: neutralColors.white,
    },
  },
  
  // Card and surface colors
  surfaces: {
    light: {
      card: {
        bg: neutralColors.white,
        border: neutralColors.grey[200],
        shadow: 'rgba(0, 45, 78, 0.1)',
      },
      featured: {
        bg: `linear-gradient(to bottom right, ${neutralColors.grey[50]}, ${neutralColors.white})`,
        border: brandColors.primary.blue[600],
        shadow: 'rgba(0, 122, 205, 0.15)',
      },
      glass: {
        bg: 'rgba(255, 255, 255, 0.95)',
        border: 'rgba(255, 255, 255, 0.2)',
        backdrop: 'blur(12px)',
      },
    },
    dark: {
      card: {
        bg: neutralColors.grey[800],
        border: neutralColors.grey[700],
        shadow: 'rgba(0, 0, 0, 0.3)',
      },
      featured: {
        bg: `linear-gradient(to bottom right, ${neutralColors.grey[800]}, ${neutralColors.grey[700]})`,
        border: brandColors.primary.blue[500],
        shadow: 'rgba(0, 122, 205, 0.2)',
      },
      glass: {
        bg: 'rgba(51, 69, 81, 0.95)',
        border: 'rgba(148, 163, 184, 0.2)',
        backdrop: 'blur(12px)',
      },
    },
  },
  
  // Status indicator colors
  status: {
    verified: {
      bg: semanticColors.success[100],
      text: semanticColors.success[700],
      icon: semanticColors.success[600],
    },
    pending: {
      bg: semanticColors.warning[100],
      text: semanticColors.warning[700],
      icon: semanticColors.warning[600],
    },
    error: {
      bg: semanticColors.error[100],
      text: semanticColors.error[700],
      icon: semanticColors.error[600],
    },
    premium: {
      bg: `linear-gradient(to right, ${brandColors.secondary.ultramarine[500]}, ${brandColors.secondary.ultramarine[600]})`,
      text: neutralColors.white,
      border: brandColors.secondary.ultramarine[400],
    },
    subscribed: {
      bg: `linear-gradient(to right, ${semanticColors.success[500]}, ${semanticColors.success[600]})`,
      text: neutralColors.white,
      border: semanticColors.success[400],
    },
  },
  
  // Category-specific colors for ENGIE Data Domains
  categories: {
    // Core Energy Business Domains
    'CUSTOMER_CONSUMPTION': {
      bg: brandColors.primary.blue[100],
      text: brandColors.primary.blue[700],
      label: 'Customer & Consumption',
    },
    'ENERGY_BALANCING': {
      bg: brandColors.secondary.green[100],
      text: brandColors.secondary.green[700],
      label: 'Energy Balancing & Portfolio',
    },
    'ENERGY_TRADING': {
      bg: brandColors.secondary.orange[100],
      text: brandColors.secondary.orange[700],
      label: 'Energy Trading & Risk',
    },
    'CLIMATE_DECARBONIZATION': {
      bg: brandColors.secondary.green[100],
      text: brandColors.secondary.green[800],
      label: 'Climate & Decarbonization',
    },
    'ELECTRICITY_GENERATION': {
      bg: brandColors.secondary.ultramarine[100],
      text: brandColors.secondary.ultramarine[700],
      label: 'Electricity Generation',
    },
    'GAS_POWER_NETWORKS': {
      bg: neutralColors.grey[100],
      text: neutralColors.grey[700],
      label: 'Gas & Power Networks',
    },
    'DECENTRALIZED_ENERGY': {
      bg: brandColors.primary.navy[100],
      text: brandColors.primary.navy[700],
      label: 'Decentralized Energy',
    },
    'MOBILITY_EV': {
      bg: brandColors.primary.blue[100],
      text: brandColors.primary.blue[600],
      label: 'Mobility & EV Charging',
    },
    // Corporate Functions
    'BUSINESS_CONSTRUCTION': {
      bg: brandColors.secondary.orange[100],
      text: brandColors.secondary.orange[700],
      label: 'Business Development',
    },
    'FINANCE': {
      bg: brandColors.secondary.green[100],
      text: brandColors.secondary.green[700],
      label: 'Finance',
    },
    'PROCUREMENT': {
      bg: brandColors.primary.blue[100],
      text: brandColors.primary.blue[700],
      label: 'Procurement',
    },
    'LEGAL': {
      bg: neutralColors.grey[100],
      text: neutralColors.grey[700],
      label: 'Legal',
    },
    'HUMAN_RESOURCES': {
      bg: brandColors.secondary.ultramarine[100],
      text: brandColors.secondary.ultramarine[700],
      label: 'Human Resources',
    },
    'HEALTH_SAFETY': {
      bg: brandColors.secondary.red[100],
      text: brandColors.secondary.red[700],
      label: 'Health & Safety',
    },
    'INFORMATION_TECHNOLOGY': {
      bg: brandColors.primary.blue[100],
      text: brandColors.primary.blue[700],
      label: 'Information Technology',
    },
    'STRATEGY_INNOVATION': {
      bg: brandColors.secondary.ultramarine[100],
      text: brandColors.secondary.ultramarine[800],
      label: 'Strategy & Innovation',
    },
  },
} as const;

// Quality score colors
export const qualityColors = {
  excellent: {
    indicator: semanticColors.success[400],
    bg: semanticColors.success[100],
    text: semanticColors.success[700],
    threshold: 90,
  },
  good: {
    indicator: semanticColors.warning[400],
    bg: semanticColors.warning[100],
    text: semanticColors.warning[700],
    threshold: 70,
  },
  poor: {
    indicator: semanticColors.error[400],
    bg: semanticColors.error[100],
    text: semanticColors.error[700],
    threshold: 0,
  },
} as const;

// Theme configuration
export const theme = {
  brand: brandColors,
  neutral: neutralColors,
  semantic: semanticColors,
  component: componentColors,
  quality: qualityColors,
} as const;

// Color utility functions
export const getQualityColors = (score: number) => {
  if (score >= qualityColors.excellent.threshold) return qualityColors.excellent;
  if (score >= qualityColors.good.threshold) return qualityColors.good;
  return qualityColors.poor;
};

export const getCategoryColors = (category: string) => {
  return componentColors.categories[category as keyof typeof componentColors.categories] || {
    bg: neutralColors.grey[100],
    text: neutralColors.grey[700],
    label: category,
  };
};

// Export the complete theme as default
export default theme;
