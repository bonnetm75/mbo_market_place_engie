import { DataProduct, DataProductCategory, DataFrequency } from '../types/dataproduct';

/**
 * Mock data for ENGIE Data Intelligence Marketplace
 * Matches the Lakebase database schema
 */
export const mockDataProducts: DataProduct[] = [
  {
    id: '1',
    dpIdentifier: 'ENGIE-DP-001',
    title: 'European Power Grid Load Analytics 2023-2024',
    category: DataProductCategory.GAS_POWER_NETWORKS,
    description: 'Comprehensive dataset containing hourly power grid load data across European markets, including peak demand patterns, load balancing metrics, and regional consumption trends powered by ENGIE Grid Intelligence.',
    valueProposition: 'Enable real-time grid monitoring and demand forecasting to optimize energy distribution and reduce operational costs.',
    provider: {
      id: '1',
      name: 'ENGIE Grid Solutions',
      businessOwner: 'Jean Dupont',
      technicalOwner: 'Marie Martin'
    },
    frequency: DataFrequency.HOURLY,
    lastUpdated: '2024-03-15',
    downloadCount: 3420,
    qualityScore: 96,
    rating: 4.8,
    ratingsCount: 156,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.power_grid_load_europe',
    previewImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800',
    tags: ['power grid', 'load balancing', 'demand forecasting', 'Europe', 'utilities'],
    trending: true,
    consumerPersona: ['DATA_SPECIALIST'],
    curatedProducts: {
      dataset: 'engie_catalog.power_grid_load_europe',
      dashboards: [
        {
          title: 'Grid Load Monitor',
          description: 'Real-time visualization of power grid load across regions',
          url: '/dashboards/grid-load',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400'
        }
      ],
      genies: [
        {
          title: 'Load Forecasting Genie',
          description: 'AI-powered demand prediction assistant',
          url: '/genies/load-forecast',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400'
        }
      ]
    }
  },
  {
    id: '2',
    dpIdentifier: 'ENGIE-DP-002',
    title: 'Renewable Energy Production - Wind & Solar',
    category: DataProductCategory.ELECTRICITY_GENERATION,
    description: 'Detailed production data from wind farms and solar installations across ENGIE assets, including capacity factors, weather correlations, and generation efficiency metrics with ENGIE Renewable Intelligence.',
    valueProposition: 'Maximize renewable energy output through data-driven optimization and predictive maintenance insights.',
    provider: {
      id: '2',
      name: 'ENGIE Renewables',
      businessOwner: 'Pierre Laurent',
      technicalOwner: 'Sophie Bernard'
    },
    frequency: DataFrequency.HOURLY,
    lastUpdated: '2024-03-14',
    downloadCount: 4150,
    qualityScore: 98,
    rating: 4.9,
    ratingsCount: 203,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.renewable_production',
    previewImage: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800',
    tags: ['renewable', 'wind power', 'solar', 'green energy', 'sustainability'],
    trending: true,
    consumerPersona: ['DATA_CITIZEN', 'DATA_SPECIALIST'],
    curatedProducts: {
      dataset: 'engie_catalog.renewable_production',
      dashboards: [
        {
          title: 'Renewable Production Dashboard',
          description: 'Track wind and solar generation in real-time',
          url: '/dashboards/renewables',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400'
        }
      ]
    }
  },
  {
    id: '3',
    dpIdentifier: 'ENGIE-DP-003',
    title: 'Industrial Energy Consumption Benchmarks',
    category: DataProductCategory.CUSTOMER_CONSUMPTION,
    description: 'Comprehensive energy consumption benchmarks for industrial facilities, including manufacturing plants, data centers, and logistics hubs with ENGIE Industrial Efficiency insights.',
    valueProposition: 'Benchmark your energy consumption against industry standards to identify optimization opportunities.',
    provider: {
      id: '3',
      name: 'ENGIE Industrial Solutions',
      businessOwner: 'François Moreau',
      technicalOwner: 'Claire Petit'
    },
    frequency: DataFrequency.DAILY,
    lastUpdated: '2024-03-13',
    downloadCount: 1890,
    qualityScore: 94,
    rating: 4.7,
    ratingsCount: 89,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.industrial_benchmarks',
    previewImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
    tags: ['industrial', 'consumption', 'efficiency', 'benchmarking', 'manufacturing'],
    trending: false,
    consumerPersona: ['DATA_CITIZEN']
  },
  {
    id: '4',
    dpIdentifier: 'ENGIE-DP-004',
    title: 'Carbon Emissions & Footprint Analytics',
    category: DataProductCategory.CLIMATE_DECARBONIZATION,
    description: 'Detailed carbon emissions data by sector, facility, and energy source with scope 1, 2, and 3 breakdowns powered by ENGIE Sustainability Intelligence.',
    valueProposition: 'Track and reduce your carbon footprint with comprehensive emissions analytics and actionable insights.',
    provider: {
      id: '4',
      name: 'ENGIE Sustainability',
      businessOwner: 'Isabelle Durand',
      technicalOwner: 'Nicolas Roux'
    },
    frequency: DataFrequency.MONTHLY,
    lastUpdated: '2024-03-01',
    downloadCount: 2890,
    qualityScore: 95,
    rating: 4.8,
    ratingsCount: 167,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.carbon_emissions',
    previewImage: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800',
    tags: ['carbon', 'emissions', 'sustainability', 'ESG', 'climate'],
    trending: true,
    consumerPersona: ['DATA_CITIZEN', 'DATA_SPECIALIST'],
    curatedProducts: {
      dataset: 'engie_catalog.carbon_emissions',
      apps: [
        {
          title: 'Carbon Calculator',
          description: 'Calculate and track your carbon footprint',
          url: '/apps/carbon-calc',
          image: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=400'
        }
      ]
    }
  },
  {
    id: '5',
    dpIdentifier: 'ENGIE-DP-005',
    title: 'European Energy Market Prices - Spot & Futures',
    category: DataProductCategory.ENERGY_TRADING,
    description: 'Real-time and historical energy market pricing data including spot prices, futures contracts, and price volatility analysis with ENGIE Trading Intelligence.',
    valueProposition: 'Make informed trading decisions with real-time market data and advanced price analytics.',
    provider: {
      id: '5',
      name: 'ENGIE Trading',
      businessOwner: 'Antoine Lefevre',
      technicalOwner: 'Julie Mercier'
    },
    frequency: DataFrequency.REAL_TIME,
    lastUpdated: '2024-03-15',
    downloadCount: 5670,
    qualityScore: 99,
    rating: 4.9,
    ratingsCount: 234,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.energy_market_prices',
    previewImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
    tags: ['market prices', 'trading', 'spot', 'futures', 'volatility'],
    trending: true,
    consumerPersona: ['DATA_SPECIALIST'],
    curatedProducts: {
      dataset: 'engie_catalog.energy_market_prices',
      agents: [
        {
          title: 'Trading Assistant',
          description: 'AI-powered trading insights and recommendations',
          url: '/agents/trading-assistant',
          image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400'
        }
      ]
    }
  },
  {
    id: '6',
    dpIdentifier: 'ENGIE-DP-006',
    title: 'Smart Meter Consumption Patterns - Residential',
    category: DataProductCategory.CUSTOMER_CONSUMPTION,
    description: 'Aggregated smart meter data showing residential energy consumption patterns, peak usage times, and seasonal variations with ENGIE Customer Insights.',
    valueProposition: 'Understand customer consumption patterns to improve service offerings and demand response programs.',
    provider: {
      id: '6',
      name: 'ENGIE Home Solutions',
      businessOwner: 'Marc Girard',
      technicalOwner: 'Émilie Blanc'
    },
    frequency: DataFrequency.HOURLY,
    lastUpdated: '2024-03-15',
    downloadCount: 2340,
    qualityScore: 93,
    rating: 4.6,
    ratingsCount: 112,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.smart_meter_residential',
    previewImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    tags: ['smart meter', 'residential', 'consumption', 'IoT', 'customer'],
    trending: false
  },
  {
    id: '7',
    dpIdentifier: 'ENGIE-DP-007',
    title: 'EV Charging Station Analytics - Europe',
    category: DataProductCategory.MOBILITY_EV,
    description: 'Electric vehicle charging station usage data including session durations, energy delivered, peak times, and geographic distribution with ENGIE eMobility Intelligence.',
    valueProposition: 'Optimize EV charging infrastructure deployment and operations with comprehensive usage analytics.',
    provider: {
      id: '7',
      name: 'ENGIE eMobility',
      businessOwner: 'Thomas Garnier',
      technicalOwner: 'Léa Fournier'
    },
    frequency: DataFrequency.HOURLY,
    lastUpdated: '2024-03-15',
    downloadCount: 2890,
    qualityScore: 96,
    rating: 4.8,
    ratingsCount: 145,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.ev_charging',
    previewImage: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800',
    tags: ['EV', 'charging', 'electric vehicles', 'mobility', 'infrastructure'],
    trending: true,
    curatedProducts: {
      dataset: 'engie_catalog.ev_charging',
      dashboards: [
        {
          title: 'EV Charging Network Dashboard',
          description: 'Monitor charging station utilization and performance',
          url: '/dashboards/ev-charging',
          image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400'
        }
      ]
    }
  },
  {
    id: '8',
    dpIdentifier: 'ENGIE-DP-008',
    title: 'Energy Demand Forecasting Models',
    category: DataProductCategory.ENERGY_BALANCING,
    description: 'AI-powered energy demand forecasting data with hourly, daily, and seasonal predictions across different sectors with ENGIE Predictive Analytics.',
    valueProposition: 'Improve grid stability and reduce costs with accurate demand predictions powered by machine learning.',
    provider: {
      id: '8',
      name: 'ENGIE Digital',
      businessOwner: 'Vincent Morel',
      technicalOwner: 'Camille Robert'
    },
    frequency: DataFrequency.HOURLY,
    lastUpdated: '2024-03-15',
    downloadCount: 4230,
    qualityScore: 97,
    rating: 4.9,
    ratingsCount: 198,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.demand_forecasting',
    previewImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    tags: ['forecasting', 'AI', 'machine learning', 'demand', 'prediction'],
    trending: true,
    curatedProducts: {
      dataset: 'engie_catalog.demand_forecasting',
      genies: [
        {
          title: 'Demand Forecaster AI',
          description: 'AI assistant for energy demand predictions',
          url: '/genies/demand-forecast',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400'
        }
      ],
      agents: [
        {
          title: 'Forecasting Agent',
          description: 'Autonomous agent for continuous demand analysis',
          url: '/agents/forecasting',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400'
        }
      ]
    }
  },
  {
    id: '9',
    dpIdentifier: 'ENGIE-DP-009',
    title: 'Building Energy Performance Certificates',
    category: DataProductCategory.DECENTRALIZED_ENERGY,
    description: 'Energy performance data for commercial and residential buildings including ratings, consumption benchmarks, and improvement recommendations with ENGIE Building Intelligence.',
    valueProposition: 'Identify energy efficiency opportunities and track building performance improvements over time.',
    provider: {
      id: '9',
      name: 'ENGIE Building Solutions',
      businessOwner: 'Philippe Dubois',
      technicalOwner: 'Marine Lambert'
    },
    frequency: DataFrequency.MONTHLY,
    lastUpdated: '2024-02-28',
    downloadCount: 1230,
    qualityScore: 91,
    rating: 4.5,
    ratingsCount: 67,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.building_performance',
    previewImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
    tags: ['buildings', 'energy efficiency', 'certificates', 'real estate', 'retrofit'],
    trending: false
  },
  {
    id: '10',
    dpIdentifier: 'ENGIE-DP-010',
    title: 'Health, Safety & Environment (HSE) Metrics',
    category: DataProductCategory.HEALTH_SAFETY,
    description: 'Comprehensive HSE data including incident rates, safety compliance, environmental impact metrics, and audit results with ENGIE HSE Intelligence.',
    valueProposition: 'Improve workplace safety and environmental compliance with comprehensive HSE analytics.',
    provider: {
      id: '10',
      name: 'ENGIE HSE',
      businessOwner: 'Christophe Martin',
      technicalOwner: 'Aurélie Simon'
    },
    frequency: DataFrequency.MONTHLY,
    lastUpdated: '2024-03-01',
    downloadCount: 1450,
    qualityScore: 94,
    rating: 4.6,
    ratingsCount: 78,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.hse_metrics',
    previewImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800',
    tags: ['safety', 'HSE', 'incidents', 'compliance', 'environment'],
    trending: false
  },
  {
    id: '11',
    dpIdentifier: 'ENGIE-DP-011',
    title: 'Energy Financial Performance Data',
    category: DataProductCategory.FINANCE,
    description: 'Financial performance metrics for energy assets including revenue, costs, margins, and investment returns with ENGIE Finance Intelligence.',
    valueProposition: 'Optimize investment decisions and asset performance with comprehensive financial analytics.',
    provider: {
      id: '11',
      name: 'ENGIE Finance',
      businessOwner: 'Olivier Perrin',
      technicalOwner: 'Nathalie Roy'
    },
    frequency: DataFrequency.QUARTERLY,
    lastUpdated: '2024-01-31',
    downloadCount: 1120,
    qualityScore: 97,
    rating: 4.8,
    ratingsCount: 56,
    sampleAvailable: false,
    previewImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800',
    tags: ['finance', 'revenue', 'costs', 'margins', 'investments'],
    trending: false
  },
  {
    id: '12',
    dpIdentifier: 'ENGIE-DP-012',
    title: 'Energy Transition Research & Innovation Data',
    category: DataProductCategory.STRATEGY_INNOVATION,
    description: 'R&D project data including innovation metrics, patent filings, technology readiness levels, and research partnerships with ENGIE Innovation Intelligence.',
    valueProposition: 'Stay ahead of energy transition trends with comprehensive innovation and research insights.',
    provider: {
      id: '12',
      name: 'ENGIE Research & Innovation',
      businessOwner: 'Stéphane Leroy',
      technicalOwner: 'Valérie Bonnet'
    },
    frequency: DataFrequency.QUARTERLY,
    lastUpdated: '2024-01-15',
    downloadCount: 890,
    qualityScore: 95,
    rating: 4.7,
    ratingsCount: 56,
    sampleAvailable: true,
    sampleUrl: 'engie_catalog.innovation_data',
    previewImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    tags: ['innovation', 'R&D', 'patents', 'technology', 'research'],
    trending: false,
    curatedProducts: {
      dataset: 'engie_catalog.innovation_data',
      genies: [
        {
          title: 'Innovation Insights Genie',
          description: 'AI assistant for exploring energy transition trends',
          url: '/genies/innovation',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400'
        }
      ]
    }
  }
];

