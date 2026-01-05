/**
 * Badge Configuration
 * 
 * Shared badge configurations used across DatasetCard and DataProductDetailsPage
 */

import { User, Microscope, TrendingUp } from 'lucide-react';

// Consumer persona badge configurations
export const personaBadges = {
  DATA_CITIZEN: { 
    icon: User, 
    label: 'Data Citizen', 
    gradient: 'from-sky-500 to-blue-600',
    bg: 'bg-sky-50 dark:bg-sky-900/30',
    text: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-700'
  },
  DATA_SPECIALIST: { 
    icon: Microscope, 
    label: 'Data Specialist', 
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50 dark:bg-violet-900/30',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-700'
  }
} as const;

export type PersonaType = keyof typeof personaBadges;

// Trending badge configuration
export const trendingBadge = {
  icon: TrendingUp,
  label: 'Trending',
  gradient: 'from-orange-500 to-amber-500'
};

