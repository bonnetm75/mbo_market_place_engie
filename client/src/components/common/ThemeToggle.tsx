import React, { useState, useEffect } from 'react';
import { Sun, Moon, Monitor, ChevronDown } from 'lucide-react';
import { useTheme, themeClasses, text, bg, border } from '../../theme';

interface ThemeToggleProps {
  variant?: 'button' | 'dropdown';
  showLabel?: boolean;
  className?: string;
}

/**
 * Theme Toggle Component
 * 
 * Provides a user interface for switching between light, dark, and auto themes.
 * Supports both button and dropdown variants.
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'button',
  showLabel = true,
  className = '',
}) => {
  const { mode, setMode, isDark, toggleMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.theme-toggle-dropdown')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Theme options
  const themeOptions = [
    {
      value: 'light' as const,
      label: 'Light',
      icon: Sun,
      description: 'Light mode',
    },
    {
      value: 'dark' as const,
      label: 'Dark',
      icon: Moon,
      description: 'Dark mode',
    },
    {
      value: 'auto' as const,
      label: 'Auto',
      icon: Monitor,
      description: 'System preference',
    },
  ];

  const currentTheme = themeOptions.find(option => option.value === mode);
  const CurrentIcon = currentTheme?.icon || Sun;

  if (variant === 'button') {
    return (
      <button
        onClick={toggleMode}
        className={themeClasses(
          'inline-flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200',
          'hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          bg.secondary,
          text.secondary,
          'hover:' + text.primary,
          className
        )}
        title={`Current theme: ${currentTheme?.label} (${isDark ? 'Dark' : 'Light'})`}
      >
        <CurrentIcon className="w-4 h-4" />
        {showLabel && <span className="text-sm font-medium">{currentTheme?.label}</span>}
      </button>
    );
  }

  return (
    <div className={themeClasses('relative theme-toggle-dropdown', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={themeClasses(
          'inline-flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200',
          'hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          bg.secondary,
          text.secondary,
          'hover:' + text.primary,
          border.light
        )}
      >
        <CurrentIcon className="w-4 h-4" />
        {showLabel && (
          <>
            <span className="text-sm font-medium">{currentTheme?.label}</span>
            <ChevronDown className={themeClasses(
              'w-3 h-3 transition-transform duration-200',
              isOpen && 'rotate-180'
            )} />
          </>
        )}
      </button>

      {isOpen && (
        <div className={themeClasses(
          'absolute right-0 mt-2 w-48 rounded-lg shadow-lg z-50',
          bg.card,
          border.light,
          'border'
        )}>
          <div className="py-1">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = mode === option.value;
              
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    setMode(option.value);
                    setIsOpen(false);
                  }}
                  className={themeClasses(
                    'w-full flex items-center space-x-3 px-3 py-2 text-left transition-colors duration-150',
                    isSelected 
                      ? themeClasses(bg.accent, text.inverse)
                      : themeClasses('hover:' + bg.secondary, text.primary)
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <div className="flex-1">
                    <div className="font-medium">{option.label}</div>
                    <div className={themeClasses(
                      'text-xs',
                      isSelected ? 'text-white/80 dark:text-slate-200' : text.muted
                    )}>
                      {option.description}
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-2 h-2 bg-current rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
          
          {/* Current state indicator */}
          <div className={themeClasses(
            'border-t px-3 py-2',
            border.light
          )}>
            <div className={themeClasses('text-xs', text.muted)}>
              Currently: {isDark ? 'Dark' : 'Light'} mode
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
