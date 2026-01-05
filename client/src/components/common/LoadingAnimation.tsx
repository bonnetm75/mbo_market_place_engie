import React from 'react';
import { Database, Zap, Activity } from 'lucide-react';

interface LoadingAnimationProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'databricks' | 'refresh';
}

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({
  title = 'Loading Dataset Preview...',
  subtitle = 'Fetching data from backend API',
  variant = 'default'
}) => {
  const getVariantConfig = () => {
    switch (variant) {
      case 'databricks':
        return {
          icon: Database,
          primaryColor: 'emerald',
          secondaryColor: 'blue',
          title: title || 'Connecting to Databricks...',
          subtitle: subtitle || 'Fetching live data from SQL Warehouse'
        };
      case 'refresh':
        return {
          icon: Activity,
          primaryColor: 'blue',
          secondaryColor: 'purple',
          title: title || 'Refreshing Data...',
          subtitle: subtitle || 'Getting latest updates from data source'
        };
      default:
        return {
          icon: Zap,
          primaryColor: 'blue',
          secondaryColor: 'indigo',
          title,
          subtitle
        };
    }
  };

  const config = getVariantConfig();
  const Icon = config.icon;

  return (
    <div className="border-2 border-slate-200 rounded-2xl overflow-hidden shadow-sm bg-gradient-to-br from-white to-slate-50">
      <div className="px-6 py-16 text-center">
        <div className="flex flex-col items-center justify-center space-y-6">
          
          {/* Animated Icon Container */}
          <div className="relative">
            {/* Outer rotating ring */}
            <div className={`w-20 h-20 border-4 border-${config.primaryColor}-200 border-t-${config.primaryColor}-600 rounded-full animate-spin`}></div>
            
            {/* Inner pulsing ring */}
            <div className={`absolute inset-2 w-16 h-16 border-2 border-${config.secondaryColor}-300 border-b-${config.secondaryColor}-500 rounded-full animate-spin`} 
                 style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            
            {/* Center icon with pulse */}
            <div className={`absolute inset-0 flex items-center justify-center`}>
              <div className={`w-12 h-12 bg-gradient-to-br from-${config.primaryColor}-500 to-${config.secondaryColor}-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            
            {/* Floating particles */}
            <div className="absolute -inset-4">
              <div className={`w-2 h-2 bg-${config.primaryColor}-400 rounded-full absolute top-0 left-1/2 animate-ping`} 
                   style={{ animationDelay: '0s' }}></div>
              <div className={`w-2 h-2 bg-${config.secondaryColor}-400 rounded-full absolute top-1/2 right-0 animate-ping`} 
                   style={{ animationDelay: '0.5s' }}></div>
              <div className={`w-2 h-2 bg-${config.primaryColor}-400 rounded-full absolute bottom-0 left-1/2 animate-ping`} 
                   style={{ animationDelay: '1s' }}></div>
              <div className={`w-2 h-2 bg-${config.secondaryColor}-400 rounded-full absolute top-1/2 left-0 animate-ping`} 
                   style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>

          {/* Loading Text */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-navy-800 animate-pulse">
              {config.title}
            </h3>
            <p className="text-slate-600 animate-pulse" style={{ animationDelay: '0.2s' }}>
              {config.subtitle}
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 bg-${config.primaryColor}-500 rounded-full animate-bounce`}></div>
            <div className={`w-3 h-3 bg-${config.primaryColor}-500 rounded-full animate-bounce`} 
                 style={{ animationDelay: '0.1s' }}></div>
            <div className={`w-3 h-3 bg-${config.primaryColor}-500 rounded-full animate-bounce`} 
                 style={{ animationDelay: '0.2s' }}></div>
          </div>

          {/* Shimmer Effect */}
          <div className="w-full max-w-md">
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-${config.primaryColor}-400 via-${config.secondaryColor}-500 to-${config.primaryColor}-400 animate-pulse`}
                   style={{
                     background: `linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.4), transparent)`,
                     animation: 'shimmer 2s infinite'
                   }}></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
