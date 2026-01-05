import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { theme } from './colors';

// Theme mode types
export type ThemeMode = 'light' | 'dark' | 'auto';

// Theme context interface
interface ThemeContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  colors: typeof theme;
  isDark: boolean;
  toggleMode: () => void;
}

// Create the theme context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme provider component
interface ThemeProviderProps {
  children: ReactNode;
  defaultMode?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultMode = 'light'
}) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    // Check for saved theme preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-mode');
      return (saved as ThemeMode) || defaultMode;
    }
    return defaultMode;
  });

  const [isDark, setIsDark] = useState(false);

  // Handle theme mode changes
  useEffect(() => {
    let actualMode = mode;

    // Handle auto mode
    if (mode === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      actualMode = mediaQuery.matches ? 'dark' : 'light';

      const handleChange = (e: MediaQueryListEvent) => {
        setIsDark(e.matches);
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    setIsDark(actualMode === 'dark');
  }, [mode]);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('theme-mode', mode);
  }, [mode]);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleMode = () => {
    setMode(current => {
      switch (current) {
        case 'light':
          return 'dark';
        case 'dark':
          return 'auto';
        case 'auto':
        default:
          return 'light';
      }
    });
  };

  const value: ThemeContextType = {
    mode,
    setMode,
    colors: theme,
    isDark,
    toggleMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Hook for easier color access
export const useColors = () => {
  const { colors } = useTheme();
  return colors;
};

// Hook for component-specific colors
export const useComponentColors = () => {
  const { colors } = useTheme();
  return colors.component;
};

export default ThemeContext;
