import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, ChevronDown, 
  Database, Users, Shield
} from 'lucide-react';
import { themeClasses, bg, text } from '../theme';
import { businessDomains, corporateFunctions } from '../data/categories';
import { useCategoryCounts, getCategoryCount } from '../hooks/useCategoryCounts';
import { GenieSearchBar, SearchMode } from '../components/common/GenieSearchBar';
import { CategoryCard } from '../components/common/CategoryCard';

// Merge all categories
const allCategories = [...businessDomains, ...corporateFunctions];

// Home Search Bar - Wrapper around GenieSearchBar for HomePage
const HomeSearchBar = () => {
  const navigate = useNavigate();

  const handleSubmit = (query: string, mode: SearchMode) => {
    // Redirect to marketplace with query and search mode
    navigate(`/marketplace?q=${encodeURIComponent(query)}&mode=${mode}`);
  };

  return (
    <GenieSearchBar
      onSubmit={handleSubmit}
      placeholder="Search ENGIE data products by keywords..."
      variant="chat"
    />
  );
};

// Stat Item Component
const StatItem = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="flex items-center space-x-3">
    <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center">
      <Icon className="w-5 h-5 text-white/80" />
    </div>
    <div>
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-xs text-white/60">{label}</div>
    </div>
  </div>
);

// Scroll indicator component
const ScrollIndicator = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-white/50 hover:text-white/80 transition-colors cursor-pointer group"
  >
    <span className="text-xs font-medium">Browse categories</span>
    <ChevronDown className="w-5 h-5 animate-bounce" />
  </button>
);

const HomePage = () => {
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Fetch category counts from API with caching
  const { counts: categoryCounts, total: totalDataproducts, loading: countsLoading } = useCategoryCounts();

  // Stats - derive from API data
  const totalProviders = Object.keys(categoryCounts).length > 0 ? Math.min(Object.keys(categoryCounts).length, 12) : 8;
  const avgQuality = 94; // This could be fetched from analytics endpoint if needed

  const scrollToCategories = () => {
    categoriesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={themeClasses("min-h-screen", bg.page)}>
      {/* Hero Section - Full viewport height */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] dark:from-[#0a1929] dark:via-[#0d3d56] dark:to-[#134e4a] min-h-screen">
        {/* Animated background patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.2)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.15)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(35,210,181,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_top_right,rgba(0,170,255,0.25)_0%,transparent_50%)]"></div>
        
        {/* Floating orbs animation */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10 px-6 lg:px-8 py-12">
          <div className="text-center max-w-4xl mx-auto">
            {/* AI Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="text-sm font-semibold text-white/90">ENGIE Intelligence</span>
            </div>
            
            {/* Main Heading - Single line */}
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
            
            {/* Short description */}
            <p className="max-w-xl mx-auto text-lg text-white/70 mb-8">
              Discover Premium ENGIE Intelligence at a glance
            </p>
            
            {/* Genie Search Bar */}
            <HomeSearchBar />
            
            {/* Stats row - Elegant display */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              <StatItem icon={Database} value={countsLoading ? "-" : `${totalDataproducts}+`} label="Data Products" />
              <div className="hidden sm:block w-px h-10 bg-white/20"></div>
              <StatItem icon={Users} value={countsLoading ? "-" : `${totalProviders}`} label="Providers" />
              <div className="hidden sm:block w-px h-10 bg-white/20"></div>
              <StatItem icon={Shield} value={`${allCategories.length}`} label="Domains" />
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <ScrollIndicator onClick={scrollToCategories} />
      </div>

      {/* Categories Section - Full viewport height */}
      <div 
        ref={categoriesRef} 
        className={themeClasses(
          "relative flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12",
          "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800"
        )}
        style={{ minHeight: '100vh' }}
      >
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,170,255,0.03)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(0,170,255,0.05)_0%,transparent_50%)]"></div>
        
        <div className="relative z-10 mx-auto w-full">
          {/* Section Header */}
          <div className="text-center mb-8">
            <h2 className={themeClasses("text-3xl lg:text-4xl font-bold mb-3", text.dashboard.title)}>
              Explore by Domain
            </h2>
            <p className={themeClasses("text-lg max-w-2xl mx-auto", text.dashboard.datasetSubtitle)}>
              {allCategories.length} Business & Corporate Domains across ENGIE's data ecosystem
            </p>
          </div>
          
          {/* Categories Grid - 4 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
            {allCategories.map((category, index) => (
              <CategoryCard 
                key={category.urlCategory} 
                category={category} 
                count={getCategoryCount(categoryCounts, category.enumValue)}
                index={index}
                showDescription={false}
                isLoading={countsLoading}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
