import React from 'react';
import { 
  Moon, 
  Sun, 
  Monitor,
  Palette,
  Eye,
  Settings,
  CheckCircle,
  AlertTriangle,
  Star,
  Database,
  Brain,
  Sparkles
} from 'lucide-react';
import { 
  useTheme,
  themeClasses, 
  text, 
  bg, 
  card,
  button,
  getCategoryClasses,
  getQualityClasses,
  getStatusClasses
} from '../../theme';
import { DarkModeToggle } from '../common/DarkModeToggle';
import { ThemedButton } from '../common/ThemedButton';

/**
 * Dark Mode Showcase Component
 * 
 * Demonstrates the dark mode implementation with real examples
 * and before/after comparisons.
 */
export const DarkModeShowcase: React.FC = () => {
  const { isDark, mode } = useTheme();

  // Sample data for demonstrations
  const sampleDatasets = [
    {
      title: 'Global Grid Routes 2024',
      category: 'ENERGY_PRODUCTION',
      quality: 95,
      status: 'verified' as const,
      description: 'Comprehensive consumer traffic data covering 500+ facilitys worldwide with real-time updates and AI-powered analytics.',
    },
    {
      title: 'Building Occupancy Trends',
      category: 'GRID_OPERATIONS',
      quality: 87,
      status: 'premium' as const,
      description: 'Premium building occupancy data with seasonal analysis and predictive modeling for revenue optimization.',
    },
    {
      title: 'Energy Usage Patterns',
      category: 'RENEWABLE_ENERGY', 
      quality: 72,
      status: 'pending' as const,
      description: 'Advanced usage behavior analysis with demographic insights and conversion rate optimization.',
    },
  ];

  const features = [
    {
      icon: Eye,
      title: 'Enhanced Readability',
      description: 'Reduced eye strain in low-light environments with optimized contrast ratios.',
    },
    {
      icon: Settings,
      title: 'System Integration',
      description: 'Automatically follows your system preference with manual override options.',
    },
    {
      icon: Palette,
      title: 'Consistent Design',
      description: 'All components maintain visual hierarchy and brand identity in both modes.',
    },
  ];

  return (
    <div className={themeClasses(
      'min-h-screen py-8 px-4',
      bg.page
    )}>
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            {isDark ? (
              <Moon className="w-8 h-8 text-blue-400" />
            ) : (
              <Sun className="w-8 h-8 text-amber-500" />
            )}
            <h1 className={themeClasses(
              'text-4xl lg:text-5xl font-bold',
              text.primary
            )}>
              Dark Mode Implementation
            </h1>
          </div>
          
          <p className={themeClasses(
            'text-xl max-w-3xl mx-auto mb-8',
            text.secondary
          )}>
            Experience our intelligent dark mode with automatic system detection, 
            manual controls, and seamless component adaptation.
          </p>

          {/* Current Theme Status */}
          <div className={themeClasses(
            'inline-flex items-center space-x-3 px-6 py-3 rounded-full',
            bg.card,
            'border',
            'border-slate-200 dark:border-slate-700'
          )}>
            <div className={`w-3 h-3 rounded-full ${isDark ? 'bg-blue-400' : 'bg-amber-500'} animate-pulse`} />
            <span className={themeClasses('font-medium', text.primary)}>
              Currently: {isDark ? 'Dark' : 'Light'} Mode
            </span>
            <span className={themeClasses('text-sm px-2 py-1 rounded', bg.secondary, text.muted)}>
              {mode}
            </span>
          </div>
        </div>

        {/* Theme Controls */}
        <section className={themeClasses(card.default, 'p-8')}>
          <div className="text-center">
            <h2 className={themeClasses('text-2xl font-bold mb-6', text.primary)}>
              Elegant Dark Mode Toggle
            </h2>
            
            <div className="flex justify-center items-center space-x-8 mb-8">
              <div className="text-center">
                <DarkModeToggle size="sm" />
                <p className={themeClasses('text-xs mt-2', text.muted)}>Small</p>
              </div>
              <div className="text-center">
                <DarkModeToggle size="md" />
                <p className={themeClasses('text-xs mt-2', text.muted)}>Medium</p>
              </div>
              <div className="text-center">
                <DarkModeToggle size="lg" />
                <p className={themeClasses('text-xs mt-2', text.muted)}>Large</p>
              </div>
            </div>
            
            <div className="flex justify-center mb-8">
              <DarkModeToggle size="md" showLabels={true} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={themeClasses(
                'p-4 rounded-lg text-center',
                bg.secondary
              )}>
                <Sun className="w-8 h-8 mx-auto mb-2 text-amber-500" />
                <h3 className={themeClasses('font-semibold mb-2', text.primary)}>Light Mode</h3>
                <p className={themeClasses('text-sm', text.secondary)}>
                  Clean, bright interface optimized for daylight usage and high-contrast environments.
                </p>
              </div>
              
              <div className={themeClasses(
                'p-4 rounded-lg text-center',
                bg.secondary
              )}>
                <Moon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <h3 className={themeClasses('font-semibold mb-2', text.primary)}>Dark Mode</h3>
                <p className={themeClasses('text-sm', text.secondary)}>
                  Elegant dark interface that reduces eye strain and conserves battery on OLED displays.
                </p>
              </div>
              
              <div className={themeClasses(
                'p-4 rounded-lg text-center',
                bg.secondary
              )}>
                <Monitor className="w-8 h-8 mx-auto mb-2 text-slate-500" />
                <h3 className={themeClasses('font-semibold mb-2', text.primary)}>Auto Mode</h3>
                <p className={themeClasses('text-sm', text.secondary)}>
                  Automatically switches based on your system preference and time of day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Component Examples */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8', text.primary)}>
            Component Adaptation
          </h2>
          
          {/* Buttons */}
          <div className="mb-8">
            <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
              Interactive Elements
            </h3>
            <div className="flex flex-wrap gap-4">
              <ThemedButton variant="primary" icon={<Sparkles className="w-4 h-4" />}>
                Primary Action
              </ThemedButton>
              <ThemedButton variant="secondary">
                Secondary
              </ThemedButton>
              <ThemedButton variant="success" icon={<CheckCircle className="w-4 h-4" />}>
                Success
              </ThemedButton>
              <ThemedButton variant="warning" icon={<AlertTriangle className="w-4 h-4" />}>
                Warning
              </ThemedButton>
              <ThemedButton variant="error">
                Error
              </ThemedButton>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="mb-8">
            <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
              Status Indicators
            </h3>
            <div className="flex flex-wrap gap-4">
              {(['verified', 'pending', 'premium', 'subscribed'] as const).map((status) => {
                const statusStyles = getStatusClasses(status);
                return (
                  <div 
                    key={status}
                    className={themeClasses(
                      statusStyles.container,
                      'px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-2'
                    )}
                  >
                    {status === 'verified' && <CheckCircle className="w-4 h-4" />}
                    {status === 'pending' && <AlertTriangle className="w-4 h-4" />}
                    {status === 'premium' && <Star className="w-4 h-4" />}
                    {status === 'subscribed' && <CheckCircle className="w-4 h-4" />}
                    <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className={themeClasses('text-lg font-semibold mb-4', text.primary)}>
              Category Labels
            </h3>
            <div className="flex flex-wrap gap-3">
              {['ENERGY_PRODUCTION', 'GRID_OPERATIONS', 'RENEWABLE_ENERGY', 'SUSTAINABILITY'].map((category) => {
                const categoryStyles = getCategoryClasses(category);
                return (
                  <span 
                    key={category}
                    className={themeClasses(
                      categoryStyles.bg,
                      categoryStyles.text,
                      'px-3 py-1.5 rounded-lg text-xs font-semibold'
                    )}
                  >
                    {categoryStyles.label}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sample Dataset Cards */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8', text.primary)}>
            Dataset Card Examples
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {sampleDatasets.map((dataset, index) => {
              const categoryStyles = getCategoryClasses(dataset.category);
              const qualityStyles = getQualityClasses(dataset.quality);
              const statusStyles = getStatusClasses(dataset.status);
              
              return (
                <div 
                  key={index}
                  className={themeClasses(
                    card.default,
                    'p-6 space-y-4'
                  )}
                >
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div className={themeClasses(
                      statusStyles.container,
                      'px-2 py-1 rounded-full text-xs font-semibold'
                    )}>
                      {dataset.status}
                    </div>
                    <div className={themeClasses(
                      qualityStyles.bg,
                      qualityStyles.text,
                      'px-2 py-1 rounded text-xs font-medium'
                    )}>
                      {dataset.quality}% Quality
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div>
                    <div className={themeClasses(
                      categoryStyles.bg,
                      categoryStyles.text,
                      'inline-block px-2 py-1 rounded text-xs font-medium mb-3'
                    )}>
                      {categoryStyles.label}
                    </div>
                    
                    <h3 className={themeClasses(
                      'text-lg font-semibold mb-2',
                      text.primary
                    )}>
                      {dataset.title}
                    </h3>
                    
                    <p className={themeClasses(
                      'text-sm leading-relaxed',
                      text.secondary
                    )}>
                      {dataset.description}
                    </p>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex space-x-2 pt-4">
                    <ThemedButton variant="primary" size="sm">
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </ThemedButton>
                    <ThemedButton variant="secondary" size="sm">
                      <Database className="w-3 h-3 mr-1" />
                      Sample
                    </ThemedButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-8 text-center', text.primary)}>
            Dark Mode Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className={themeClasses(
                  'w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center',
                  bg.accent
                )}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={themeClasses('text-lg font-semibold mb-3', text.primary)}>
                  {feature.title}
                </h3>
                <p className={themeClasses('text-sm leading-relaxed', text.secondary)}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Implementation */}
        <section className={themeClasses(card.default, 'p-8')}>
          <h2 className={themeClasses('text-2xl font-bold mb-6', text.primary)}>
            Technical Implementation
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className={themeClasses('text-lg font-semibold mb-3', text.primary)}>
                CSS Classes with Dark Mode Support
              </h3>
              <pre className={themeClasses(
                'p-4 rounded-lg overflow-x-auto text-sm',
                'bg-slate-900 dark:bg-slate-800 text-slate-100'
              )}>
{`// Automatic dark mode classes
bg.primary    → 'bg-navy-800 dark:bg-slate-900'
text.primary  → 'text-navy-800 dark:text-slate-100'
border.light  → 'border-slate-200 dark:border-slate-700'
card.default  → 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'`}
              </pre>
            </div>
            
            <div>
              <h3 className={themeClasses('text-lg font-semibold mb-3', text.primary)}>
                Usage Example
              </h3>
              <pre className={themeClasses(
                'p-4 rounded-lg overflow-x-auto text-sm',
                'bg-slate-900 dark:bg-slate-800 text-slate-100'
              )}>
{`import { themeClasses, text, bg, useTheme } from '../theme';

function MyComponent() {
  const { isDark, toggleMode } = useTheme();
  
  return (
    <div className={themeClasses(
      'p-6 rounded-lg',
      bg.card,
      text.primary
    )}>
      <h1 className={text.primary}>Hello {isDark ? 'Night' : 'Day'}!</h1>
      <button onClick={toggleMode}>Toggle Theme</button>
    </div>
  );
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <p className={themeClasses('text-sm', text.muted)}>
            🌙 Dark mode is now fully integrated with the centralized theme system
          </p>
        </footer>
        
      </div>
    </div>
  );
};

export default DarkModeShowcase;
