/**
 * Theme System Entry Point
 * 
 * This file exports all theme-related utilities and configurations
 * for easy importing throughout the application.
 */

// Core theme exports
export { default as theme } from './colors';
export * from './colors';

// Theme context and hooks
export { ThemeProvider, useTheme, useColors, useComponentColors } from './ThemeContext';
export type { ThemeMode } from './ThemeContext';

// Theme components
export { DarkModeToggle } from '../components/common/DarkModeToggle';

// Theme utilities
export { default as themeUtils } from './utils';
export * from './utils';

// Re-export commonly used utilities for convenience
export {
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
} from './utils';