// Alias for backward compatibility
export const mockDatasets = mockDataProducts;

// Analytics data for dashboard
export const analyticsData = {
  totalDataProducts: mockDataProducts.length,
  totalDownloads: mockDataProducts.reduce((sum, d) => sum + d.downloadCount, 0),
  totalProviders: new Set(mockDataProducts.map(d => d.provider.id)).size,
  averageRating: mockDataProducts.reduce((sum, d) => sum + d.rating, 0) / mockDataProducts.length,
  trendingCount: mockDataProducts.filter(d => d.trending).length,
  monthlyDownloads: [
    { month: 'Jan', downloads: 12500 },
    { month: 'Feb', downloads: 14200 },
    { month: 'Mar', downloads: 15800 },
    { month: 'Apr', downloads: 13900 },
    { month: 'May', downloads: 16500 },
    { month: 'Jun', downloads: 18200 },
  ],
  categoryBreakdown: Object.values(DataProductCategory).map(cat => ({
    category: cat,
    count: mockDataProducts.filter(d => d.category === cat).length,
    downloads: mockDataProducts.filter(d => d.category === cat).reduce((sum, d) => sum + d.downloadCount, 0)
  })),
  recentActivity: [
    { date: '2024-03-15', downloads: 1250, views: 4500 },
    { date: '2024-03-14', downloads: 1180, views: 4200 },
    { date: '2024-03-13', downloads: 1340, views: 4800 },
    { date: '2024-03-12', downloads: 1120, views: 3900 },
    { date: '2024-03-11', downloads: 1290, views: 4600 },
  ],
  topDataProducts: mockDataProducts.sort((a, b) => b.downloadCount - a.downloadCount).slice(0, 5),
};

export default mockDataProducts;
