import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { 
  User, 
  Mail, 
  Building2, 
  Calendar, 
  Award, 
  Download, 
  Database, 
  TrendingUp,
  Edit3,
  Camera,
  Settings,
  BarChart3,
  Globe,
  Shield,
  Star,
  MapPin,
  Briefcase,
  CheckCircle,
  Activity,
  Eye,
  DollarSign
} from 'lucide-react';
import StatCard from '../components/common/StatCard';
import BarChart from '../components/charts/BarChart';
import { formatNumber } from '../utils/formatters';
import { themeClasses, bg, text } from '../theme';

const ProfilePage = () => {
  const { user } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  
  // Enhanced user statistics for energy industry
  const userStats = {
    datasetsPublished: 12,
    totalDownloads: 15847,
    totalRevenue: 45230,
    activeSubscriptions: 28,
    averageRating: 4.7,
    profileViews: 2341,
    globalReach: 45, // countries
    industryExperience: 8 // years
  };

  // Enhanced activity data with energy focus
  const monthlyDownloads = [
    { month: 'Jan', downloads: 1245 },
    { month: 'Feb', downloads: 1389 },
    { month: 'Mar', downloads: 1567 },
    { month: 'Apr', downloads: 1423 },
    { month: 'May', downloads: 1678 },
    { month: 'Jun', downloads: 1834 },
    { month: 'Jul', downloads: 1923 },
    { month: 'Aug', downloads: 2156 },
    { month: 'Sep', downloads: 2034 },
    { month: 'Oct', downloads: 2287 },
    { month: 'Nov', downloads: 2456 },
    { month: 'Dec', downloads: 2234 }
  ];

  const monthlyRevenue = [
    { month: 'Jan', revenue: 3250 },
    { month: 'Feb', revenue: 3680 },
    { month: 'Mar', revenue: 4120 },
    { month: 'Apr', revenue: 3890 },
    { month: 'May', revenue: 4350 },
    { month: 'Jun', revenue: 4780 },
    { month: 'Jul', revenue: 5120 },
    { month: 'Aug', revenue: 5650 },
    { month: 'Sep', revenue: 5340 },
    { month: 'Oct', revenue: 5890 },
    { month: 'Nov', revenue: 6230 },
    { month: 'Dec', revenue: 5980 }
  ];

  const recentActivity = [
    { action: 'Dataset "Global Grid Analytics Q4 2023" gained 15 new subscribers', time: '2 hours ago', type: 'download' },
    { action: 'Access request for "Building Revenue Optimization" from Lufthansa Group', time: '5 hours ago', type: 'request' },
    { action: 'Dataset "APAC Consumer Traffic Trends" received 5-star rating', time: '1 day ago', type: 'rating' },
    { action: 'Monthly performance report: +23% revenue growth', time: '2 days ago', type: 'report' },
    { action: 'Profile featured in ENGIE Data Intelligence spotlight', time: '3 days ago', type: 'view' }
  ];

  return (
    <div className={themeClasses(
      "min-h-screen bg-gradient-to-b",
      "from-slate-50 via-white to-blue-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900",
      bg.page
    )}>
      {/* Enhanced Professional Header Section - Dark Mode Compatible */}
      <div className="pl-8 pr-6 lg:pr-8 py-8">
        <div className={themeClasses(
          "rounded-3xl shadow-2xl overflow-hidden border",
          "bg-white dark:bg-slate-800 border-slate-200/50 dark:border-slate-600/50",
          "dark:shadow-white/10"
        )}>       
          {/* Enhanced Header Background */}
          <div className="relative h-28 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700">
            {/* Background Decorations */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-purple-600/95"></div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
            
            {/* Professional Badges */}
            <div className="absolute top-4 right-6 flex space-x-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/30 shadow-lg">
                <div className="flex items-center space-x-2 text-white">
                  <Award className="w-4 h-4" />
                  <span className="text-sm font-semibold">Energy Data Expert</span>
                </div>
              </div>
              <div className="bg-emerald-500/20 backdrop-blur-sm rounded-2xl px-3 py-2 border border-emerald-300/30">
                <div className="flex items-center space-x-1 text-emerald-100">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold">Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Profile Content */}
          <div className="px-8 pb-8 pt-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-6 lg:space-y-0">
              {/* Left Side - Enhanced Profile Info */}
              <div className="flex items-start space-x-8">
                {/* Enhanced Profile Picture */}
                <div className="relative flex-shrink-0 -mt-16">
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-28 h-28 rounded-3xl border-4 border-white shadow-2xl object-cover"
                    />
                  ) : (
                    <div className={themeClasses(
                      "w-28 h-28 rounded-3xl border-4 shadow-2xl bg-gradient-to-br flex items-center justify-center",
                      "border-white dark:border-slate-700",
                      "from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50"
                    )}>
                      <User className="w-14 h-14 text-blue-700 dark:text-blue-300" />
                    </div>
                  )}
                  
                  {/* Enhanced Verification Badge */}
                  <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full p-2 border-3 border-white shadow-xl">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="absolute -bottom-1 -left-1 bg-green-500 rounded-full p-1.5 border-2 border-white shadow-lg">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
                
                {/* Enhanced Profile Details */}
                <div className="pt-4 flex-1">
                  {/* Name and Rating Section */}
                  <div className="mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-3">
                      <h1 className={themeClasses(
                        "text-4xl font-bold tracking-tight",
                        text.dashboard.datasetTitle
                      )}>{user?.name}</h1>
                      <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < Math.floor(userStats.averageRating) ? 'text-amber-500 fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                          ))}
                        </div>
                        <span className={themeClasses(
                          "text-sm font-semibold px-2 py-1 rounded-full",
                          "text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700"
                        )}>
                          {userStats.averageRating} rating
                        </span>
                      </div>
                    </div>
                    
                    {/* Enhanced Organization */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={themeClasses(
                        "p-2 rounded-xl",
                        "bg-blue-100 dark:bg-blue-900/30"
                      )}>
                        <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <span className="text-xl font-bold text-blue-700 dark:text-blue-400">{user?.organization}</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className={themeClasses(
                            "rounded-full px-3 py-1 flex items-center space-x-1.5",
                            "bg-emerald-100 dark:bg-emerald-900/30"
                          )}>
                            <Shield className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">Verified Partner</span>
                          </div>
                          <div className={themeClasses(
                            "rounded-full px-3 py-1 flex items-center space-x-1.5",
                            "bg-blue-100 dark:bg-blue-900/30"
                          )}>
                            <Award className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            <span className="text-xs text-blue-700 dark:text-blue-300 font-semibold">Expert Level</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced Quick Info Grid - Dark Mode Compatible */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className={themeClasses(
                      "flex items-center space-x-3 p-3 bg-gradient-to-r rounded-xl border",
                      "from-slate-50 to-blue-50/50 dark:from-slate-700/50 dark:to-slate-600/50",
                      "border-slate-200/50 dark:border-slate-600/50"
                    )}>
                      <div className={themeClasses(
                        "p-2 rounded-lg",
                        "bg-slate-100 dark:bg-slate-700"
                      )}>
                        <Mail className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      </div>
                      <div>
                        <div className={themeClasses(
                          "text-xs font-semibold uppercase tracking-wide",
                          text.dashboard.datasetMuted
                        )}>Contact</div>
                        <div className={themeClasses(
                          "text-sm font-medium truncate",
                          text.dashboard.datasetTitle
                        )}>{user?.email}</div>
                      </div>
                    </div>
                    
                    <div className={themeClasses(
                      "flex items-center space-x-3 p-3 bg-gradient-to-r rounded-xl border",
                      "from-emerald-50 to-emerald-100/50 dark:from-emerald-900/30 dark:to-emerald-800/30",
                      "border-emerald-200/50 dark:border-emerald-600/50"
                    )}>
                      <div className={themeClasses(
                        "p-2 rounded-lg",
                        "bg-emerald-100 dark:bg-emerald-900/50"
                      )}>
                        <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <div className={themeClasses(
                          "text-xs font-semibold uppercase tracking-wide",
                          text.dashboard.datasetMuted
                        )}>Global Reach</div>
                        <div className={themeClasses(
                          "text-sm font-medium",
                          text.dashboard.datasetTitle
                        )}>{userStats.globalReach} countries</div>
                      </div>
                    </div>
                    
                    <div className={themeClasses(
                      "flex items-center space-x-3 p-3 bg-gradient-to-r rounded-xl border",
                      "from-amber-50 to-amber-100/50 dark:from-amber-900/30 dark:to-amber-800/30",
                      "border-amber-200/50 dark:border-amber-600/50"
                    )}>
                      <div className={themeClasses(
                        "p-2 rounded-lg",
                        "bg-amber-100 dark:bg-amber-900/50"
                      )}>
                        <Briefcase className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <div>
                        <div className={themeClasses(
                          "text-xs font-semibold uppercase tracking-wide",
                          text.dashboard.datasetMuted
                        )}>Experience</div>
                        <div className={themeClasses(
                          "text-sm font-medium",
                          text.dashboard.datasetTitle
                        )}>{userStats.industryExperience} years</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Statistics Grid - Dark Mode Compatible */}
      <div className="pl-8 pr-6 lg:pr-8 pb-8">
        <div className="mb-8">
          <h2 className={themeClasses(
            "text-3xl font-bold mb-3",
            text.dashboard.datasetTitle
          )}>Performance Analytics</h2>
          <p className={themeClasses(
            "text-lg",
            text.dashboard.datasetSubtitle
          )}>Comprehensive overview of your energy intelligence contributions</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Data Products Card */}
          <div className={themeClasses(
            "rounded-2xl shadow-xl p-6 border hover:shadow-2xl transition-shadow duration-300",
            bg.dashboard.elegantCard,
            bg.dashboard.beautifulBorder,
            bg.dashboard.cardShadow
          )}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <div className={themeClasses(
                  "text-xs font-semibold px-2 py-1 rounded-full",
                  "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30"
                )}>
                  +12% this month
                </div>
              </div>
            </div>
            <div className={themeClasses(
              "text-3xl font-bold mb-1",
              text.dashboard.datasetTitle
            )}>{formatNumber(userStats.datasetsPublished)}</div>
            <div className={themeClasses(
              "text-sm font-semibold",
              text.dashboard.datasetSubtitle
            )}>Data Products Published</div>
            <div className={themeClasses(
              "mt-4 w-full rounded-full h-2",
              "bg-slate-200 dark:bg-slate-700"
            )}>
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          {/* Total Downloads Card */}
          <div className={themeClasses(
            "rounded-2xl shadow-xl p-6 border hover:shadow-2xl transition-shadow duration-300",
            bg.dashboard.elegantCard,
            bg.dashboard.beautifulBorder,
            bg.dashboard.cardShadow
          )}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                <Download className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <div className={themeClasses(
                  "text-xs font-semibold px-2 py-1 rounded-full",
                  "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30"
                )}>
                  +18% this month
                </div>
              </div>
            </div>
            <div className={themeClasses(
              "text-3xl font-bold mb-1",
              text.dashboard.datasetTitle
            )}>{formatNumber(userStats.totalDownloads)}</div>
            <div className={themeClasses(
              "text-sm font-semibold",
              text.dashboard.datasetSubtitle
            )}>Total Downloads</div>
            <div className={themeClasses(
              "mt-4 w-full rounded-full h-2",
              "bg-slate-200 dark:bg-slate-700"
            )}>
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>

          {/* Revenue Generated Card */}
          <StatCard
            title="Revenue Generated"
            value={`$${formatNumber(userStats.totalRevenue)}`}
            icon={<DollarSign className="w-6 h-6 text-white" />}
          />

          {/* Active Subscribers Card */}
          <StatCard
            title="Active Subscribers"
            value={formatNumber(userStats.activeSubscriptions)}
            icon={<TrendingUp className="w-6 h-6 text-white" />}
          />

          {/* Profile Views Card */}
          <StatCard
            title="Profile Views"
            value={formatNumber(userStats.profileViews)}
            icon={<Eye className="w-6 h-6 text-white" />}
          />

          {/* Global Reach Card */}
          <StatCard
            title="Countries Reached"
            value={userStats.globalReach}
            icon={<Globe className="w-6 h-6 text-white" />}
          />
        </div>
      </div>

      {/* Performance Charts - Dark Mode Compatible */}
      <div className="pl-8 pr-6 lg:pr-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={themeClasses(
            "rounded-2xl shadow-xl p-6 border",
            bg.dashboard.elegantCard,
            bg.dashboard.beautifulBorder,
            bg.dashboard.cardShadow
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={themeClasses(
                "text-xl font-bold",
                text.dashboard.datasetTitle
              )}>Download Analytics</h3>
              <div className={themeClasses(
                "flex items-center space-x-2 text-sm",
                text.dashboard.datasetSubtitle
              )}>
                <Activity className="w-4 h-4" />
                <span>Last 12 months</span>
              </div>
            </div>
            <BarChart 
              data={monthlyDownloads}
              xKey="month"
              yKey="downloads"
              title=""
              color="#2563EB"
            />
          </div>
          
          <div className={themeClasses(
            "rounded-2xl shadow-xl p-6 border",
            bg.dashboard.elegantCard,
            bg.dashboard.beautifulBorder,
            bg.dashboard.cardShadow
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={themeClasses(
                "text-xl font-bold",
                text.dashboard.datasetTitle
              )}>Revenue Performance</h3>
              <div className={themeClasses(
                "flex items-center space-x-2 text-sm",
                text.dashboard.datasetSubtitle
              )}>
                <DollarSign className="w-4 h-4" />
                <span>Monthly trends</span>
              </div>
            </div>
            <BarChart 
              data={monthlyRevenue}
              xKey="month"
              yKey="revenue"
              title=""
              color="#059669"
            />
          </div>
        </div>
      </div>

            {/* Professional Information & Activity */}
      <div className="pl-8 pr-6 lg:pr-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Professional Information - Dark Mode Compatible */}
        <div className={themeClasses(
          "rounded-2xl shadow-xl p-6 border",
          bg.dashboard.elegantCard,
          bg.dashboard.beautifulBorder,
          bg.dashboard.cardShadow
        )}>
          <div className="flex justify-between items-center mb-6">
            <h3 className={themeClasses(
              "text-xl font-bold",
              text.dashboard.datasetTitle
            )}>Professional Information</h3>
            {isEditing && (
              <button className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-xl hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-semibold transition-colors hover:scale-105">
                Save Changes
              </button>
            )}
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className={themeClasses(
                  "block text-sm font-semibold mb-2",
                  text.dashboard.datasetSubtitle
                )}>Full Name</label>
                {isEditing ? (
                  <input 
                    type="text" 
                    defaultValue={user?.name}
                    className={themeClasses(
                      "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                      "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-navy-800 dark:text-slate-100"
                    )}
                  />
                ) : (
                  <p className={themeClasses(
                    "font-medium",
                    text.dashboard.datasetTitle
                  )}>{user?.name}</p>
                )}
              </div>
              
              <div>
                <label className={themeClasses(
                  "block text-sm font-semibold mb-2",
                  text.dashboard.datasetSubtitle
                )}>Email Address</label>
                {isEditing ? (
                  <input 
                    type="email" 
                    defaultValue={user?.email}
                    className={themeClasses(
                      "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                      "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-navy-800 dark:text-slate-100"
                    )}
                  />
                ) : (
                  <p className={themeClasses(
                    "font-medium",
                    text.dashboard.datasetTitle
                  )}>{user?.email}</p>
                )}
              </div>
              
              <div>
                <label className={themeClasses(
                  "block text-sm font-semibold mb-2",
                  text.dashboard.datasetSubtitle
                )}>Organization</label>
                {isEditing ? (
                  <input 
                    type="text" 
                    defaultValue={user?.organization}
                    className={themeClasses(
                      "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                      "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-navy-800 dark:text-slate-100"
                    )}
                  />
                ) : (
                  <p className={themeClasses(
                    "font-medium",
                    text.dashboard.datasetTitle
                  )}>{user?.organization}</p>
                )}
              </div>
              
              <div>
                <label className={themeClasses(
                  "block text-sm font-semibold mb-2",
                  text.dashboard.datasetSubtitle
                )}>Role & Expertise</label>
                <div className="flex items-center space-x-2">
                  <span className={themeClasses(
                    "px-3 py-1.5 rounded-full text-sm font-semibold capitalize",
                    "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                  )}>
                    {user?.role}
                  </span>
                  <span className={themeClasses(
                    "px-3 py-1.5 rounded-full text-sm font-semibold",
                    "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300"
                  )}>
                    Energy Data Specialist
                  </span>
                </div>
              </div>
            </div>
            
            {isEditing && (
              <div>
                <label className={themeClasses(
                  "block text-sm font-semibold mb-2",
                  text.dashboard.datasetSubtitle
                )}>Professional Bio</label>
                <textarea 
                  rows={4}
                  placeholder="Share your expertise in energy data, analytics, and industry insights..."
                  className={themeClasses(
                    "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                    "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-navy-800 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400"
                  )}
                  defaultValue="Experienced energy industry analyst specializing in consumer traffic patterns, revenue optimization, and market intelligence. 8+ years developing data-driven solutions for utilitys, buildings, and energy technology companies."
                />
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Feed - Dark Mode Compatible */}
        <div className={themeClasses(
          "rounded-2xl shadow-xl p-6 border",
          bg.dashboard.elegantCard,
          bg.dashboard.beautifulBorder,
          bg.dashboard.cardShadow
        )}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={themeClasses(
              "text-xl font-bold",
              text.dashboard.datasetTitle
            )}>Activity Feed</h3>
            <Activity className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className={themeClasses(
                "flex items-start space-x-4 p-4 rounded-xl transition-all duration-200 border",
                "hover:bg-slate-50 dark:hover:bg-slate-700/50",
                "border-transparent hover:border-slate-200 dark:hover:border-slate-600"
              )}>
                <div className={`p-3 rounded-xl ${
                  activity.type === 'download' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                  activity.type === 'request' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                  activity.type === 'rating' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                  activity.type === 'report' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' :
                  'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-400'
                }`}>
                  {activity.type === 'download' && <Download className="w-5 h-5" />}
                  {activity.type === 'request' && <User className="w-5 h-5" />}
                  {activity.type === 'rating' && <Star className="w-5 h-5" />}
                  {activity.type === 'report' && <BarChart3 className="w-5 h-5" />}
                  {activity.type === 'view' && <Eye className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={themeClasses(
                    "text-sm font-medium",
                    text.dashboard.datasetTitle
                  )}>{activity.action}</p>
                  <p className={themeClasses(
                    "text-xs mt-1",
                    text.dashboard.datasetMuted
                  )}>{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className={themeClasses(
            "w-full mt-6 py-3 text-sm font-semibold border rounded-xl transition-all duration-200 hover:scale-105",
            "text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300",
            "border-blue-200 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
          )}>
            View Complete Activity History
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;