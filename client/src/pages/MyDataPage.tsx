import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useACL } from '../hooks/useACL';
import { useDatasets } from '../hooks/useDatasets';
import { 
  Database, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Shield,
  Check,
  X,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import DatasetCard from '../components/datasets/DatasetCard';
import { GenieSearchBar, SearchMode } from '../components/common/GenieSearchBar';
import { formatDate } from '../utils/formatters';
import { themeClasses, bg, text } from '../theme';
import { Dataset, DatasetCategory } from '../types/dataset';

interface AccessRequest {
  id: string;
  datasetId: string;
  datasetTitle: string;
  requesterName: string;
  requesterEmail: string;
  requesterOrganization: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  message?: string;
}

interface Notification {
  message: string;
  type: 'success' | 'error';
  visible: boolean;
}

// Stat Item Component - Same as HomePage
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

// My Data Search Bar - Wrapper around GenieSearchBar (same as HomePage)
const MyDataSearchBar = () => {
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

const MyDataPage = () => {
  const { user } = useUser();
  const { subscriptions, loading: aclLoading } = useACL();
  const { datasets: allDatasets, loading: datasetsLoading } = useDatasets({ page: 1, limit: 100 });
  
  const [activeTab, setActiveTab] = useState<'accessed' | 'owned' | 'requests'>('accessed');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<Notification>({
    message: '',
    type: 'success',
    visible: false
  });
  const [updatedRequests, setUpdatedRequests] = useState<Set<string>>(new Set());

  // Filter datasets based on user's ACL subscriptions
  const accessedDatasets: Dataset[] = allDatasets
    .filter((dp: any) => subscriptions.has(dp.dpIdentifier || ''))
    .map((dp: any) => ({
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
    }));

  // Owned datasets - feature not developed yet, show empty
  const ownedDatasets: Dataset[] = [];

  // Mock access requests data - will be replaced with backend API
  const [accessRequests] = useState<AccessRequest[]>([]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type, visible: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleApproveRequest = (requestId: string) => {
    const request = accessRequests.find(r => r.id === requestId);
    setUpdatedRequests(prev => new Set(prev).add(requestId));
    setTimeout(() => {
      setUpdatedRequests(prev => {
        const newSet = new Set(prev);
        newSet.delete(requestId);
        return newSet;
      });
    }, 2000);
    
    showNotification(
      `Access request from ${request?.requesterName} has been approved!`,
      'success'
    );
    console.log('Approved request:', requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    const request = accessRequests.find(r => r.id === requestId);
    setUpdatedRequests(prev => new Set(prev).add(requestId));
    setTimeout(() => {
      setUpdatedRequests(prev => {
        const newSet = new Set(prev);
        newSet.delete(requestId);
        return newSet;
      });
    }, 2000);
    
    showNotification(
      `Access request from ${request?.requesterName} has been rejected.`,
      'success'
    );
    console.log('Rejected request:', requestId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-warning-100 dark:bg-amber-900/30 text-warning-800 dark:text-amber-300';
      case 'approved': return 'bg-success-100 dark:bg-emerald-900/30 text-success-800 dark:text-emerald-300';
      case 'rejected': return 'bg-error-100 dark:bg-red-900/30 text-error-800 dark:text-red-300';
      default: return 'bg-neutral-100 dark:bg-slate-700/30 text-neutral-800 dark:text-slate-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const currentDatasets = activeTab === 'accessed' ? accessedDatasets : ownedDatasets;
  const filteredDatasets = currentDatasets.filter(dataset =>
    dataset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dataset.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRequests = accessRequests.filter(request =>
    request.datasetTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    request.requesterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    request.requesterOrganization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingRequestsCount = accessRequests.filter(r => r.status === 'pending').length;
  const loading = aclLoading || datasetsLoading;

  return (
    <div className={themeClasses(
      "min-h-screen animate-fade-in",
      bg.page
    )}>
      {/* Enhanced Notification System */}
      {notification.visible && (
        <div className={themeClasses(
          "fixed top-4 right-4 z-50 max-w-sm w-full border rounded-xl p-4 shadow-2xl animate-slide-in-right",
          notification.type === 'success' 
            ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200' 
            : 'bg-crimson-50 dark:bg-red-900/30 border-crimson-200 dark:border-red-700 text-crimson-800 dark:text-red-200'
        )}>
          <div className="flex items-center">
            {notification.type === 'success' ? (
              <CheckCircle className="w-5 h-5 mr-3 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 mr-3 text-crimson-600 dark:text-red-400" />
            )}
            <p className="text-sm font-semibold">{notification.message}</p>
          </div>
        </div>
      )}

      {/* Hero Section - Same as MarketplacePage but with Welcome message */}
      <div className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] dark:from-[#0a1929] dark:via-[#0d3d56] dark:to-[#134e4a]">
        {/* Animated background patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.2)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.15)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(35,210,181,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_top_right,rgba(0,170,255,0.25)_0%,transparent_50%)]"></div>
        
        {/* Floating orbs animation */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10 px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* AI Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="text-sm font-semibold text-white/90">My Data Products</span>
            </div>
            
            {/* Main Heading - Welcome with username */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white">
              Welcome,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-white via-[#a5f3fc] to-[#23D2B5] bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '3s' }}>
                  {user?.name || 'User'}
                </span>
                {/* Elegant underline decoration */}
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#00AAFF] via-[#23D2B5] to-transparent rounded-full opacity-80"></span>
                {/* Subtle glow */}
                <span className="absolute -inset-2 bg-gradient-to-r from-[#00AAFF]/20 to-[#23D2B5]/20 blur-xl rounded-lg -z-10"></span>
              </span>
            </h1>
            
            {/* Description */}
            <p className="max-w-xl mx-auto text-lg text-white/70 mb-8">
              Manage your data products subscriptions and access requests
            </p>
            
            {/* Genie Search Bar - Same as HomePage */}
            <MyDataSearchBar />
            
            {/* Stats row - Same format as HomePage */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              <StatItem icon={Shield} value={loading ? '...' : `${accessedDatasets.length}`} label="Accessed Products" />
              <div className="hidden sm:block w-px h-10 bg-white/20"></div>
              <StatItem icon={Database} value={`${ownedDatasets.length}`} label="Owned Products" />
              <div className="hidden sm:block w-px h-10 bg-white/20"></div>
              <StatItem icon={Clock} value={`${pendingRequestsCount}`} label="Pending Requests" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-6 lg:px-8 py-8">
        {/* Enhanced Tabbed Interface */}
        <div className={themeClasses(
          "rounded-2xl shadow-card border overflow-hidden",
          bg.dashboard.elegantCard,
          bg.dashboard.beautifulBorder
        )}>
          {/* Tab Navigation */}
          <div className={themeClasses(
            "border-b",
            "border-slate-200 dark:border-slate-600"
          )}>
            <div className="flex space-x-8 px-6">
              {[
                { id: 'accessed', label: `Accessed Data Products (${accessedDatasets.length})` },
                { id: 'owned', label: `Owned Data Products (${ownedDatasets.length})` },
                { id: 'requests', label: `Access Requests (${pendingRequestsCount})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'accessed' | 'owned' | 'requests')}
                  className={themeClasses(
                    "py-4 px-2 border-b-2 font-medium text-sm transition-colors",
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-500'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Loading State */}
            {loading && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <h3 className={themeClasses("text-lg font-medium mb-2", text.dashboard.datasetTitle)}>
                  Loading your data products...
                </h3>
              </div>
            )}

            {/* Accessed/Owned Datasets View */}
            {!loading && (activeTab === 'accessed' || activeTab === 'owned') && (
              <>
                {filteredDatasets.length === 0 ? (
                  <div className="text-center py-16">
                    <div className={themeClasses(
                      "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6",
                      "bg-slate-100 dark:bg-slate-700"
                    )}>
                      <Database className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                    </div>
                    <h3 className={themeClasses(
                      "text-lg font-medium mb-2",
                      text.dashboard.datasetTitle
                    )}>
                      {activeTab === 'accessed' ? 'No Accessed Data Products' : 'No Owned Data Products'}
                    </h3>
                    <p className={themeClasses(
                      "mb-6",
                      text.dashboard.datasetMuted
                    )}>
                      {activeTab === 'accessed' 
                        ? 'Subscribe to data products from the marketplace to see them here'
                        : 'This feature is coming soon - you will be able to publish your own data products'
                      }
                    </p>
                    {activeTab === 'accessed' && (
                      <Link 
                        to="/marketplace"
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Browse Marketplace
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDatasets.map((dataset) => (
                      <div key={dataset.id} className="transform hover:scale-105 transition-transform duration-300">
                        <DatasetCard dataset={dataset} />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Access Requests Management */}
            {!loading && activeTab === 'requests' && (
              <>
                {filteredRequests.length === 0 ? (
                  <div className="text-center py-16">
                    <div className={themeClasses(
                      "w-20 h-20 bg-gradient-to-br rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg",
                      "from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30"
                    )}>
                      <Users className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className={themeClasses(
                      "text-xl font-bold mb-3",
                      text.dashboard.datasetTitle
                    )}>No Access Requests</h3>
                    <p className={themeClasses(
                      "max-w-md mx-auto",
                      text.dashboard.datasetMuted
                    )}>
                      Access requests for your data products will appear here when you become a data provider.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredRequests.map((request) => (
                      <div
                        key={request.id}
                        className={themeClasses(
                          "group relative border rounded-xl p-4 transition-all duration-300 hover:shadow-lg",
                          "bg-white dark:bg-slate-800",
                          "hover:border-blue-300 dark:hover:border-blue-500",
                          "dark:shadow-white/10 dark:hover:shadow-white/20",
                          updatedRequests.has(request.id)
                            ? 'border-emerald-300 dark:border-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/20 shadow-lg'
                            : 'border-slate-200 dark:border-slate-600',
                          request.status === 'pending' ? 'border-l-4 border-l-amber-400 dark:border-l-amber-500' : ''
                        )}
                      >
                        {/* Compact Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-3 flex-1 min-w-0">
                            {/* Status Icon */}
                            <div className={themeClasses(
                              "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm",
                              request.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30' :
                              request.status === 'approved' ? 'bg-emerald-100 dark:bg-emerald-900/30' :
                              'bg-red-100 dark:bg-red-900/30'
                            )}>
                              {getStatusIcon(request.status)}
                            </div>
                            
                            {/* Request Info */}
                            <div className="flex-1 min-w-0">
                              <Link
                                to={`/datasets/${request.datasetId}`}
                                className={themeClasses(
                                  "block font-semibold transition-colors truncate mb-1",
                                  text.dashboard.datasetTitle,
                                  "hover:text-blue-600 dark:hover:text-blue-400"
                                )}
                              >
                                {request.datasetTitle}
                              </Link>
                              <div className={themeClasses(
                                "flex items-center space-x-3 text-sm",
                                text.dashboard.datasetMuted
                              )}>
                                <span className="font-medium">{request.requesterName}</span>
                                <span className="text-slate-400 dark:text-slate-500">•</span>
                                <span>{request.requesterOrganization}</span>
                                <span className="text-slate-400 dark:text-slate-500">•</span>
                                <span>{formatDate(request.requestDate)}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Status Badge */}
                          <div className="flex items-center space-x-2 flex-shrink-0">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center ${getStatusColor(request.status)}`}>
                              <span className="capitalize">{request.status}</span>
                            </span>
                            {updatedRequests.has(request.id) && (
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full animate-pulse">
                                Updated!
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Compact Message */}
                        {request.message && (
                          <div className={themeClasses(
                            "rounded-lg p-3 mb-3",
                            "bg-slate-50 dark:bg-slate-700/50"
                          )}>
                            <p className={themeClasses(
                              "text-sm line-clamp-2",
                              "text-slate-700 dark:text-slate-300"
                            )}>{request.message}</p>
                          </div>
                        )}
                        
                        {/* Action Buttons */}
                        {request.status === 'pending' && (
                          <div className="flex items-center justify-between">
                            <div className={themeClasses(
                              "text-xs",
                              text.dashboard.datasetMuted
                            )}>
                              Awaiting your decision
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleApproveRequest(request.id)}
                                className="group/btn relative overflow-hidden px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 shadow-lg hover:shadow-xl"
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                                <Check className="w-4 h-4 relative z-10 group-hover/btn:animate-pulse" />
                                <span className="text-sm font-medium relative z-10">Approve</span>
                              </button>
                              <button
                                onClick={() => handleRejectRequest(request.id)}
                                className="group/btn relative overflow-hidden px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 shadow-lg hover:shadow-xl"
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                                <X className="w-4 h-4 relative z-10 group-hover/btn:animate-pulse" />
                                <span className="text-sm font-medium relative z-10">Reject</span>
                              </button>
                            </div>
                          </div>
                        )}
                        
                        {/* Approved/Rejected State */}
                        {request.status !== 'pending' && (
                          <div className="flex items-center justify-between text-sm">
                            <div className={themeClasses(
                              "flex items-center space-x-2",
                              request.status === 'approved' 
                                ? 'text-emerald-600 dark:text-emerald-400' 
                                : 'text-red-600 dark:text-red-400'
                            )}>
                              {getStatusIcon(request.status)}
                              <span className="font-medium">
                                {request.status === 'approved' ? 'Access granted' : 'Request declined'}
                              </span>
                            </div>
                            <div className={themeClasses(
                              text.dashboard.datasetMuted
                            )}>
                              {formatDate(request.requestDate)}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyDataPage;
