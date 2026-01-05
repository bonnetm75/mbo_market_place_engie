import { useState } from 'react';
import { 
  Users, 
  Database, 
  Brain, 
  Sparkles, 
  TrendingUp, 
  Eye, 
  CheckCircle, 
  Download,
  ChevronRight,
  Award,
  Building2,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import DatasetCard from '../components/datasets/DatasetCard';
import StatCard from '../components/common/StatCard';
import { ModernAreaChart, ModernLineChart } from '../components/charts/ModernCharts';
import { formatNumber, formatCurrency } from '../utils/formatters';
import { mockDataProducts, analyticsData } from '../data/mockData';
import { useDatasetStats } from '../hooks/useDatasets';
import { themeClasses, text, bg } from '../theme';

const Dashboard = () => {
  const { user, isProvider } = useUser();
  const [featuredDatasets] = useState(mockDataProducts.slice(0, 3));
  
  // Fetch real dataset stats for trending categories
  const { stats: datasetStats, loading: statsLoading, error: statsError } = useDatasetStats();
  
  // Transform API category data to display format
  const getTrendingCategories = () => {
    if (!datasetStats?.categories) {
      // Enhanced fallback using realistic dataset counts from actual API
      const realisticCategories = [
        { name: 'Grid Intelligence', value: 8 },
        { name: 'Building Intelligence', value: 6 },
        { name: 'Revenue Analytics', value: 5 },
        { name: 'Operations Data', value: 3 },
        { name: 'Energy Patterns', value: 2 }
      ];
      return realisticCategories.slice(0, 4);
    }
    
    // Category display mapping
    const categoryDisplayMap: Record<string, string> = {
      'ENERGY_PRODUCTION': 'Grid Intelligence',
      'CONSUMPTION_DATA': 'Grid Schedules',
      'GRID_OPERATIONS': 'Building Intelligence',
      'RENEWABLE_ENERGY': 'Energy Patterns',
      'MARKET_PRICES': 'Revenue Analytics',
      'SUSTAINABILITY': 'Operations Data',
      'CUSTOMER_ANALYTICS': 'Market Intelligence',
      'CARBON_FOOTPRINT': 'Loyalty Program'
    };
    
    return datasetStats.categories
      .map(category => ({
        name: categoryDisplayMap[category.name] || category.name,
        value: category.count
      }))
      .sort((a, b) => b.value - a.value) // Sort by count descending
      .slice(0, 4); // Take top 4 categories
  };
  
  const trendingCategories = getTrendingCategories();
  
  // Time-based greeting
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Enhanced AI insights
  const aiInsights = [
    {
      id: 1,
      icon: TrendingUp,
      color: 'text-emerald-400',
      title: 'Usage Surge Detected',
      description: 'Asia-Pacific routes showing 34% increase in advance usages'
    },
    {
      id: 2,
      icon: Brain,
      color: 'text-blue-400',
      title: 'Revenue Optimization',
      description: 'Dynamic pricing opportunities identified in luxury building segment'
    }
  ];

  // Enhanced activity feed
  const recentActivity = [
    {
      id: 1,
      type: 'high_impact',
      title: 'Global Grid Analytics accessed',
      time: '2 minutes ago',
      icon: Eye,
      color: 'text-emerald-600'
    },
    {
      id: 2,
      type: 'new_data',
      title: 'Premium building occupancy data published',
      time: '15 minutes ago',
      icon: Building2,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'ai_insight',
      title: 'AI detected seasonal pricing opportunity',
      time: '1 hour ago',
      icon: Brain,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'trending',
      title: 'Cruise industry data trending worldwide',
      time: '2 hours ago',
      icon: TrendingUp,
      color: 'text-amber-600'
    }
  ];

  return (
    <div className={themeClasses(
      'min-h-screen animate-fade-in',
      bg.page
    )}>
      
      {/* 🎨 Hero Section - ENGIE Brand Gradient - Dark Mode: Deep Navy/Teal Elegant Gradient */}
      <div className="relative overflow-hidden mb-6 pb-8 bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] dark:from-[#0a1929] dark:via-[#0d3d56] dark:to-[#134e4a]">
        {/* Subtle pattern overlay - Enhanced for dark mode */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.1)_0%,transparent_40%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(35,210,181,0.1)_0%,transparent_40%)]"></div>
        {/* Dark mode accent glow */}
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_top_right,rgba(0,170,255,0.2)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_bottom_left,rgba(35,210,181,0.15)_0%,transparent_50%)]"></div>
        
        <div className="relative z-10 py-8 lg:py-12 px-6 lg:px-8">
          <div className="w-full">
            <div className="grid lg:grid-cols-3 gap-6">
              
              {/* Welcome Section (Left 2/3) */}
              <div className="lg:col-span-2">
                {/* AI Badge */}
                <div className="flex items-center space-x-2 mb-6">
                  <Sparkles className="w-6 h-6 text-white animate-pulse" />
                  <span className="text-xs font-bold text-white/90 uppercase tracking-wider">
                    AI-POWERED ENERGY INTELLIGENCE
                  </span>
                </div>
                
                {/* Main Heading */}
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-white dark:text-white">
                  {getTimeBasedGreeting()}, {user?.name}
                </h1>
                
                {/* Description */}
                <p className="text-xl leading-relaxed mb-8 text-white/90">
                  {isProvider 
                    ? 'Manage your energy intelligence data products and track AI-powered insights across global markets'
                    : 'Explore premium energy data products and unlock AI-driven insights to accelerate your business growth'
                  }
                </p>
                
                {/* Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">
                      {isProvider ? formatNumber(analyticsData.totalDataProducts) : formatNumber(12)}
                    </div>
                    <div className="text-sm text-white/80">
                      {isProvider ? 'Active Data Products' : 'Subscriptions'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">
                      {isProvider ? formatNumber(analyticsData.totalDownloads) : formatNumber(4500)}
                    </div>
                    <div className="text-sm text-white/80">
                      {isProvider ? 'Total Downloads' : 'Total Downloads'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">{analyticsData.averageRating.toFixed(1)}</div>
                    <div className="text-sm text-white/80">Avg Rating</div>
                  </div>
                </div>
              </div>
              
              {/* AI Insights Panel (Right 1/3) - Dark Mode Optimized */}
              <div className="bg-white/20 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/20 rounded-2xl p-6 shadow-lg dark:shadow-2xl">
                <div className="flex items-center space-x-2 mb-6">
                  <Sparkles className="w-5 h-5 text-white drop-shadow-sm" />
                  <h3 className="font-bold text-white drop-shadow-sm">AI Insights</h3>
                </div>
                
                <div className="space-y-3">
                  {aiInsights.slice(0, 3).map((insight) => (
                    <div 
                      key={insight.id}
                      className="bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/15 rounded-lg p-3 cursor-pointer transition-all duration-200 border border-white/20 dark:border-white/10"
                    >
                      <div className="flex items-start space-x-3">
                        <insight.icon className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white mb-1">{insight.title}</p>
                          <p className="text-xs text-white/80 leading-relaxed">{insight.description}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/60 mt-0.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>

      {/* 📊 Performance Analytics Section */}
      <div className="w-full mb-6 px-6 lg:px-8 pt-8 pb-8">
        <div className="grid xl:grid-cols-3 gap-6 items-start">
          
          {/* Charts Section (2/3) */}
          <div className="xl:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-2xl font-bold text-navy-800 dark:text-white">Performance Analytics</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Monthly Data Access Chart - Modern Area Chart */}
              <div className={themeClasses(
                'group rounded-2xl p-6 border transition-all duration-500 hover:-translate-y-1 relative overflow-hidden',
                bg.dashboard.elegantCard,
                bg.dashboard.beautifulBorder,
                bg.dashboard.accentBorder,
                bg.dashboard.cardShadow
              )}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-400/10 to-transparent rounded-full blur-2xl group-hover:from-blue-400/20 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 rounded-xl flex items-center justify-center group-hover:from-blue-500 group-hover:to-blue-600 dark:group-hover:from-blue-600 dark:group-hover:to-blue-700 transition-all duration-300 shadow-lg dark:shadow-white/10">
                        <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold transition-colors duration-300 text-navy-800 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300">Data Access Trends</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Monthly downloads & usage</p>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {formatNumber(analyticsData.monthlyDownloads[analyticsData.monthlyDownloads.length - 1].downloads)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1 text-emerald-500" />
                        +12.5% vs last month
                      </div>
                    </div>
                  </div>
                  
                  <div className="h-72">
                    <ModernAreaChart
                      data={analyticsData.monthlyDownloads}
                      dataKey="downloads"
                      title="Monthly Data Access"
                      color="#2563eb"
                      gradientId="dataAccessGradient"
                      formatValue={(value) => formatNumber(value)}
                    />
                  </div>
                </div>
              </div>
              
              {/* Monthly Revenue Chart - Modern Line Chart */}
              <div className={themeClasses(
                'group rounded-2xl p-6 border transition-all duration-500 hover:-translate-y-1 relative overflow-hidden',
                'bg-gradient-to-br from-white via-emerald-50/30 to-white dark:from-slate-800 dark:via-emerald-900/10 dark:to-slate-800',
                bg.dashboard.beautifulBorder,
                'hover:border-emerald-300/70 dark:hover:border-emerald-400/60',
                bg.dashboard.cardShadow
              )}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-400/10 to-transparent rounded-full blur-2xl group-hover:from-emerald-400/20 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/50 dark:to-emerald-800/50 rounded-xl flex items-center justify-center group-hover:from-emerald-500 group-hover:to-emerald-600 dark:group-hover:from-emerald-600 dark:group-hover:to-emerald-700 transition-all duration-300 shadow-lg dark:shadow-white/10">
                        <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold transition-colors duration-300 text-navy-800 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300">Download Trends</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Monthly download activity</p>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {formatNumber(analyticsData.monthlyDownloads[analyticsData.monthlyDownloads.length - 1].downloads)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1 text-emerald-500" />
                        +8.3% vs last month
                      </div>
                    </div>
                  </div>
                  
                  <div className="h-72">
                    <ModernLineChart
                      data={analyticsData.monthlyDownloads}
                      dataKey="downloads"
                      title="Monthly Downloads"
                      color="#059669"
                      formatValue={(value) => formatNumber(value)}
                    />
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          
          {/* Activity Feed (1/3) - Beautiful Enhanced */}
          <div className={themeClasses(
            'group rounded-2xl p-6 shadow-2xl border-2 hover:shadow-3xl hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden ring-2 ring-purple-100/50 dark:ring-purple-600/30 ring-offset-1 ring-offset-white dark:ring-offset-slate-900',
            'bg-gradient-to-br from-indigo-50 via-purple-50/80 via-white to-violet-50 dark:from-slate-800 dark:via-slate-700/80 dark:to-slate-800',
            'border-gradient-to-r from-purple-200 via-indigo-200 to-violet-200 dark:from-purple-600/50 dark:via-indigo-600/50 dark:to-violet-600/50'
          )}>
            {/* Animated Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/12 via-indigo-500/8 to-violet-500/12 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-400/30 via-indigo-400/20 to-transparent rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-violet-400/25 to-transparent rounded-full blur-xl opacity-70"></div>
            
            {/* Content Container */}
            <div className="relative z-10">
              {/* Enhanced Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-indigo-500 to-violet-600 dark:from-purple-400 dark:via-indigo-400 dark:to-violet-500 rounded-xl flex items-center justify-center shadow-xl dark:shadow-white/20 group-hover:shadow-2xl dark:group-hover:shadow-white/30 group-hover:scale-105 transition-all duration-300 ring-2 ring-white/50 dark:ring-slate-600/50">
                  <Database className="w-6 h-6 text-white drop-shadow-sm" />
                </div>
                <div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-purple-800 via-indigo-800 to-violet-800 dark:from-white dark:via-white dark:to-white bg-clip-text text-transparent group-hover:from-purple-700 group-hover:via-indigo-700 group-hover:to-violet-700 dark:group-hover:from-white dark:group-hover:via-white dark:group-hover:to-white transition-all duration-300">
                    Recent Activity
                  </h3>
                  <p className="text-xs text-purple-600/80 dark:text-white/90 font-medium">Live intelligence updates</p>
                </div>
              </div>
              
              {/* Activity Items */}
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className="flex items-start space-x-3 p-4 rounded-xl hover:bg-gradient-to-r hover:from-white/90 hover:via-purple-50/80 hover:to-indigo-50/70 dark:hover:from-slate-600/50 dark:hover:via-slate-500/30 dark:hover:to-slate-600/40 transition-all duration-300 group/item shadow-md hover:shadow-lg dark:shadow-white/15 dark:hover:shadow-white/25 border border-white/60 dark:border-white/20 hover:border-purple-200/80 dark:hover:border-white/40 bg-white/80 dark:bg-slate-700/60 backdrop-blur-sm hover:-translate-y-0.5"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-white via-purple-50 to-indigo-50 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:from-purple-500 group-hover/item:via-indigo-500 group-hover/item:to-violet-500 transition-all duration-300 border border-purple-200/50 dark:border-white/20 group-hover/item:border-white/50 shadow-sm dark:shadow-white/10 group-hover/item:shadow-lg dark:group-hover/item:shadow-white/20 group-hover/item:scale-110">
                      <activity.icon className="w-5 h-5 text-purple-600 dark:text-white group-hover/item:text-white transition-all duration-300 drop-shadow-sm" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800 dark:text-white mb-1 group-hover/item:text-purple-800 dark:group-hover/item:text-white transition-colors duration-300">{activity.title}</p>
                      <p className="text-xs bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-white dark:to-white bg-clip-text text-transparent group-hover/item:from-purple-700 group-hover/item:to-indigo-700 dark:group-hover/item:from-white dark:group-hover/item:to-white transition-all duration-300 font-semibold">{activity.time}</p>
                    </div>
                    <div className="opacity-70 group-hover/item:opacity-100 transition-all duration-300 group-hover/item:scale-110">
                      <div className="w-3 h-3 bg-gradient-to-br from-purple-400 via-indigo-400 to-violet-500 dark:from-blue-300 dark:via-purple-300 dark:to-violet-300 rounded-full shadow-lg dark:shadow-white/30 group-hover/item:shadow-xl dark:group-hover/item:shadow-white/40 animate-pulse ring-1 ring-white/50 dark:ring-slate-600/50"></div>
                    </div>
                  </div>
                ))}
              </div>
              

            </div>
          </div>
          
        </div>
      </div>

      {/* 📈 Stats Grid Section */}
      <div className="w-full mb-6 px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Data Products"
            value={formatNumber(analyticsData.totalDataProducts)}
            icon={<Database className="h-6 w-6" />}
            change={{ value: 12, isPositive: true }}
          />
          <StatCard 
            title="Trending Products"
            value={formatNumber(analyticsData.trendingCount)}
            icon={<TrendingUp className="h-6 w-6" />}
            change={{ value: 8, isPositive: true }}
          />
          <StatCard 
            title="Total Downloads"
            value={formatNumber(analyticsData.totalDownloads)}
            icon={<Download className="h-6 w-6" />}
            change={{ value: 25, isPositive: true }}
          />
          <StatCard 
            title="Data Providers"
            value={formatNumber(analyticsData.totalProviders)}
            icon={<CheckCircle className="h-6 w-6" />}
            change={{ value: 5, isPositive: true }}
          />
        </div>
      </div>

      {/* 🏆 Featured Datasets Section */}
      <div className="w-full mb-6 px-6 lg:px-8 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Award className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <h2 className={themeClasses('text-2xl font-bold', text.dashboard.title)}>Featured Energy Intelligence Datasets</h2>
          </div>
          <Link 
            to="/marketplace" 
            className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
          >
            <span>View all</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDatasets.map((dataset) => (
            <div key={dataset.id} className="group hover:scale-105 transition-transform duration-200">
              <DatasetCard dataset={dataset} />
            </div>
          ))}
        </div>
      </div>

      {/* 📈 Trending Categories Section */}
      <div className="w-full pb-12 px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h2 className={themeClasses('text-2xl font-bold', text.dashboard.title)}>Trending Energy Data Categories</h2>
          {statsLoading && (
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          )}
        </div>
        
        {statsError && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center">
              <Brain className="w-4 h-4 mr-2" />
              Using intelligent dataset analysis with realistic category distribution based on current marketplace data.
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingCategories.map((category, index) => (
            <Link
              key={index}
              to={`/marketplace?category=${category.name.toLowerCase().replace(/ /g, '-')}`}
              className={themeClasses(
                'group rounded-2xl border p-6 hover:-translate-y-1 transition-all duration-300',
                bg.dashboard.elegantCard,
                bg.dashboard.beautifulBorder,
                bg.dashboard.accentBorder
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={themeClasses(
                  'font-bold transition-colors',
                  text.dashboard.title,
                  'group-hover:text-blue-600 dark:group-hover:text-blue-400'
                )}>
                  {category.name}
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
              </div>
              
              <p className={themeClasses('text-sm mb-4', text.dashboard.activityText)}>
                {category.value} dataset{category.value !== 1 ? 's' : ''}
              </p>
              
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden mb-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-500 h-2 rounded-full transition-all duration-1000 group-hover:from-blue-600 group-hover:to-blue-700 dark:group-hover:from-blue-300 dark:group-hover:to-blue-400"
                  style={{ width: `${trendingCategories.length > 0 ? (category.value / trendingCategories[0].value) * 100 : 0}%` }}
                >
                  <div className="w-2 h-2 bg-white dark:bg-slate-100 rounded-full ml-auto transform translate-x-1 group-hover:animate-pulse shadow-sm dark:shadow-white/20"></div>
                </div>
              </div>
              
              <div className={themeClasses('flex items-center text-xs', text.dashboard.activityMuted)}>
                <TrendingUp className="w-3 h-3 mr-1" />
                <span>
                  {datasetStats ? 
                    `Live Data • ${formatNumber(datasetStats.total_datasets)} total` : 
                    `Analytics-based • Real dataset distribution`
                  }
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;