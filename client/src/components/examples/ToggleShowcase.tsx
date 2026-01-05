import React from 'react';
import { DarkModeToggle } from '../common/DarkModeToggle';
import { useTheme, themeClasses, text, bg, card } from '../../theme';
import { Moon, Sun, Palette } from 'lucide-react';

/**
 * Elegant Toggle Showcase
 * 
 * Demonstrates the beautiful dark mode toggle in different configurations
 */
export const ToggleShowcase: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={themeClasses(
      'min-h-screen py-12 px-4',
      bg.page
    )}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Palette className="w-8 h-8 text-blue-500" />
            <h1 className={themeClasses(
              'text-4xl lg:text-5xl font-bold',
              text.primary
            )}>
              Elegant Dark Mode Toggle
            </h1>
          </div>
          
          <p className={themeClasses(
            'text-xl max-w-2xl mx-auto',
            text.secondary
          )}>
            Beautiful, simple, and intuitive on/off switch for dark mode.
            No complexity, just elegance.
          </p>
        </div>

        {/* Main Toggle Demo */}
        <section className={themeClasses(card.default, 'p-12')}>
          <div className="text-center">
            <h2 className={themeClasses('text-2xl font-bold mb-8', text.primary)}>
              Primary Toggle
            </h2>
            
            <div className="flex justify-center mb-8">
              <DarkModeToggle size="lg" showLabels={true} />
            </div>
            
            <div className={themeClasses(
              'inline-flex items-center space-x-3 px-6 py-3 rounded-full',
              bg.secondary
            )}>
              {isDark ? (
                <>
                  <Moon className="w-5 h-5 text-blue-400" />
                  <span className={themeClasses('font-medium', text.primary)}>
                    Dark Mode Active
                  </span>
                </>
              ) : (
                <>
                  <Sun className="w-5 h-5 text-amber-500" />
                  <span className={themeClasses('font-medium', text.primary)}>
                    Light Mode Active
                  </span>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Size Variations */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8 text-center', text.primary)}>
            Size Variations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
                Small
              </h3>
              <div className="flex justify-center mb-4">
                <DarkModeToggle size="sm" />
              </div>
              <p className={themeClasses('text-sm', text.secondary)}>
                Perfect for compact interfaces and mobile navigation
              </p>
            </div>
            
            <div className="text-center">
              <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
                Medium
              </h3>
              <div className="flex justify-center mb-4">
                <DarkModeToggle size="md" />
              </div>
              <p className={themeClasses('text-sm', text.secondary)}>
                Standard size for headers and main interfaces
              </p>
            </div>
            
            <div className="text-center">
              <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
                Large
              </h3>
              <div className="flex justify-center mb-4">
                <DarkModeToggle size="lg" />
              </div>
              <p className={themeClasses('text-sm', text.secondary)}>
                Prominent toggle for settings pages and demos
              </p>
            </div>
          </div>
        </section>

        {/* Label Options */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8 text-center', text.primary)}>
            Label Options
          </h2>
          
          <div className="space-y-8">
            <div className="text-center">
              <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
                With Labels
              </h3>
              <DarkModeToggle size="md" showLabels={true} />
              <p className={themeClasses('text-sm mt-3', text.secondary)}>
                Clear indication of what each side represents
              </p>
            </div>
            
            <div className="text-center">
              <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
                Without Labels
              </h3>
              <DarkModeToggle size="md" showLabels={false} />
              <p className={themeClasses('text-sm mt-3', text.secondary)}>
                Clean and minimal, relies on intuitive design
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8 text-center', text.primary)}>
            Toggle Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className={themeClasses(
                'w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center',
                'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
              )}>
                ✨
              </div>
              <h3 className={themeClasses('font-semibold mb-2', text.primary)}>
                Smooth Animation
              </h3>
              <p className={themeClasses('text-sm', text.secondary)}>
                Buttery smooth transitions with spring physics
              </p>
            </div>
            
            <div className="text-center">
              <div className={themeClasses(
                'w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center',
                'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
              )}>
                🎯
              </div>
              <h3 className={themeClasses('font-semibold mb-2', text.primary)}>
                Intuitive Design
              </h3>
              <p className={themeClasses('text-sm', text.secondary)}>
                Clear visual feedback with sun/moon icons
              </p>
            </div>
            
            <div className="text-center">
              <div className={themeClasses(
                'w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center',
                'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              )}>
                ♿
              </div>
              <h3 className={themeClasses('font-semibold mb-2', text.primary)}>
                Accessible
              </h3>
              <p className={themeClasses('text-sm', text.secondary)}>
                ARIA labels, keyboard navigation, focus states
              </p>
            </div>
            
            <div className="text-center">
              <div className={themeClasses(
                'w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center',
                'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
              )}>
                📱
              </div>
              <h3 className={themeClasses('font-semibold mb-2', text.primary)}>
                Touch Friendly
              </h3>
              <p className={themeClasses('text-sm', text.secondary)}>
                Perfect size for mobile and desktop interaction
              </p>
            </div>
          </div>
        </section>

        {/* Usage Example */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-6', text.primary)}>
            Usage Example
          </h2>
          
          <pre className={themeClasses(
            'p-6 rounded-lg overflow-x-auto text-sm',
            'bg-slate-900 dark:bg-slate-800 text-slate-100'
          )}>
{`import { DarkModeToggle } from '../components/common/DarkModeToggle';

// Simple usage
<DarkModeToggle />

// With size and labels
<DarkModeToggle size="lg" showLabels={true} />

// Different sizes
<DarkModeToggle size="sm" />   // Small
<DarkModeToggle size="md" />   // Medium (default)
<DarkModeToggle size="lg" />   // Large`}
          </pre>
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <p className={themeClasses('text-sm', text.muted)}>
            💡 Simple, elegant, and effective - the perfect dark mode toggle
          </p>
        </footer>
        
      </div>
    </div>
  );
};

export default ToggleShowcase;
