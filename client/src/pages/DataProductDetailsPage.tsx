import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Star, 
  CheckCircle, 
  AlertCircle,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Download,
  Lock,
  Loader2,
  Bot,
  BarChart3,
  Smartphone,
  Brain,
  Database
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useDataset, useDatasets } from '../hooks/useDatasets';
import { useDataProductAccess } from '../hooks/useACL';
import { apiService } from '../services/api';
import { useDatasetPreview } from '../hooks/useDatasetPreview';
import { useDatasetTracking } from '../observability/hooks';
import { DataVisualizationPreview } from '../components/charts/DataVisualizationPreview';
import CuratedProducts from '../components/datasets/CuratedProducts';
import { AboutDataProduct, AboutDataProductSkeleton } from '../components/datasets/AboutDataProduct';
import { SimilarDataProducts, SimilarDataProductsSkeleton } from '../components/datasets/SimilarDataProducts';
import { 
  DatasetDetailsSkeleton, 
  SidebarSkeleton, 
  CuratedProductsSkeleton, 
  DataVisualizationSkeleton,
  SkeletonStyles 
} from '../components/common/SkeletonLoaders';
import { formatNumber } from '../utils/formatters';
import { mockDataProducts } from '../data/mockData';
import { 
  themeClasses, 
  bg, 
  text, 
  getCategoryClasses, 
  getQualityClasses 
} from '../theme';
import { personaBadges } from '../config/badges';

const DataProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useUser();
  const [requestSent, setRequestSent] = useState(false);
  
  // Initialize dataset tracking
  const { trackDatasetView, trackDatasetDownload } = useDatasetTracking();
  
  // Try to fetch dataset from API first
  const { 
    dataset: apiDataset, 
    loading: apiLoading, 
    error: apiError 
  } = useDataset(id || '', !!id);
  
  // Use API data if available, otherwise fallback to mock data
  const mockDataProduct = mockDataProducts.find(d => d.id === id);
  
  // Parse and enhance API data with fallbacks from mock data
  const dataset = apiDataset ? {
    ...apiDataset,
    dpIdentifier: (apiDataset as any).dpIdentifier || mockDataProduct?.dpIdentifier || '',
    valueProposition: (apiDataset as any).valueProposition || mockDataProduct?.valueProposition || '',
    qualityScore: (apiDataset as any).qualityScore || mockDataProduct?.qualityScore || 85,
    rating: (apiDataset as any).rating || mockDataProduct?.rating || 4.5,
    ratingsCount: (apiDataset as any).ratingsCount || mockDataProduct?.ratingsCount || 127,
    downloadCount: (apiDataset as any).downloadCount || mockDataProduct?.downloadCount || 0,
    trending: (apiDataset as any).trending ?? mockDataProduct?.trending ?? false,
    consumerPersona: (apiDataset as any).consumerPersona || mockDataProduct?.consumerPersona,
    previewImage: (apiDataset as any).previewImage || mockDataProduct?.previewImage,
    sampleAvailable: (apiDataset as any).sampleAvailable !== false,
    sampleUrl: (apiDataset as any).sampleUrl,
    frequency: (apiDataset as any).frequency || mockDataProduct?.frequency || 'Daily',
    lastUpdated: (apiDataset as any).lastUpdated || apiDataset.last_updated || mockDataProduct?.lastUpdated || new Date().toISOString(),
    curatedProducts: (apiDataset as any).curatedProducts || mockDataProduct?.curatedProducts,
    tags: (apiDataset as any).tags || mockDataProduct?.tags || [],
    provider: apiDataset.provider || mockDataProduct?.provider || { id: '1', name: 'Unknown Provider', businessOwner: '', technicalOwner: '' }
  } : mockDataProduct;
  
  const loading = apiLoading;
  
  // Use the decoupled hook to fetch preview data
  const { 
    data: previewData, 
    columns: previewColumns,
    loading: previewLoading,
    dataSource: previewDataSource,
    lastUpdated: previewLastUpdated,
    refetch: refetchPreviewData
  } = useDatasetPreview(id || '', !!dataset);
  
  // Fetch all dataproducts for similar products section
  const { 
    datasets: allApiDataProducts, 
    loading: allProductsLoading 
  } = useDatasets({ limit: 50 });
  
  // Check user access to this data product
  const dpIdentifier = dataset?.dpIdentifier || id || '';
  const { hasAccess: aclHasAccess, loading: aclLoading } = useDataProductAccess(dpIdentifier);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [localSubscribed, setLocalSubscribed] = useState<boolean | null>(null);
  
  // Use local state if user just subscribed, otherwise use ACL check
  const userHasAccess = localSubscribed !== null ? localSubscribed : (aclHasAccess ?? true);
  
  const handleSubscribe = async () => {
    if (isSubscribing || !dataset) return;
    
    setIsSubscribing(true);
    try {
      const response = await apiService.subscribe(dpIdentifier, dataset.id);
      if (response.success) {
        setLocalSubscribed(true);
      }
    } catch (error) {
      console.error('Failed to subscribe:', error);
    } finally {
      setIsSubscribing(false);
    }
  };

  // Show error state if no dataset found
  if (!dataset) {
    return (
      <div className={themeClasses("text-center py-20", bg.page)}>
        <AlertCircle className="h-16 w-16 text-error-500 dark:text-red-400 mx-auto mb-4" />
        <h2 className={themeClasses("text-2xl font-bold mb-2", text.dashboard.datasetTitle)}>
          Data Product Not Found
        </h2>
        <p className={themeClasses("mb-4", text.dashboard.datasetSubtitle)}>
          The data product you're looking for doesn't exist or has been removed.
          {apiError && (
            <span className={themeClasses("block text-sm mt-2", text.dashboard.datasetMuted)}>
              API Error: {apiError}
            </span>
          )}
        </p>
        <button
          onClick={() => navigate('/marketplace')}
          className={themeClasses(
            "px-6 py-2 rounded-md transition-colors",
            "bg-primary-700 dark:bg-blue-600 text-white hover:bg-primary-800 dark:hover:bg-blue-700"
          )}
        >
          Return to Marketplace
        </button>
      </div>
    );
  }

  // Data source indicators
  const isUsingApiData = !!apiDataset;
  const isUsingFallback = !apiDataset && !!mockDataProduct;

  // Use getCategoryClasses from theme
  const categoryDisplay = getCategoryClasses(dataset.category as string);
  const qualityDisplay = getQualityClasses(dataset.qualityScore);

  const isTrending = dataset.trending;
  const consumerPersona = dataset.consumerPersona;

  const handleRequestAccess = () => {
    setRequestSent(true);
  };
  
  const handleExploreDataset = async () => {
    const workspaceUrl = await apiService.getWorkspaceUrl();
    if (!workspaceUrl) {
      console.error('Workspace URL not available from backend');
      return;
    }
    window.open(`https://${workspaceUrl}/one`, '_blank');
  };

  // Track dataset view when component mounts
  useEffect(() => {
    if (dataset && id) {
      trackDatasetView(id, dataset.title, user?.id);
    }
  }, [dataset, id, user?.id, trackDatasetView]);

  // Handle dataset download with tracking
  const handleDownload = () => {
    if (dataset && id) {
      trackDatasetDownload(id, dataset.title, user?.id);
      console.log('Downloading dataset:', dataset.title);
    }
  };

  return (
    <div className={themeClasses("min-h-screen animate-fade-in pt-14 relative", bg.page)}>
      {/* Background Gradient - Same as HomePage Hero */}
      <div className="absolute inset-x-0 top-0 h-[500px] z-0 pointer-events-none overflow-hidden">
        {/* Main gradient - matching HomePage */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] dark:from-[#0a1929] dark:via-[#0d3d56] dark:to-[#134e4a]" />
        
        {/* Animated background patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.2)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.15)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(35,210,181,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_top_right,rgba(0,170,255,0.25)_0%,transparent_50%)]" />
        
        {/* Floating orbs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Fade to page background */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 dark:from-slate-900 to-transparent" />
      </div>
      
      <SkeletonStyles />
      
      {/* Navigation & Header */}
      <div className="w-full px-6 lg:px-8 py-6 relative z-10">
        <div className="space-y-6">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center flex-wrap gap-2 text-sm">
            <Link 
              to="/marketplace"
              className="font-medium transition-colors text-white/80 hover:text-white dark:text-slate-400 dark:hover:text-white"
            >
              Marketplace
            </Link>
            <span className="text-white/60 dark:text-slate-500">/</span>
            {loading ? (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white border border-white/30 animate-pulse w-24 h-6"></span>
            ) : (
              <>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white border border-white/30">
                  {categoryDisplay.label}
                </span>
                {/* Data source indicator */}
                {isUsingApiData && (
                  <span className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white dark:bg-green-900/30 dark:text-green-300 rounded-full text-xs font-medium border border-white/30">
                    Live Data
                  </span>
                )}
                {isUsingFallback && (
                  <span className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white dark:bg-amber-900/30 dark:text-amber-300 rounded-full text-xs font-medium border border-white/30">
                    Demo Data
                  </span>
                )}
              </>
            )}
          </nav>
          
          {/* Title Section */}
          <div className="text-center py-6 relative">
            <div className="max-w-3xl mx-auto">
              {loading ? (
                /* Title Skeleton */
                <div className="animate-pulse">
                  {/* Badge skeleton */}
                  <div className="flex justify-center items-center gap-2 mb-4">
                    <div className="h-7 w-24 bg-white/20 rounded-full"></div>
                    <div className="h-7 w-28 bg-white/20 rounded-full"></div>
                  </div>
                  {/* Title skeleton */}
                  <div className="h-9 lg:h-10 bg-white/20 rounded-lg max-w-xl mx-auto mb-3"></div>
                  {/* Underline skeleton */}
                  <div className="w-16 h-0.5 bg-white/20 mx-auto rounded-full"></div>
                </div>
              ) : (
                <>
                  {/* Badges Row - Matching DatasetCard style */}
                  <div className="flex justify-center items-center gap-2 mb-4 flex-wrap">
                    {/* Trending Badge */}
                    {isTrending && (
                      <div className={themeClasses(
                        "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
                        "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm border border-white/20",
                        bg.dashboard.badgeShadow
                      )}>
                        <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
                        Trending
                      </div>
                    )}
                    
                    {/* Consumer Persona Badges */}
                    {consumerPersona && consumerPersona.length > 0 && consumerPersona.map((persona: string) => {
                      const config = personaBadges[persona as keyof typeof personaBadges];
                      if (!config) return null;
                      const IconComponent = config.icon;
                      return (
                        <div
                          key={persona}
                          className={themeClasses(
                            `bg-gradient-to-r ${config.gradient} text-white`,
                            "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm border border-white/20",
                            bg.dashboard.badgeShadow
                          )}
                        >
                          <IconComponent className="w-3.5 h-3.5 mr-1.5" />
                          {config.label}
                        </div>
                      );
                    })}
                  </div>

                  <h1 className="text-2xl lg:text-3xl font-bold leading-tight mb-3 text-white dark:text-white">
                    {dataset.title}
                  </h1>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-white/60 to-white/30 dark:from-blue-400 dark:to-purple-400 mx-auto rounded-full"></div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content Grid */}
      <div className="w-full px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {loading ? (
              <DatasetDetailsSkeleton />
            ) : (
              <>
                {/* Dataset Preview Image with Metrics Overlay (like DatasetCard) */}
                {dataset.previewImage && (
                  <div className={themeClasses(
                    "rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500",
                    bg.dashboard.elegantCard,
                    bg.dashboard.cardShadow
                  )}>
                    <div className="relative">
                      <img 
                        src={dataset.previewImage} 
                        alt={dataset.title} 
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                      
                      {/* Metrics Overlay - Matching DatasetCard style */}
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          {/* Rating */}
                          <div className={themeClasses(
                            "flex items-center space-x-1.5 text-white text-sm font-medium bg-slate-800/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/20",
                            bg.dashboard.badgeShadow
                          )}>
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                            <span>{dataset.rating.toFixed(1)} Rating</span>
                          </div>
                          {/* Downloads */}
                          <div className={themeClasses(
                            "flex items-center space-x-1.5 text-white text-sm font-medium bg-slate-800/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/20",
                            bg.dashboard.badgeShadow
                          )}>
                            <Download className="w-4 h-4 text-blue-400" />
                            <span>{formatNumber(dataset.downloadCount)} Downloads</span>
                          </div>
                        </div>
                        {/* Quality Score */}
                        <div className={themeClasses(
                          "flex items-center space-x-2 text-white text-sm font-medium bg-slate-800/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/20",
                          bg.dashboard.badgeShadow
                        )}>
                          <div className={themeClasses("w-2.5 h-2.5 rounded-full", qualityDisplay.indicator)}></div>
                          <span>{dataset.qualityScore}% Quality</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* About This Data Product */}
                {loading ? (
                  <AboutDataProductSkeleton />
                ) : (
                  <AboutDataProduct 
                    dataset={dataset}
                    qualityDisplay={qualityDisplay}
                    formatNumber={formatNumber}
                  />
                )}
                
                {/* Curated Products Section */}
                <div data-curated-products>
                  {loading ? (
                    <CuratedProductsSkeleton />
                  ) : (
                    <CuratedProducts 
                      curatedProducts={dataset.curatedProducts}
                      datasetTitle={dataset.title}
                      userHasAccess={userHasAccess}
                    />
                  )}
                </div>
                
                {/* Data Preview */}
                {previewLoading ? (
                  <DataVisualizationSkeleton />
                ) : (
                  <DataVisualizationPreview
                    data={previewData}
                    columns={previewColumns}
                    dataset={dataset as any}
                    loading={previewLoading}
                    userHasAccess={userHasAccess}
                    onRequestAccess={handleRequestAccess}
                    dataSource={previewDataSource}
                    onRefresh={refetchPreviewData}
                    lastUpdated={previewLastUpdated}
                  />
                )}
                
                {/* Similar Data Products */}
                {loading || allProductsLoading ? (
                  <SimilarDataProductsSkeleton />
                ) : (
                  <SimilarDataProducts
                    currentProductId={dataset.id}
                    category={dataset.category}
                    categoryLabel={categoryDisplay.label}
                    products={allApiDataProducts.length > 0 ? allApiDataProducts : mockDataProducts}
                  />
                )}
              </>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            {loading ? (
              <SidebarSkeleton />
            ) : (
              <>
                {/* Products & Access Card */}
                <div className={themeClasses(
                  "rounded-2xl shadow-xl p-8 sticky top-24",
                  bg.dashboard.elegantCard,
                  bg.dashboard.cardShadow
                )}>
                  {/* Curated Products Quick Access */}
                  {dataset.curatedProducts && (
                    (dataset.curatedProducts.genies?.length || 
                     dataset.curatedProducts.dashboards?.length || 
                     dataset.curatedProducts.apps?.length || 
                     dataset.curatedProducts.agents?.length || 
                     dataset.curatedProducts.dataset)
                  ) && (
                    <div className={themeClasses(
                      "mb-8 pb-6 border-b",
                      "border-slate-200 dark:border-slate-600",
                      !userHasAccess && "opacity-60"
                    )}>
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={themeClasses(
                          "w-10 h-10 rounded-xl flex items-center justify-center shadow-md",
                          userHasAccess 
                            ? "bg-gradient-to-br from-purple-600 to-blue-600" 
                            : "bg-gradient-to-br from-slate-400 to-slate-500"
                        )}>
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className={themeClasses("font-bold text-lg", text.dashboard.datasetTitle)}>
                            Ready-to-Use Products
                          </h3>
                          <p className={themeClasses("text-sm", text.dashboard.datasetSubtitle)}>
                            {userHasAccess ? 'Curated solutions available' : 'Subscribe to access'}
                          </p>
                        </div>
                      </div>

                      {/* Product Types Grid */}
                      <div className="grid grid-cols-2 gap-3">
                        {dataset.curatedProducts.genies?.length > 0 && (
                          <ProductTypeButton 
                            icon={Bot} 
                            label="Genie Rooms" 
                            count={dataset.curatedProducts.genies.length}
                            colorClass="purple"
                            disabled={!userHasAccess}
                          />
                        )}
                        {dataset.curatedProducts.dashboards?.length > 0 && (
                          <ProductTypeButton 
                            icon={BarChart3} 
                            label="Dashboards" 
                            count={dataset.curatedProducts.dashboards.length}
                            colorClass="blue"
                            disabled={!userHasAccess}
                          />
                        )}
                        {dataset.curatedProducts.apps?.length > 0 && (
                          <ProductTypeButton 
                            icon={Smartphone} 
                            label="Applications" 
                            count={dataset.curatedProducts.apps.length}
                            colorClass="emerald"
                            disabled={!userHasAccess}
                          />
                        )}
                        {dataset.curatedProducts.agents?.length > 0 && (
                          <ProductTypeButton 
                            icon={Brain} 
                            label="AI Agents" 
                            count={dataset.curatedProducts.agents.length}
                            colorClass="amber"
                            disabled={!userHasAccess}
                          />
                        )}
                        {dataset.curatedProducts.dataset && (
                          <ProductTypeButton 
                            icon={Database} 
                            label="Raw Dataset" 
                            count={1}
                            colorClass="slate"
                            disabled={!userHasAccess}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Main Action Button - Changes based on access status */}
                  <div className="mb-6">
                    {aclLoading ? (
                      <button 
                        disabled
                        className="w-full py-4 bg-slate-400 dark:bg-slate-600 text-white rounded-2xl flex items-center justify-center space-x-3 font-semibold text-lg cursor-not-allowed opacity-70"
                      >
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Loading access permissions...</span>
                      </button>
                    ) : userHasAccess ? (
                      <button 
                        onClick={handleExploreDataset}
                        className="w-full py-4 bg-[#17255F] hover:bg-[#0f1a42] text-white rounded-2xl flex items-center justify-center space-x-3 font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
                      >
                        <Sparkles className="h-5 w-5" />
                        <span>Explore Data Product</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button 
                        onClick={handleSubscribe}
                        disabled={isSubscribing}
                        className={themeClasses(
                          "w-full py-4 rounded-2xl flex items-center justify-center space-x-3 font-semibold text-lg shadow-lg transition-all duration-300",
                          "bg-gradient-to-r from-[#00AAFF] to-[#23D2B5] text-white",
                          "hover:shadow-xl hover:scale-[1.01]",
                          "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        )}
                      >
                        {isSubscribing ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Subscribing...</span>
                          </>
                        ) : (
                          <>
                            <Lock className="h-5 w-5" />
                            <span>Subscribe to Data Product</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  
                  {/* Rating Display */}
                  <div className={themeClasses(
                    "flex items-center justify-between p-4 bg-gradient-to-r rounded-2xl border",
                    "from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-slate-600/30",
                    "border-slate-200 dark:border-slate-600"
                  )}>
                    <div>
                      <div className="flex items-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${
                              i < Math.floor(dataset.rating) 
                                ? 'text-amber-500 dark:text-amber-400 fill-current' 
                                : 'text-slate-300 dark:text-slate-600'
                            }`} 
                          />
                        ))}
                      </div>
                      <p className={themeClasses("text-sm font-medium", text.dashboard.datasetSubtitle)}>
                        {dataset.rating} • {dataset.ratingsCount} reviews
                      </p>
                    </div>
                    <div className="text-center">
                      <div className={themeClasses("text-2xl font-bold", text.dashboard.datasetTitle)}>
                        {dataset.rating}
                      </div>
                      <div className={themeClasses("text-xs font-medium", text.dashboard.datasetMuted)}>
                        Rating
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Product Type Button Component for Sidebar Quick Access
interface ProductTypeButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  count: number;
  colorClass: 'purple' | 'blue' | 'emerald' | 'amber' | 'slate';
  disabled?: boolean;
}

const ProductTypeButton = ({ icon: Icon, label, count, colorClass, disabled = false }: ProductTypeButtonProps) => {
  const colorMap = {
    purple: {
      bg: 'from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30',
      hover: 'hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/40 dark:hover:to-purple-700/40',
      border: 'border-purple-200 dark:border-purple-600/40 hover:border-purple-300 dark:hover:border-purple-500/60',
      iconBg: 'from-purple-500 to-purple-600',
      text: 'text-purple-800 dark:text-purple-300',
      subtext: 'text-purple-600 dark:text-purple-400'
    },
    blue: {
      bg: 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
      hover: 'hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40',
      border: 'border-blue-200 dark:border-blue-600/40 hover:border-blue-300 dark:hover:border-blue-500/60',
      iconBg: 'from-blue-500 to-blue-600',
      text: 'text-blue-800 dark:text-blue-300',
      subtext: 'text-blue-600 dark:text-blue-400'
    },
    emerald: {
      bg: 'from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30',
      hover: 'hover:from-emerald-100 hover:to-emerald-200 dark:hover:from-emerald-800/40 dark:hover:to-emerald-700/40',
      border: 'border-emerald-200 dark:border-emerald-600/40 hover:border-emerald-300 dark:hover:border-emerald-500/60',
      iconBg: 'from-emerald-500 to-emerald-600',
      text: 'text-emerald-800 dark:text-emerald-300',
      subtext: 'text-emerald-600 dark:text-emerald-400'
    },
    amber: {
      bg: 'from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30',
      hover: 'hover:from-amber-100 hover:to-amber-200 dark:hover:from-amber-800/40 dark:hover:to-amber-700/40',
      border: 'border-amber-200 dark:border-amber-600/40 hover:border-amber-300 dark:hover:border-amber-500/60',
      iconBg: 'from-amber-500 to-amber-600',
      text: 'text-amber-800 dark:text-amber-300',
      subtext: 'text-amber-600 dark:text-amber-400'
    },
    slate: {
      bg: 'from-slate-50 to-slate-100 dark:from-slate-700/50 dark:to-slate-600/50',
      hover: 'hover:from-slate-100 hover:to-slate-200 dark:hover:from-slate-600/60 dark:hover:to-slate-500/60',
      border: 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500',
      iconBg: 'from-slate-500 to-slate-600',
      text: 'text-slate-800 dark:text-slate-300',
      subtext: 'text-slate-600 dark:text-slate-400'
    }
  };

  const colors = colorMap[colorClass];

  // Disabled/grayed styling
  const disabledStyles = disabled ? {
    bg: 'from-slate-100 to-slate-200 dark:from-slate-800/50 dark:to-slate-700/50',
    hover: '',
    border: 'border-slate-200 dark:border-slate-600/40',
    iconBg: 'from-slate-400 to-slate-500',
    text: 'text-slate-500 dark:text-slate-500',
    subtext: 'text-slate-400 dark:text-slate-600'
  } : colors;

  return (
    <button
      onClick={() => {
        if (disabled) return;
        const element = document.querySelector('[data-curated-products]');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }}
      disabled={disabled}
      className={`group relative p-3 bg-gradient-to-br border rounded-xl transition-all duration-300 shadow-sm ${disabledStyles.bg} ${!disabled ? disabledStyles.hover : ''} ${disabledStyles.border} ${disabled ? 'cursor-not-allowed grayscale-[30%]' : 'cursor-pointer hover:shadow-md'}`}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 bg-gradient-to-br ${disabledStyles.iconBg} rounded-lg flex items-center justify-center shadow-sm ${!disabled ? 'group-hover:shadow-md group-hover:scale-110' : ''} transition-all duration-300`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className={`font-semibold text-xs truncate ${disabledStyles.text}`}>{label}</div>
          <div className={`text-xs font-medium ${disabledStyles.subtext}`}>
            {count} item{count > 1 ? 's' : ''}
          </div>
        </div>
        {disabled && (
          <Lock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
        )}
      </div>
    </button>
  );
};

export default DataProductDetailsPage;

