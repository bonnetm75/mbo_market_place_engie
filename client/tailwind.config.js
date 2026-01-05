// ENGIE Data Intelligence Marketplace - Tailwind Configuration
// Based on ENGIE Fluid Design System

// ENGIE Fluid Design Colors
const engieColors = {
  blue: {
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
  green: {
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
};

const neutralColors = {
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
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  safelist: [
    // ENGIE color classes
    'text-engie-800', 'text-engie-700', 'text-engie-600', 'text-engie-500',
    'bg-engie-800', 'bg-engie-700', 'bg-engie-600', 'bg-engie-500',
    'border-engie-800', 'border-engie-700', 'border-engie-600', 'border-engie-500',
    'bg-engie-100',
    // Legacy navy classes for compatibility
    'text-navy-800', 'text-navy-700', 'text-navy-600', 'text-navy-500',
    'bg-navy-800', 'bg-navy-700', 'bg-navy-600', 'bg-navy-500',
    'border-navy-800', 'border-navy-700', 'border-navy-600', 'border-navy-500',
    'bg-navy-100',
    // Blue/Green classes
    'text-blue-700', 'text-blue-600', 'bg-blue-100',
    'text-green-700', 'text-green-600', 'bg-green-100',
    'text-emerald-700', 'text-emerald-600', 'bg-emerald-100',
    'text-amber-700', 'text-amber-600', 'bg-amber-100',
    'text-crimson-700', 'text-crimson-600', 'bg-crimson-100',
    'text-slate-500', 'bg-slate-100', 'bg-slate-50', 'bg-slate-200', 'bg-slate-300',
    'text-purple-700', 'bg-purple-100', 'bg-purple-500', 'bg-purple-600', 'text-purple-600',
    // Extended palette for sidebar categories
    'text-teal-700', 'bg-teal-100', 'bg-teal-500', 'bg-teal-600',
    'text-yellow-700', 'bg-yellow-100', 'bg-yellow-500', 'bg-yellow-600',
    'text-lime-700', 'bg-lime-100', 'bg-lime-500', 'bg-lime-600',
    'text-indigo-700', 'bg-indigo-100', 'bg-indigo-500', 'bg-indigo-600',
    'text-rose-700', 'bg-rose-100', 'bg-rose-500', 'bg-rose-600',
    'text-sky-700', 'bg-sky-100', 'bg-sky-500', 'bg-sky-600',
    'text-cyan-700', 'bg-cyan-100', 'bg-cyan-500', 'bg-cyan-600',
    'text-fuchsia-700', 'bg-fuchsia-100', 'bg-fuchsia-500', 'bg-fuchsia-600',
    'text-violet-700', 'bg-violet-100', 'bg-violet-500', 'bg-violet-600',
    // Hover gradient classes for category icons
    'group-hover:from-emerald-500', 'group-hover:to-emerald-600',
    'group-hover:from-teal-500', 'group-hover:to-teal-600',
    'group-hover:from-amber-500', 'group-hover:to-amber-600',
    'group-hover:from-yellow-500', 'group-hover:to-yellow-600',
    'group-hover:from-lime-500', 'group-hover:to-lime-600',
    'group-hover:from-purple-500', 'group-hover:to-purple-600',
    'group-hover:from-indigo-500', 'group-hover:to-indigo-600',
    'group-hover:from-rose-500', 'group-hover:to-rose-600',
    'group-hover:from-sky-500', 'group-hover:to-sky-600',
    'group-hover:from-slate-500', 'group-hover:to-slate-600',
    'group-hover:from-cyan-500', 'group-hover:to-cyan-600',
    'group-hover:from-fuchsia-500', 'group-hover:to-fuchsia-600',
    'group-hover:from-violet-500', 'group-hover:to-violet-600',
    'group-hover:bg-gradient-to-br', 'group-hover:text-white',
    'group-hover:scale-110', 'group-hover:rotate-3', 'group-hover:shadow-lg',
  ],
  theme: {
    extend: {
      colors: {
        // ENGIE Primary Blue
        engie: engieColors.blue,
        blue: engieColors.blue,
        
        // ENGIE Green
        green: engieColors.green,
        emerald: engieColors.green, // Alias for compatibility
        
        // ENGIE Orange/Amber
        orange: engieColors.orange,
        amber: engieColors.orange, // Alias for compatibility
        
        // ENGIE Red
        red: engieColors.red,
        crimson: engieColors.red, // Alias for compatibility
        
        // ENGIE Ultramarine (Purple-like)
        ultramarine: engieColors.ultramarine,
        purple: engieColors.ultramarine, // Alias for compatibility
        
        // Neutrals
        grey: neutralColors.grey,
        slate: neutralColors.grey, // Alias for compatibility
        
        // Legacy navy mapping to ENGIE blue
        navy: {
          50: engieColors.blue[50],
          100: engieColors.blue[100],
          200: engieColors.blue[200],
          300: engieColors.blue[300],
          400: engieColors.blue[400],
          500: engieColors.blue[700],
          600: engieColors.blue[700],
          700: engieColors.blue[800],
          800: engieColors.blue[900],
          900: engieColors.blue[950],
          950: '#010a10',
        },
        
        // Semantic color mappings
        primary: engieColors.blue,
        secondary: engieColors.green,
        success: engieColors.green,
        warning: engieColors.orange,
        error: engieColors.red,
        info: engieColors.blue,
        neutral: neutralColors.grey,
        
        // ENGIE Brand Accent Colors (for hero gradients & accents)
        'engie-cyan': {
          DEFAULT: '#00AAFF',
          50: '#E6F7FF',
          100: '#B3E5FF',
          200: '#80D4FF',
          300: '#4DC3FF',
          400: '#1AB2FF',
          500: '#00AAFF',
          600: '#0088CC',
          700: '#006699',
          800: '#004466',
          900: '#002233',
        },
        'engie-teal': {
          DEFAULT: '#23D2B5',
          50: '#E8FAF6',
          100: '#C5F2E8',
          200: '#A2EAD9',
          300: '#7FE2CB',
          400: '#5CDABC',
          500: '#23D2B5',
          600: '#1CA891',
          700: '#157E6D',
          800: '#0E5448',
          900: '#072A24',
        },
      },
      fontFamily: {
        sans: [
          'Inter Variable',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'JetBrains Mono Variable',
          'ui-monospace',
          'SFMono-Regular',
          'Monaco',
          'Consolas',
          'Liberation Mono',
          'Courier New',
          'monospace',
        ],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem', fontWeight: '500' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
        'base': ['1rem', { lineHeight: '1.5rem', fontWeight: '400' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '700' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '700' }],
      },
      boxShadow: {
        card: '0 4px 6px -1px rgba(0, 45, 78, 0.1), 0 2px 4px -1px rgba(0, 45, 78, 0.06)',
        dropdown: '0 10px 15px -3px rgba(0, 45, 78, 0.1), 0 4px 6px -2px rgba(0, 45, 78, 0.05)',
        // ENGIE Brand shadows using #00AAFF
        engie: '0 10px 25px -5px rgba(0, 170, 255, 0.2), 0 4px 6px -2px rgba(35, 210, 181, 0.1)',
        'engie-lg': '0 20px 25px -5px rgba(0, 170, 255, 0.25), 0 10px 10px -5px rgba(35, 210, 181, 0.15)',
        'engie-glow': '0 0 40px rgba(0, 170, 255, 0.3), 0 0 80px rgba(35, 210, 181, 0.2)',
        'intelligence': '0 4px 14px -2px rgba(0, 90, 160, 0.1), 0 2px 8px -2px rgba(0, 90, 160, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounceSubtle 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        // ENGIE Official Brand Gradient (Hero sections, CTAs)
        'gradient-engie': 'linear-gradient(135deg, #00AAFF 0%, #23D2B5 100%)',
        'gradient-engie-hero': 'linear-gradient(135deg, #00AAFF 0%, #23D2B5 100%)',
        'gradient-engie-reverse': 'linear-gradient(135deg, #23D2B5 0%, #00AAFF 100%)',
        'gradient-engie-vertical': 'linear-gradient(180deg, #00AAFF 0%, #23D2B5 100%)',
        // Dark mode optimized ENGIE gradients - Deep Navy/Teal Elegant
        'gradient-engie-dark': 'linear-gradient(135deg, #0a1929 0%, #0d3d56 50%, #134e4a 100%)',
        'gradient-engie-hero-dark': 'linear-gradient(135deg, #0a1929 0%, #0d3d56 50%, #134e4a 100%)',
        'gradient-engie-reverse-dark': 'linear-gradient(135deg, #134e4a 0%, #0d3d56 50%, #0a1929 100%)',
        'gradient-engie-vertical-dark': 'linear-gradient(180deg, #0a1929 0%, #0d3d56 50%, #134e4a 100%)',
        // Secondary gradients
        'gradient-intelligence': 'linear-gradient(135deg, #005aa0 0%, #0b2d4e 100%)',
        'gradient-intelligence-dark': 'linear-gradient(135deg, #0070c0 0%, #1a4060 100%)',
        'gradient-light': 'linear-gradient(135deg, #f6f8f9 0%, #ffffff 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        'gradient-green': 'linear-gradient(135deg, #008836 0%, #006725 100%)',
        'gradient-green-dark': 'linear-gradient(135deg, #00a342 0%, #008030 100%)',
        'gradient-orange': 'linear-gradient(135deg, #bc5921 0%, #8e441a 100%)',
        'gradient-orange-dark': 'linear-gradient(135deg, #d4652a 0%, #a35020 100%)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
};
