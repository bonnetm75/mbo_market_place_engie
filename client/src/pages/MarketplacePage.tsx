import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Search, Sparkles, Brain, TrendingUp, Filter
} from 'lucide-react';
import DatasetCard from '../components/datasets/DatasetCard';
import { SearchFilters } from '../components/common/SearchFilter';
import { MarketplaceGridSkeleton, SkeletonStyles } from '../components/common/SkeletonLoaders';
import { GenieSearchBar, SearchMode } from '../components/common/GenieSearchBar';
import { ChainOfThought } from '../components/common/ChainOfThought';
import { CategoryCard } from '../components/common/CategoryCard';
import { Dataset, DatasetCategory, DataProductCategory, DataFrequency } from '../types/dataset';
import { useDatasets, useDatasetSearch } from '../hooks/useDatasets';
import { useStreamingSearch } from '../hooks/useStreamingSearch';
import { useCategoryCounts, getCategoryCount } from '../hooks/useCategoryCounts';
import { themeClasses, bg, text } from '../theme';
import { allCategories, getCategoryByUrl, getCategoryDisplayName } from '../data/categories';

const MarketplacePage = () => {
  // Fetch category counts from API with caching
  const { counts: categoryCounts, loading: countsLoading } = useCategoryCounts();
  const location = useLocation();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState(''); // Separate input state for typing indicator
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({
    categories: [],
    frequencies: []
  });
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [searchModeType, setSearchModeType] = useState<SearchMode>('classic');

  // Category for API calls - uses display-friendly name directly
  const selectedCategory = activeFilters.categories[0];

  // Use hooks for API calls - fetch all datasets ONLY once on initial load
  const { 
    datasets: allDatasets, 
    loading: datasetsLoading, 
    error: datasetsError,
    refetch: refetchDatasets,
    isUsingMockData: datasetsUsingMock
  } = useDatasets({ 
    page: 1, 
    limit: 100, 
    enabled: !initialLoadComplete // Only fetch once on mount
  });

  // Classic search hook (for keyword search)
  const {
    datasets: classicSearchResults,
    loading: classicSearchLoading,
    error: classicSearchError,
    search: classicSearch,
    isUsingMockData: searchUsingMock
  } = useDatasetSearch({
    query: '',
    enabled: false
  });
  
  // Streaming search hook (for semantic/AI search)
  const {
    datasets: streamingResults,
    reasoningSteps,
    reportSummary,
    isLoading: streamingLoading,
    isFinal,
    error: streamingError,
    search: streamingSearch,
    cancel: cancelStreaming
  } = useStreamingSearch();
  
  // Combine results based on search mode
  const searchResults = searchModeType === 'semantic' ? streamingResults : classicSearchResults;
  const searchLoading = searchModeType === 'semantic' ? streamingLoading : classicSearchLoading;
  const searchError = searchModeType === 'semantic' ? streamingError : classicSearchError;
  
  // Determine if we're using mock data
  const isUsingMockData = isSearchMode ? searchUsingMock : datasetsUsingMock;

  // Mark initial load as complete once datasets are fetched
  useEffect(() => {
    if (allDatasets.length > 0 || datasetsError) {
      setInitialLoadComplete(true);
    }
  }, [allDatasets, datasetsError]);

  // Update state when URL changes
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const currentQuery = queryParams.get('q') || '';
    const urlCategory = queryParams.get('category') || '';
    const urlMode = queryParams.get('mode') as SearchMode || 'classic';
    
    // Get category from URL slug (kebab-case) and convert to display name
    const categoryItem = urlCategory ? getCategoryByUrl(urlCategory) : null;
    const categoryEnum = categoryItem?.enumValue || null;
    
    setSearchQuery(currentQuery);
    setSearchInput(currentQuery); // Sync input with URL query
    setActiveFilters({
      categories: categoryEnum ? [categoryEnum] : [],
      frequencies: []
    });
    setIsSearchMode(!!currentQuery);
    setSearchModeType(urlMode);
  }, [location.search]);

  // Separate effect for triggering search to avoid dependency issues
  useEffect(() => {
    if (isSearchMode && searchQuery) {
      // Debounce search to prevent excessive API calls
      const timeoutId = setTimeout(() => {
        if (searchModeType === 'semantic') {
          // Use streaming search for semantic mode
          streamingSearch(searchQuery, selectedCategory);
        } else {
          // Use classic search
          classicSearch(searchQuery, { category: selectedCategory });
        }
      }, 300);

      return () => {
        clearTimeout(timeoutId);
        if (searchModeType === 'semantic') {
          cancelStreaming();
        }
      };
    }
  }, [isSearchMode, searchQuery, selectedCategory, searchModeType, classicSearch, streamingSearch, cancelStreaming]);

  // Choose which datasets to display
  // Search is always done on the backend - use searchResults when in search mode
  const rawDatasets = isSearchMode ? searchResults : allDatasets;
  const loading = isSearchMode ? searchLoading : datasetsLoading;
  const error = isSearchMode ? searchError : datasetsError;

  // Scroll to category results section when category filter is applied
  useEffect(() => {
    if (activeFilters.categories.length > 0 && !loading) {
      const categoryResultsSection = document.getElementById('category-results-section');
      if (categoryResultsSection) {
        categoryResultsSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }
  }, [activeFilters.categories, loading]);


  // Convert backend data products to frontend format
  // Category is in UPPERCASE_SNAKE_CASE format (e.g., "CUSTOMER_CONSUMPTION")
  const convertedDatasets: Dataset[] = useMemo(() => rawDatasets.map((dp: any) => ({
    id: dp.id,
    dpIdentifier: dp.dpIdentifier,
    title: dp.title,
    category: dp.category as DatasetCategory,
    description: dp.description,
    valueProposition: dp.valueProposition,
    provider: {
      id: dp.provider?.id || '1',
      name: dp.provider?.name || 'Unknown Provider',
      businessOwner: dp.provider?.businessOwner,
      technicalOwner: dp.provider?.technicalOwner
    },
    frequency: dp.frequency || 'MONTHLY',
    lastUpdated: dp.lastUpdated || dp.last_updated || '',
    downloadCount: dp.downloadCount || 0,
    qualityScore: dp.qualityScore || dp.quality_score || 0,
    rating: dp.rating || 0,
    ratingsCount: dp.ratingsCount || 0,
    sampleAvailable: dp.sampleAvailable ?? false,
    sampleUrl: dp.sampleUrl,
    previewImage: dp.previewImage || dp.preview_image,
    tags: dp.tags || [],
    trending: dp.trending ?? false,
    consumerPersona: dp.consumerPersona || dp.consumer_persona,
    curatedProducts: dp.curatedProducts
  })), [rawDatasets]);

  // Convert ALL datasets (not just search results) for trending fallback
  const allConvertedDatasets: Dataset[] = useMemo(() => allDatasets.map((dp: any) => ({
    id: dp.id,
    dpIdentifier: dp.dpIdentifier,
    title: dp.title,
    category: dp.category as DatasetCategory,
    description: dp.description,
    valueProposition: dp.valueProposition,
    provider: {
      id: dp.provider?.id || '1',
      name: dp.provider?.name || 'Unknown Provider',
      businessOwner: dp.provider?.businessOwner,
      technicalOwner: dp.provider?.technicalOwner
    },
    frequency: dp.frequency || 'MONTHLY',
    lastUpdated: dp.lastUpdated || dp.last_updated || '',
    downloadCount: dp.downloadCount || 0,
    qualityScore: dp.qualityScore || dp.quality_score || 0,
    rating: dp.rating || 0,
    ratingsCount: dp.ratingsCount || 0,
    sampleAvailable: dp.sampleAvailable ?? false,
    sampleUrl: dp.sampleUrl,
    previewImage: dp.previewImage || dp.preview_image,
    tags: dp.tags || [],
    trending: dp.trending ?? false,
    consumerPersona: dp.consumerPersona || dp.consumer_persona,
    curatedProducts: dp.curatedProducts
  })), [allDatasets]);

  // Get trending datasets from ALL datasets (always available for fallback display)
  const trendingDatasets = useMemo(() => {
    return allConvertedDatasets.filter(dataset => dataset.trending).slice(0, 6);
  }, [allConvertedDatasets]);

  // Apply frontend filtering (category and frequency only - search is done on backend)
  const filteredDatasets = useMemo(() => {
    let filtered = [...convertedDatasets];
    
    // Apply category filter (only when not in search mode, as backend handles it)
    if (!isSearchMode && activeFilters.categories.length > 0) {
      filtered = filtered.filter(dataset => 
        activeFilters.categories.includes(dataset.category as DataProductCategory)
      );
    } else if (!isSearchMode) {
      // When no category filter and not searching, show only trending dataproducts
      filtered = filtered.filter(dataset => dataset.trending);
    }
    
    // Apply frequency filter
    if (activeFilters.frequencies.length > 0) {
      filtered = filtered.filter(dataset => 
        activeFilters.frequencies.includes(dataset.frequency as DataFrequency)
      );
    }
    
    return filtered;
  }, [convertedDatasets, activeFilters.categories, activeFilters.frequencies, isSearchMode]);

  const handleSearch = async (query: string, filters: SearchFilters) => {
    setSearchQuery(query);
    setActiveFilters(filters);
    
    // Update URL - convert display name to URL slug (kebab-case)
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (filters.categories.length > 0) {
      // Find the category item to get its urlCategory slug
      const categoryItem = allCategories.find(c => c.enumValue === filters.categories[0]);
      if (categoryItem) {
        params.set('category', categoryItem.urlCategory);
      }
    }
    if (searchModeType) params.set('mode', searchModeType);
    
    const newUrl = `${location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState({}, '', newUrl);

    // Perform search on backend if query exists
    if (query.trim()) {
      setIsSearchMode(true);
      // Search is triggered by useEffect when searchQuery changes
    } else {
      setIsSearchMode(false);
      refetchDatasets();
    }
  };

  return (
    <div className={themeClasses(
      "min-h-screen animate-fade-in",
      bg.page
    )}>
      <SkeletonStyles />
      {/* Hero Section - ENGIE Brand Gradient - Matching HomePage style */}
      <div className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] dark:from-[#0a1929] dark:via-[#0d3d56] dark:to-[#134e4a]">
        {/* Animated background patterns - Same as HomePage */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.2)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.15)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(35,210,181,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_top_right,rgba(0,170,255,0.25)_0%,transparent_50%)]"></div>
        
        {/* Floating orbs animation - Same as HomePage */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10 px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* AI Badge - Same style as HomePage */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="text-sm font-semibold text-white/90">ENGIE Intelligence</span>
            </div>
            
            {/* Main Heading - Same style as HomePage */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white">
              ENGIE Data{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-white via-[#a5f3fc] to-[#23D2B5] bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '3s' }}>
                  Marketplace
                </span>
                {/* Elegant underline decoration */}
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#00AAFF] via-[#23D2B5] to-transparent rounded-full opacity-80"></span>
                {/* Subtle glow */}
                <span className="absolute -inset-2 bg-gradient-to-r from-[#00AAFF]/20 to-[#23D2B5]/20 blur-xl rounded-lg -z-10"></span>
              </span>
            </h1>
            
            {/* Description - Same style as HomePage */}
            <p className="max-w-xl mx-auto text-lg text-white/70 mb-8">
              Discover Premium ENGIE Intelligence at a glance
            </p>
            
            {/* Genie Search Bar */}
            <GenieSearchBar
              value={searchInput}
              onChange={setSearchInput}
              onSubmit={(query, mode) => {
                setSearchModeType(mode);
                handleSearch(query, activeFilters);
              }}
              placeholder="Search ENGIE data products by keywords..."
              searchMode={searchModeType}
              onSearchModeChange={setSearchModeType}
              variant="search"
            />
          </div>
        </div>
      </div>

      {/* Chain of Thought - Show during semantic search loading (above skeleton) */}
      {isSearchMode && searchModeType === 'semantic' && (reasoningSteps.length > 0 || searchLoading) && (
        <div className="w-full px-6 lg:px-8 pt-8">
          <ChainOfThought
            steps={reasoningSteps}
            reportSummary={reportSummary || undefined}
            isLoading={searchLoading}
            isFinal={isFinal}
          />
        </div>
      )}

      {/* Loading State with Skeleton Loaders - Enhanced for Dark Mode */}
      {loading && (
        <div className="w-full px-6 lg:px-8 py-8">
          <div className="space-y-8">
            {/* Hero section skeleton */}
            <div className={themeClasses(
              "rounded-3xl p-8 text-center",
              bg.dashboard.elegantCard,
              bg.dashboard.beautifulBorder,
              bg.dashboard.cardShadow
            )}>
              <div className="animate-pulse space-y-4">
                <div className="h-8 bg-slate-200 dark:bg-slate-600 rounded-lg w-96 mx-auto"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-600 rounded w-80 mx-auto"></div>
                <div className="flex justify-center space-x-3 mt-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-3 h-3 bg-slate-200 dark:bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid skeleton */}
            <MarketplaceGridSkeleton count={9} />
          </div>
        </div>
      )}

      {/* Error State - Only show for actual API errors, not network errors */}
      {error && !isUsingMockData && (
        <div className="w-full px-6 lg:px-8 py-8">
          <div className={themeClasses(
            "rounded-2xl p-8 text-center border",
            bg.dashboard.elegantCard,
            bg.dashboard.beautifulBorder,
            bg.dashboard.cardShadow
          )}>
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h3 className={themeClasses("text-lg font-semibold mb-2", text.dashboard.title)}>Intelligence System Error</h3>
            <p className="text-red-600 dark:text-red-400 mb-6">Failed to load energy intelligence datasets: {error}</p>
            <button 
              onClick={() => {
                if (isSearchMode) {
                  searchModeType === 'semantic' 
                    ? streamingSearch(searchQuery, selectedCategory) 
                    : classicSearch(searchQuery, { category: selectedCategory });
                } else {
                  refetchDatasets();
                }
              }}
              className="btn-engie"
            >
              Retry Analysis
            </button>
          </div>
        </div>
      )}

      {!loading && !error && (
        <>


            {/* Trending Section - Show when no category filter (shows only trending dataproducts) */}
            {!activeFilters.categories.length && !isSearchMode && (
              <div className="w-full mb-6 px-6 lg:px-8 py-8">
                <div className="space-y-8">
                {/* Section Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <h2 className={themeClasses("text-3xl font-bold", text.dashboard.title)}>Trending in ENGIE</h2>
                      <p className={themeClasses("text-sm mt-1", text.dashboard.datasetMuted)}>
                        {filteredDatasets.length} trending data products
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trending Grid */}
                {filteredDatasets.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDatasets.map((dataset) => (
                      <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                        <DatasetCard dataset={dataset} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={themeClasses(
                    "rounded-2xl p-16 text-center border",
                    bg.dashboard.elegantCard,
                    bg.dashboard.beautifulBorder,
                    bg.dashboard.cardShadow
                  )}>
                    <TrendingUp className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className={themeClasses("text-xl font-bold mb-2", text.dashboard.title)}>No Trending Data Products</h3>
                    <p className={themeClasses("mb-6", text.dashboard.datasetMuted)}>Explore categories below to discover data products</p>
                  </div>
                )}
                </div>
              </div>
            )}

            {/* Search Results Section - Enhanced for Dark Mode */}
            {isSearchMode && searchQuery && (
              <div className="w-full mb-6 px-6 lg:px-8 py-8">
                <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <div>
                    <h2 className={themeClasses("text-3xl font-bold", text.dashboard.title)}>Search Results</h2>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-semibold">
                        {filteredDatasets.length} results
                      </span>
                      {searchModeType === 'semantic' && (
                        <span className="bg-gradient-to-r from-[#00AAFF] to-[#23D2B5] text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Brain className="w-3 h-3" />
                          Smart Search
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {filteredDatasets.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDatasets.map((dataset) => (
                      <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                        <DatasetCard dataset={dataset} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Empty State Message */}
                    <div className={themeClasses(
                      "rounded-2xl p-12 text-center border",
                      bg.dashboard.elegantCard,
                      bg.dashboard.beautifulBorder,
                      bg.dashboard.cardShadow
                    )}>
                      <Search className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                      <h3 className={themeClasses("text-xl font-bold mb-2", text.dashboard.title)}>No Results Found</h3>
                      <p className={themeClasses("mb-4", text.dashboard.datasetMuted)}>
                        We couldn't find any data products matching your search.
                        {trendingDatasets.length > 0 && (
                          <span className="block mt-2 text-emerald-600 dark:text-emerald-400 font-medium">
                            👇 But discover our trending data products below!
                          </span>
                        )}
                      </p>
                    </div>
                    
                    {/* Trending Call to Action */}
                    {trendingDatasets.length > 0 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-center space-x-3">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent"></div>
                          <div className="flex items-center space-x-2 px-4">
                            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <span className={themeClasses("font-semibold", text.dashboard.datasetSubtitle)}>
                              Trending Data Products
                            </span>
                          </div>
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent"></div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {trendingDatasets.slice(0, 3).map((dataset) => (
                            <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                              <DatasetCard dataset={dataset} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                </div>
              </div>
            )}

            {/* Category Results Section - Show when category filter is selected */}
            {activeFilters.categories.length > 0 && (
              <div id="category-results-section" className="w-full mb-6 px-6 lg:px-8 py-8">
                <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Filter className="w-6 h-6 text-purple-600" />
                    <div>
                      <h2 className="text-3xl font-bold text-navy-800">
                        {getCategoryDisplayName(activeFilters.categories[0])} Data Products
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Enhanced Search & Filter - Dark Mode Compatible */}
                {filteredDatasets.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDatasets.map((dataset) => (
                      <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                        <DatasetCard dataset={dataset} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Empty State Message */}
                    <div className={themeClasses(
                      "rounded-2xl p-12 text-center border",
                      bg.dashboard.elegantCard,
                      bg.dashboard.beautifulBorder,
                      bg.dashboard.cardShadow
                    )}>
                      <Filter className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                      <h3 className={themeClasses("text-xl font-bold mb-2", text.dashboard.title)}>No Data Products in this Category</h3>
                      <p className={themeClasses("mb-4", text.dashboard.datasetMuted)}>
                        There are no data products available in this category yet.
                        {trendingDatasets.length > 0 && (
                          <span className="block mt-2 text-emerald-600 dark:text-emerald-400 font-medium">
                            👇 But discover our trending data products below!
                          </span>
                        )}
                      </p>
                    </div>
                    
                    {/* Trending Call to Action */}
                    {trendingDatasets.length > 0 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-center space-x-3">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent"></div>
                          <div className="flex items-center space-x-2 px-4">
                            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <span className={themeClasses("font-semibold", text.dashboard.datasetSubtitle)}>
                              Trending Data Products
                            </span>
                          </div>
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent"></div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {trendingDatasets.slice(0, 3).map((dataset) => (
                            <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                              <DatasetCard dataset={dataset} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                </div>
              </div>
            )}

            {/* Category Discovery Section - Elegant Square Cards */}
            <div className={themeClasses(
              "w-full border-t px-4 sm:px-6 lg:px-8 pt-12 pb-12",
              "border-slate-200 dark:border-slate-700",
              "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800"
            )}>
              {/* Section Header */}
              <div className="text-center mb-8">
                <h2 className={themeClasses(
                  "text-2xl lg:text-3xl font-bold mb-2",
                  "text-navy-800 dark:text-white"
                )}>
                  {activeFilters.categories.length > 0 ? 'Explore Other Domains' : 'Explore by Domain'}
                </h2>
                <p className={themeClasses(
                  "text-base max-w-2xl mx-auto",
                  "text-slate-600 dark:text-slate-300"
                )}>
                  {allCategories.length} Business & Corporate Domains across ENGIE's data ecosystem
                </p>
              </div>

              {/* All Categories Grid - 4 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
                {allCategories.map((category, index) => {
                  const count = getCategoryCount(categoryCounts, category.enumValue);
                  return (
                    <CategoryCard 
                      key={category.urlCategory} 
                      category={category} 
                      count={count}
                      index={index}
                      showDescription={false}
                      isLoading={countsLoading}
                    />
                  );
                })}
              </div>
            </div>
          </>
        )}
    </div>
  );
};

export default MarketplacePage;