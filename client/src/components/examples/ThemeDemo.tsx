import React from 'react';
import { 
  useTheme, 
  useColors,
  getCategoryClasses,
  getQualityClasses,
  getStatusClasses,
  button,
  badge,
  card,
  text,
  bg,
  themeClasses
} from '../../theme';
import { ThemedButton } from '../common/ThemedButton';
import { DarkModeToggle } from '../common/DarkModeToggle';
import { Palette, Sun, Moon, Monitor, Sparkles, Check, AlertTriangle, Star, Brain } from 'lucide-react';

/**
 * Theme System Demonstration Component
 * 
 * This component showcases all the features of the centralized theme system
 * and serves as a reference for developers on how to use the theme utilities.
 */
export const ThemeDemo: React.FC = () => {
  const { mode, toggleMode, isDark } = useTheme();
  const colors = useColors();

  const categories = ['ENERGY_PRODUCTION', 'GRID_OPERATIONS', 'RENEWABLE_ENERGY', 'SUSTAINABILITY'];
  const qualityScores = [95, 80, 65];
  const statuses = ['verified', 'pending', 'premium', 'subscribed'] as const;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/30 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Palette className="w-8 h-8 text-blue-600" />
            <h1 className={themeClasses("text-4xl font-bold", text.primary)}>
              Centralized Theme System
            </h1>
          </div>
          <p className={themeClasses("text-xl max-w-3xl mx-auto", text.secondary)}>
            Explore the complete design system with centralized colors, components, and utilities.
            All colors are managed in one place for easy customization.
          </p>
          
          {/* Theme Toggle */}
          <div className="mt-6 flex items-center justify-center space-x-6">
            <div className="text-center">
              <DarkModeToggle size="lg" showLabels={true} />
              <p className={themeClasses("text-sm mt-2", text.muted)}>
                Elegant Dark Mode Toggle
              </p>
            </div>
            <div className="text-center">
              <button
                onClick={toggleMode}
                className={themeClasses(
                  button.secondary,
                  "flex items-center space-x-2"
                )}
              >
                {mode === 'light' && <Sun className="w-4 h-4" />}
                {mode === 'dark' && <Moon className="w-4 h-4" />}
                {mode === 'auto' && <Monitor className="w-4 h-4" />}
                <span>Mode: {mode}</span>
              </button>
              <p className={themeClasses("text-sm mt-2", text.muted)}>
                Advanced Controls
              </p>
            </div>
          </div>
        </div>

        {/* Color Palette Showcase */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Color Palette
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Brand Colors */}
            <div>
              <h3 className={themeClasses("text-lg font-semibold mb-4", text.primary)}>Brand Colors</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-navy-800 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Navy 800 - Primary</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-600 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Blue 600 - Accent</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-700 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Blue 700 - Intelligence</span>
                </div>
              </div>
            </div>

            {/* Semantic Colors */}
            <div>
              <h3 className={themeClasses("text-lg font-semibold mb-4", text.primary)}>Semantic Colors</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-emerald-500 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Emerald 500 - Success</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-500 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Amber 500 - Warning</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-crimson-500 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Crimson 500 - Error</span>
                </div>
              </div>
            </div>

            {/* Neutral Colors */}
            <div>
              <h3 className={themeClasses("text-lg font-semibold mb-4", text.primary)}>Neutral Colors</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-50 rounded border"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Slate 50 - Light Background</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-200 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Slate 200 - Borders</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-500 rounded"></div>
                  <span className={themeClasses("text-sm", text.secondary)}>Slate 500 - Text</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Button Variants */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Button Components
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ThemedButton variant="primary" icon={<Sparkles className="w-4 h-4" />}>
              Primary
            </ThemedButton>
            <ThemedButton variant="secondary">
              Secondary
            </ThemedButton>
            <ThemedButton variant="success" icon={<Check className="w-4 h-4" />}>
              Success
            </ThemedButton>
            <ThemedButton variant="warning" icon={<AlertTriangle className="w-4 h-4" />}>
              Warning
            </ThemedButton>
            <ThemedButton variant="error">
              Error
            </ThemedButton>
            <ThemedButton variant="ghost">
              Ghost
            </ThemedButton>
            <ThemedButton variant="link">
              Link Button
            </ThemedButton>
            <ThemedButton variant="primary" loading>
              Loading
            </ThemedButton>
          </div>

          <div className="mt-6">
            <h3 className={themeClasses("text-lg font-semibold mb-4", text.primary)}>Button Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <ThemedButton variant="primary" size="sm">Small</ThemedButton>
              <ThemedButton variant="primary" size="md">Medium</ThemedButton>
              <ThemedButton variant="primary" size="lg">Large</ThemedButton>
            </div>
          </div>
        </section>

        {/* Category Badges */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Category System
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((category) => {
              const categoryDisplay = getCategoryClasses(category);
              return (
                <div key={category} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                  <span className={themeClasses(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold",
                    categoryDisplay.bg,
                    categoryDisplay.text
                  )}>
                    {categoryDisplay.label}
                  </span>
                  <code className={themeClasses("text-xs", text.muted)}>
                    {category}
                  </code>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quality Score Indicators */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Quality Score System
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {qualityScores.map((score) => {
              const qualityDisplay = getQualityClasses(score);
              return (
                <div key={score} className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <div className={themeClasses(
                      "w-3 h-3 rounded-full",
                      qualityDisplay.indicator
                    )}></div>
                    <span className={themeClasses("font-semibold", text.primary)}>
                      {score}% Quality
                    </span>
                  </div>
                  <div className={themeClasses(
                    "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
                    qualityDisplay.bg,
                    qualityDisplay.text
                  )}>
                    <Brain className="w-3 h-3 mr-1" />
                    {score >= 90 ? 'Excellent' : score >= 70 ? 'Good' : 'Needs Improvement'}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Status Indicators */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Status System
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statuses.map((status) => {
              const statusDisplay = getStatusClasses(status);
              return (
                <div key={status} className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className={themeClasses(
                    "inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold mb-2",
                    statusDisplay.container
                  )}>
                    {status === 'verified' && <Check className="w-3 h-3 mr-1" />}
                    {status === 'pending' && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {status === 'premium' && <Star className="w-3 h-3 mr-1" />}
                    {status === 'subscribed' && <Check className="w-3 h-3 mr-1" />}
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </div>
                  <code className={themeClasses("text-xs", text.muted)}>
                    {status}
                  </code>
                </div>
              );
            })}
          </div>
        </section>

        {/* Card Variants */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Card Components
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className={themeClasses(card.default, "p-6")}>
              <h3 className={themeClasses("text-lg font-semibold mb-2", text.primary)}>
                Default Card
              </h3>
              <p className={themeClasses("text-sm", text.secondary)}>
                Standard card component with hover effects and shadow.
              </p>
            </div>
            
            <div className={themeClasses(card.featured, "p-6")}>
              <h3 className={themeClasses("text-lg font-semibold mb-2", text.primary)}>
                Featured Card
              </h3>
              <p className={themeClasses("text-sm", text.secondary)}>
                Enhanced card for highlighted content with special styling.
              </p>
            </div>
            
            <div className={themeClasses(card.intelligence, "p-6")}>
              <h3 className={themeClasses("text-lg font-semibold mb-2", text.primary)}>
                Intelligence Card
              </h3>
              <p className={themeClasses("text-sm", text.secondary)}>
                Specialized card for AI and intelligence-related content.
              </p>
            </div>
          </div>
        </section>

        {/* Usage Examples */}
        <section className={themeClasses(card.default, "p-8")}>
          <h2 className={themeClasses("text-2xl font-bold mb-6", text.primary)}>
            Usage Examples
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className={themeClasses("text-lg font-semibold mb-3", text.primary)}>
                Import Theme Utilities
              </h3>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import { 
  themeClasses,
  text,
  bg,
  button,
  card,
  getCategoryClasses,
  getQualityClasses,
  getStatusClasses
} from '../../theme';`}
              </pre>
            </div>
            
            <div>
              <h3 className={themeClasses("text-lg font-semibold mb-3", text.primary)}>
                Use Theme Classes
              </h3>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// Basic usage
<h1 className={themeClasses("text-2xl font-bold", text.primary)}>
  Title
</h1>

// With multiple utilities
<button className={themeClasses(
  button.primary,
  "flex items-center space-x-2"
)}>
  Action
</button>

// Dynamic styling
const qualityDisplay = getQualityClasses(qualityScore);
<div className={themeClasses(
  "px-3 py-1 rounded-full",
  qualityDisplay.bg,
  qualityDisplay.text
)}>
  Quality: {qualityScore}%
</div>`}
              </pre>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <p className={themeClasses("text-sm", text.muted)}>
            🎨 All colors are centralized in <code>src/theme/colors.ts</code> for easy customization
          </p>
        </footer>
        
      </div>
    </div>
  );
};

export default ThemeDemo;
