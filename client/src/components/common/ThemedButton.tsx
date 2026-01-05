import React from 'react';
import { cn } from '../../utils/cn';
import { useComponentColors, getStatusClasses, button, themeClasses } from '../../theme';

interface ThemedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  loading?: boolean;
  icon?: React.ReactNode;
}

/**
 * Themed Button Component
 * 
 * This component demonstrates how to use the centralized theme system.
 * All colors and styles are pulled from the theme configuration.
 */
export const ThemedButton: React.FC<ThemedButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  loading = false,
  icon,
  className,
  disabled,
  ...props
}) => {
  const colors = useComponentColors();

  // Base button classes
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Size variants
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  // Variant classes using centralized theme
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return button.primary;
      case 'secondary':
        return button.secondary;
      case 'success':
        return button.success;
      case 'warning':
        return themeClasses(
          'bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white',
          'focus:ring-amber-500 shadow-sm hover:shadow-md'
        );
      case 'error':
        return themeClasses(
          'bg-crimson-500 hover:bg-crimson-600 active:bg-crimson-700 text-white',
          'focus:ring-crimson-500 shadow-sm hover:shadow-md'
        );
      case 'ghost':
        return button.ghost;
      case 'link':
        return button.link;
      default:
        return button.primary;
    }
  };

  const variantClasses = getVariantClasses();

  return (
    <button
      className={themeClasses(
        baseClasses,
        sizeClasses[size],
        variantClasses,
        loading && 'cursor-wait',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          Loading...
        </>
      ) : (
        <>
          {icon && <span className="mr-2">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

export default ThemedButton;
