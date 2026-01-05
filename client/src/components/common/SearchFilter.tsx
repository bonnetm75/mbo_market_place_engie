import { useState, useRef, useEffect, useCallback } from 'react';
import { Search, Filter, X, Sparkles, Brain, TrendingUp, Zap, ChevronDown } from 'lucide-react';
import { DatasetCategory, DataFrequency } from '../../types/dataset';
import { themeClasses } from '../../theme/utils';

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilter: (filters: SearchFilters) => void;
  initialQuery?: string;
}

export interface SearchFilters {
  categories: DatasetCategory[];
  frequencies: DataFrequency[];
  minRating?: number;
  verified?: boolean;
}

export const SearchFilter = ({ onSearch, onFilter, initialQuery = '' }: SearchFilterProps) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    categories: [],
    frequencies: []
  });

  const filterRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  // AI-powered search suggestions
  const aiSuggestions = [
    {
      query: 'renewable energy production trends',
      type: 'trending',
      icon: TrendingUp,
      description: 'AI-detected trending search'
    },
    {
      query: 'grid load balancing Europe',
      type: 'intelligence',
      icon: Brain,
      description: 'AI intelligence recommendation'
    },
    {
      query: 'carbon footprint analytics',
      type: 'popular',
      icon: Sparkles,
      description: 'Popular among professionals'
    },
    {
      query: 'energy market price forecasting',
      type: 'ai',
      icon: Zap,
      description: 'AI-powered insights available'
    },
    {
      query: 'smart meter consumption patterns',
      type: 'trending',
      icon: TrendingUp,
      description: 'Trending in energy intelligence'
    }
  ];

  // Category display mapping for ENGIE Data Domains with dark mode support
  const categoryDisplayMap: Record<DatasetCategory, { label: string; color: string }> = {
    [DatasetCategory.CUSTOMER_CONSUMPTION]: { label: 'Customer & Consumption', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
    [DatasetCategory.ENERGY_BALANCING]: { label: 'Energy Balancing', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
    [DatasetCategory.ENERGY_TRADING]: { label: 'Energy Trading', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' },
    [DatasetCategory.CLIMATE_DECARBONIZATION]: { label: 'Climate & Decarbonization', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' },
    [DatasetCategory.ELECTRICITY_GENERATION]: { label: 'Electricity Generation', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
    [DatasetCategory.GAS_POWER_NETWORKS]: { label: 'Gas & Power Networks', color: 'bg-slate-100 text-slate-700 dark:bg-slate-700/30 dark:text-slate-300' },
    [DatasetCategory.DECENTRALIZED_ENERGY]: { label: 'Decentralized Energy', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' },
    [DatasetCategory.MOBILITY_EV]: { label: 'Mobility & EV', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300' },
    [DatasetCategory.BUSINESS_CONSTRUCTION]: { label: 'Business Development', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300' },
    [DatasetCategory.FINANCE]: { label: 'Finance', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' },
    [DatasetCategory.PROCUREMENT]: { label: 'Procurement', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
    [DatasetCategory.LEGAL]: { label: 'Legal', color: 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-300' },
    [DatasetCategory.HUMAN_RESOURCES]: { label: 'Human Resources', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300' },
    [DatasetCategory.HEALTH_SAFETY]: { label: 'Health & Safety', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' },
    [DatasetCategory.INFORMATION_TECHNOLOGY]: { label: 'IT', color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300' },
    [DatasetCategory.STRATEGY_INNOVATION]: { label: 'Strategy & Innovation', color: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300' },
  };

  // Debounced search with AI enhancement
  const debouncedSearch = useCallback((query: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      if (query.trim()) {
        setIsSearching(true);
        setTimeout(() => {
          onSearch(query);
          setIsSearching(false);
        }, 500); // Simulate AI processing
      } else {
        onSearch(query);
      }
    }, 800);
  }, [onSearch]);

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [searchQuery, debouncedSearch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setShowFilters(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearch(searchQuery);
  };

  const handleFilterChange = <T extends keyof SearchFilters>(
    filterType: T, 
    value: SearchFilters[T]
  ) => {
    const updatedFilters = { ...filters, [filterType]: value };
    setFilters(updatedFilters);
    onFilter(updatedFilters);
  };

  const toggleCategory = (category: DatasetCategory) => {
    const updatedCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
      
    handleFilterChange('categories', updatedCategories);
  };

  const toggleFrequency = (frequency: DataFrequency) => {
    const updatedFrequencies = filters.frequencies.includes(frequency)
      ? filters.frequencies.filter(f => f !== frequency)
      : [...filters.frequencies, frequency];
      
    handleFilterChange('frequencies', updatedFrequencies);
  };

  return (
    <div className="w-full space-y-4">
      {/* Enhanced AI Search Interface */}
      <div className="relative" ref={searchRef}>
        <form onSubmit={handleSearch} className="relative">
          <div className={themeClasses(
            "flex rounded-xl shadow-card overflow-hidden border transition-all duration-300",
            "border-slate-200 dark:border-slate-600",
            "bg-white dark:bg-slate-700",
            "focus-within:shadow-engie dark:focus-within:shadow-white/20"
          )}>
            {/* Search Input */}
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className={`h-5 w-5 transition-colors ${isSearching ? 'text-blue-600' : 'text-slate-400'}`} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className={themeClasses(
                  "block w-full pl-12 pr-16 py-4 bg-transparent border-0 focus:outline-none focus:ring-0 text-base",
                  "placeholder:text-slate-400 dark:placeholder:text-slate-500",
                  "text-navy-800 dark:text-white"
                )}
                placeholder="Search energy intelligence datasets with AI..."
              />
              
              {/* Loading/Clear Button */}
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center space-x-2">
                {isSearching && (
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                )}
                {searchQuery && !isSearching && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setShowSuggestions(false);
                    }}
                    className={themeClasses(
                      "transition-colors",
                      "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
                    )}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <Brain className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            
            {/* Enhanced Filter Button */}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={themeClasses(
                "px-6 py-4 border-l flex items-center transition-all duration-200 group",
                "bg-slate-50 dark:bg-slate-600",
                "text-slate-700 dark:text-slate-300",
                "hover:bg-blue-50 dark:hover:bg-slate-500",
                "hover:text-blue-700 dark:hover:text-blue-400",
                "border-slate-200 dark:border-slate-600"
              )}
            >
              <Filter className="h-5 w-5 mr-2 group-hover:text-blue-600" />
              <span className="hidden sm:inline font-medium">Intelligence Filters</span>
              <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              {(filters.categories.length > 0 || filters.frequencies.length > 0) && (
                <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white animate-pulse">
                  {filters.categories.length + filters.frequencies.length}
                </span>
              )}
            </button>
          </div>
        </form>

        {/* AI Suggestions Dropdown */}
        {showSuggestions && searchQuery.length === 0 && (
          <div className={themeClasses(
            "absolute z-20 mt-2 w-full rounded-xl shadow-engie-lg border animate-fade-in",
            "bg-white dark:bg-slate-800",
            "border-slate-200 dark:border-slate-600",
            "shadow-engie-lg dark:shadow-white/20"
          )}>
            <div className="p-4">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <h4 className={themeClasses(
                  "text-sm font-semibold",
                  "text-navy-800 dark:text-white"
                )}>AI-Powered Search Suggestions</h4>
              </div>
              
              <div className="space-y-2">
                {aiSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSearchQuery(suggestion.query);
                      setShowSuggestions(false);
                      onSearch(suggestion.query);
                    }}
                    className={themeClasses(
                      "w-full flex items-center space-x-3 p-3 rounded-lg transition-colors group text-left",
                      "hover:bg-slate-50 dark:hover:bg-slate-700"
                    )}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      suggestion.type === 'trending' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      suggestion.type === 'intelligence' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                      suggestion.type === 'ai' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                    }`}>
                      <suggestion.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className={themeClasses(
                        "text-sm font-medium transition-colors",
                        "text-navy-800 dark:text-white",
                        "group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      )}>
                        {suggestion.query}
                      </p>
                      <p className={themeClasses(
                        "text-xs",
                        "text-slate-500 dark:text-slate-400"
                      )}>{suggestion.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Filters Panel */}
      {showFilters && (
        <div 
          ref={filterRef}
          className={themeClasses(
            "rounded-xl shadow-engie border p-6 animate-slide-up",
            "bg-white dark:bg-slate-800",
            "border-slate-200 dark:border-slate-600",
            "shadow-engie dark:shadow-white/20"
          )}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h3 className={themeClasses(
                "text-lg font-semibold",
                "text-navy-800 dark:text-white"
              )}>Energy Intelligence Filters</h3>
            </div>
            <button
              onClick={() => setShowFilters(false)}
              className={themeClasses(
                "transition-colors",
                "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
              )}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Enhanced Category Filters */}
            <div>
              <h4 className={themeClasses(
                "font-semibold mb-4 flex items-center",
                "text-navy-800 dark:text-white"
              )}>
                <Sparkles className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                Intelligence Categories
              </h4>
              <div className="space-y-3">
                {Object.values(DatasetCategory).map((category) => {
                  const categoryDisplay = categoryDisplayMap[category] || { label: category, color: 'bg-slate-100 text-slate-700 dark:bg-slate-700/30 dark:text-slate-300' };
                  return (
                    <label key={category} className="flex items-center group cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 h-4 w-4 transition-colors dark:bg-slate-700"
                      />
                      <span className={`ml-3 text-sm font-medium px-3 py-1 rounded-full transition-colors ${
                        filters.categories.includes(category) 
                          ? categoryDisplay.color 
                          : 'text-slate-600 dark:text-slate-300 group-hover:bg-slate-100 dark:group-hover:bg-slate-700'
                      }`}>
                        {categoryDisplay.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            {/* Enhanced Frequency Filters */}
            <div>
              <h4 className={themeClasses(
                "font-semibold mb-4 flex items-center",
                "text-navy-800 dark:text-white"
              )}>
                <TrendingUp className="h-4 w-4 mr-2 text-emerald-600 dark:text-emerald-400" />
                Update Frequency
              </h4>
              <div className="space-y-3">
                {Object.values(DataFrequency).map((frequency) => (
                  <label key={frequency} className="flex items-center group cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.frequencies.includes(frequency)}
                      onChange={() => toggleFrequency(frequency)}
                      className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 h-4 w-4 dark:bg-slate-700"
                    />
                    <span className={`ml-3 text-sm font-medium px-3 py-1 rounded-full transition-colors ${
                      filters.frequencies.includes(frequency) 
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' 
                        : 'text-slate-600 dark:text-slate-300 group-hover:bg-slate-100 dark:group-hover:bg-slate-700'
                    }`}>
                      {frequency}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          {/* Enhanced Action Buttons */}
          <div className={themeClasses(
            "mt-8 pt-6 border-t flex justify-between items-center",
            "border-slate-200 dark:border-slate-600"
          )}>
            <button
              type="button"
              onClick={() => {
                setFilters({ categories: [], frequencies: [] });
                onFilter({ categories: [], frequencies: [] });
              }}
              className={themeClasses(
                "text-sm font-medium transition-colors",
                "text-slate-600 dark:text-slate-400",
                "hover:text-navy-800 dark:hover:text-white"
              )}
            >
              Clear all intelligence filters
            </button>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="btn-outline-engie text-sm px-4 py-2"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onFilter(filters);
                  setShowFilters(false);
                }}
                className="btn-engie text-sm px-4 py-2"
              >
                Apply Intelligence Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {(filters.categories.length > 0 || filters.frequencies.length > 0) && (
        <div className="flex flex-wrap gap-2">
          {filters.categories.map((category) => {
            const categoryDisplay = categoryDisplayMap[category] || { label: category, color: 'bg-slate-100 text-slate-700' };
            return (
              <span
                key={category}
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${categoryDisplay.color} animate-scale-in`}
              >
                {categoryDisplay.label}
                <button
                  onClick={() => toggleCategory(category)}
                  className="ml-2 hover:text-current transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
          {filters.frequencies.map((frequency) => (
            <span
              key={frequency}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 animate-scale-in"
            >
              {frequency}
              <button
                onClick={() => toggleFrequency(frequency)}
                className="ml-2 hover:text-current transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;