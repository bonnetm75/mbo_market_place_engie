// ENGIE Data Intelligence Marketplace - DataProduct Types

/**
 * DataProduct categories - stored as UPPERCASE_SNAKE_CASE in database
 * Use getCategoryDisplayName() from categories.ts for UI display
 */
export enum DataProductCategory {
  // ENGIE Business Domains
  CUSTOMER_CONSUMPTION = 'CUSTOMER_CONSUMPTION',
  ENERGY_BALANCING = 'ENERGY_BALANCING',
  ENERGY_TRADING = 'ENERGY_TRADING',
  CLIMATE_DECARBONIZATION = 'CLIMATE_DECARBONIZATION',
  ELECTRICITY_GENERATION = 'ELECTRICITY_GENERATION',
  GAS_POWER_NETWORKS = 'GAS_POWER_NETWORKS',
  DECENTRALIZED_ENERGY = 'DECENTRALIZED_ENERGY',
  MOBILITY_EV = 'MOBILITY_EV',
  // ENGIE Corporate Functions
  BUSINESS_CONSTRUCTION = 'BUSINESS_CONSTRUCTION',
  FINANCE = 'FINANCE',
  PROCUREMENT = 'PROCUREMENT',
  LEGAL = 'LEGAL',
  HUMAN_RESOURCES = 'HUMAN_RESOURCES',
  HEALTH_SAFETY = 'HEALTH_SAFETY',
  INFORMATION_TECHNOLOGY = 'INFORMATION_TECHNOLOGY',
  STRATEGY_INNOVATION = 'STRATEGY_INNOVATION'
}

// Alias for backward compatibility
export const DatasetCategory = DataProductCategory;
export type DatasetCategory = DataProductCategory;

export enum DataFrequency {
  REAL_TIME = 'REAL_TIME',
  HOURLY = 'HOURLY',
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  YEARLY = 'YEARLY',
  HISTORICAL = 'HISTORICAL'
}

export interface CuratedProductItem {
  title: string;
  description: string;
  url: string;
  image: string;
}

export interface CuratedProducts {
  genies?: CuratedProductItem[];
  dashboards?: CuratedProductItem[];
  apps?: CuratedProductItem[];
  dataset?: string;
  agents?: CuratedProductItem[];
}

export interface Provider {
  id: string;
  name: string;
  businessOwner?: string;
  technicalOwner?: string;
}

/**
 * DataProduct model matching the Lakebase database schema
 */
export interface DataProduct {
  // Core identifiers
  id: string;
  dpIdentifier?: string; // Data product identifier
  
  // Basic information
  title: string;
  category: DataProductCategory | string;
  description: string;
  valueProposition?: string; // Value proposition of this data product
  
  // Provider information
  provider: Provider;
  
  // Data characteristics
  frequency: DataFrequency | string;
  lastUpdated: string;
  
  // Metrics
  downloadCount: number;
  qualityScore: number;
  rating: number;
  ratingsCount: number;
  
  // Sample data
  sampleAvailable: boolean;
  sampleUrl?: string;
  
  // Visual
  previewImage?: string;
  
  // Metadata
  tags: string[];
  trending: boolean;
  
  // Consumer persona - who this data product is designed for
  consumerPersona?: ('DATA_CITIZEN' | 'DATA_SPECIALIST')[];
  
  // Associated curated products
  curatedProducts?: CuratedProducts;
}

// Alias for backward compatibility during migration
export type Dataset = DataProduct;

