import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme, themeClasses } from '../../theme';

interface DarkModeToggleProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showLabels?: boolean;
}

/**
 * Elegant Dark Mode Toggle Switch
 * 
 * A beautiful on/off toggle switch for dark mode with smooth animations.
 * Simple binary toggle between light and dark modes.
 */
export const DarkModeToggle: React.FC<DarkModeToggleProps> = ({
  size = 'md',
  className = '',
  showLabels = false,
}) => {
  const { isDark, setMode } = useTheme();

  const toggleDarkMode = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  // Size configurations
  const sizeConfigs = {
    sm: {
      container: 'w-12 h-6',
      thumb: 'w-5 h-5',
      translate: isDark ? 'translate-x-6' : 'translate-x-0.5',
      icon: 'w-3 h-3',
      padding: 'p-0.5',
    },
    md: {
      container: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: isDark ? 'translate-x-7' : 'translate-x-0.5',
      icon: 'w-3.5 h-3.5',
      padding: 'p-0.5',
    },
    lg: {
      container: 'w-16 h-8',
      thumb: 'w-7 h-7',
      translate: isDark ? 'translate-x-8' : 'translate-x-0.5',
      icon: 'w-4 h-4',
      padding: 'p-0.5',
    },
  };

  const config = sizeConfigs[size];

  return (
    <div className={themeClasses('flex items-center space-x-3', className)}>
      {showLabels && (
        <span className={themeClasses(
          'text-sm font-medium transition-colors duration-200',
          isDark ? 'text-slate-400' : 'text-slate-600'
        )}>
          Light
        </span>
      )}
      
      {/* Toggle Switch */}
      <button
        onClick={toggleDarkMode}
        className={themeClasses(
          'relative inline-flex items-center rounded-full transition-all duration-300 ease-in-out',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          'hover:scale-105 active:scale-95',
          config.container,
          config.padding,
          isDark 
            ? 'bg-gradient-to-r from-slate-700 to-slate-800 shadow-inner' 
            : 'bg-gradient-to-r from-slate-200 to-slate-300 shadow-sm'
        )}
        role="switch"
        aria-checked={isDark}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        {/* Background Track */}
        <div className={themeClasses(
          'absolute inset-0 rounded-full transition-all duration-300',
          isDark
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg'
            : 'bg-gradient-to-r from-slate-300 to-slate-400 shadow-sm'
        )} />
        
        {/* Moving Thumb */}
        <div className={themeClasses(
          'relative flex items-center justify-center rounded-full transition-all duration-300 ease-in-out',
          'bg-white shadow-lg transform',
          config.thumb,
          config.translate,
          'z-10'
        )}>
          {/* Icon inside thumb */}
          <div className={themeClasses(
            'transition-all duration-300 ease-in-out',
            isDark ? 'text-slate-700 rotate-0' : 'text-slate-600 rotate-0'
          )}>
            {isDark ? (
              <Moon className={themeClasses(config.icon, 'fill-current')} />
            ) : (
              <Sun className={themeClasses(config.icon)} />
            )}
          </div>
        </div>

        {/* Glow Effect */}
        <div className={themeClasses(
          'absolute inset-0 rounded-full transition-opacity duration-300 pointer-events-none',
          isDark 
            ? 'bg-blue-400/20 opacity-100' 
            : 'bg-slate-400/10 opacity-50'
        )} />
      </button>

      {showLabels && (
        <span className={themeClasses(
          'text-sm font-medium transition-colors duration-200',
          isDark ? 'text-slate-300' : 'text-slate-400'
        )}>
          Dark
        </span>
      )}
    </div>
  );
};

export default DarkModeToggle;
