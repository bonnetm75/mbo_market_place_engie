import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home,
  Database, 
  ShoppingCart, 
  HelpCircle, 
  X,
  ChevronRight,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { cn } from '../../utils/cn';
import logoImage from '../../assets/logo.png';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  const { isAdmin } = useUser();
  const [isExpanded, setIsExpanded] = useState(false);
  
  const mainNavItems = [
    { 
      icon: Home, 
      label: 'Home', 
      path: '/', 
      description: 'Data intelligence overview'
    },
    { 
      icon: ShoppingCart, 
      label: 'Marketplace', 
      path: '/marketplace', 
      description: 'Discover & search datasets'
    },
    { 
      icon: Database, 
      label: 'My Data', 
      path: '/my-data', 
      description: 'Manage & analyze datasets'
    }
  ];

  const supportItems = [
    { icon: HelpCircle, label: 'Help & Support', path: '/support', description: 'Get assistance' },
  ];

  // Collapsed NavItem - Icon only with tooltip
  const CollapsedNavItem = ({ item, isActive }: { item: any; isActive: boolean }) => (
    <Link
      to={item.path}
      className={cn(
        "group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300",
        isActive 
          ? "bg-[#00AAFF] text-white shadow-lg backdrop-blur-sm" 
          : "text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm hover:bg-[#00AAFF]/20 hover:text-[#00AAFF] shadow-sm"
      )}
    >
      <item.icon className="w-5 h-5" />
      
      {/* Tooltip */}
      <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 dark:bg-slate-700 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
        {item.label}
        <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-800 dark:bg-slate-700 rotate-45"></div>
      </div>
      
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r"></div>
      )}
    </Link>
  );

  // Expanded NavItem - Full with label
  const ExpandedNavItem = ({ item, isActive }: { item: any; isActive: boolean }) => (
    <Link
      to={item.path}
      className={cn(
        "group flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden",
        isActive 
          ? "bg-[#00AAFF] text-white shadow-lg" 
          : "text-slate-600 dark:text-slate-300 hover:bg-[#00AAFF]/10 hover:text-[#00AAFF]"
      )}
    >
      <div className={cn(
        "flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300",
        isActive 
          ? "bg-white/20 text-white" 
          : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-[#00AAFF] group-hover:text-white"
      )}>
        <item.icon className="w-5 h-5" />
      </div>
      
      <div className="ml-3 flex-1 min-w-0">
        <span className={cn(
          "font-semibold text-sm block truncate",
          isActive ? "text-white" : "group-hover:text-[#00AAFF]"
        )}>
          {item.label}
        </span>
        {item.description && (
          <span className={cn(
            "text-xs truncate block",
            isActive ? "text-white/70" : "text-slate-400 dark:text-slate-500"
          )}>
            {item.description}
          </span>
        )}
      </div>
      
      {!isActive && (
        <ChevronRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
      )}
      
      {isActive && (
        <div className="absolute left-0 top-0 w-1 h-full bg-white rounded-r"></div>
      )}
    </Link>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 lg:hidden backdrop-blur-sm bg-black/20"
          onClick={onClose}
        ></div>
      )}
      
      {/* Elegant Collapsible Sidebar */}
      <aside 
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={cn(
          "fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out",
          // Background: transparent when collapsed, solid when expanded
          isExpanded 
            ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-r border-slate-200 dark:border-slate-700 shadow-2xl" 
            : "bg-transparent border-r border-transparent",
          // Width transitions
          isExpanded ? "w-72" : "w-20",
          // Mobile behavior
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-full flex flex-col">
          {/* Close button for mobile */}
          <button 
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors z-50"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
          
          {/* Logo Section */}
          <div className={cn(
            "px-4 py-5 relative overflow-hidden transition-all duration-300",
            isExpanded 
              ? "border-b border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900"
              : "border-b border-transparent bg-transparent"
          )}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] transform translate-x-10 -translate-y-10"></div>
            </div>
            
            <Link to="/" className="relative z-10 flex items-center justify-center">
              {isExpanded ? (
                <img 
                  src={logoImage} 
                  alt="ENGIE" 
                  className="h-20 w-auto object-contain dark:filter dark:brightness-0 dark:invert transition-all duration-300"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
              )}
            </Link>
          </div>
          
          {/* Main Navigation */}
          <div className="flex-1 overflow-y-auto py-4">
            <div className={cn("px-3", isExpanded ? "px-4" : "px-3")}>
              {/* Navigation Label */}
              {isExpanded && (
                <div className="flex items-center space-x-2 mb-4 px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00AAFF]">
                    Navigation
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-[#00AAFF] to-transparent"></div>
                </div>
              )}
              
              <nav className={cn("space-y-2", !isExpanded && "flex flex-col items-center")}>
                {mainNavItems.map((item) => {
                  const isActive = location.pathname === item.path || 
                                  (item.path !== '/' && location.pathname.startsWith(item.path));
                  
                  return isExpanded ? (
                    <ExpandedNavItem key={item.path} item={item} isActive={isActive} />
                  ) : (
                    <CollapsedNavItem key={item.path} item={item} isActive={isActive} />
                  );
                })}
              </nav>
              
              {/* Divider */}
              <div className={cn(
                "my-6",
                isExpanded ? "border-t border-slate-200 dark:border-slate-700" : "w-8 h-px bg-slate-200 dark:bg-slate-700 mx-auto"
              )}></div>
              
              {/* Support Section */}
              {isExpanded && (
                <div className="flex items-center space-x-2 mb-4 px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Support
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-slate-300 dark:from-slate-600 to-transparent"></div>
                </div>
              )}
              
              <nav className={cn("space-y-2", !isExpanded && "flex flex-col items-center")}>
                {supportItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  
                  return isExpanded ? (
                    <ExpandedNavItem key={item.path} item={item} isActive={isActive} />
                  ) : (
                    <CollapsedNavItem key={item.path} item={item} isActive={isActive} />
                  );
                })}
              </nav>
            </div>
          </div>
          
          {/* Admin Panel */}
          {isAdmin && (
            <div className={cn(
              "px-3 py-4 transition-all duration-300",
              isExpanded 
                ? "px-4 border-t border-slate-200 dark:border-slate-700" 
                : "px-3 border-t border-transparent"
            )}>
              {isExpanded ? (
                <Link 
                  to="/admin" 
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div className="ml-3">
                      <span className="font-semibold text-sm block">Admin Panel</span>
                      <span className="text-xs text-white/60">System management</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <Link 
                  to="/admin" 
                  className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-slate-700/90 to-slate-800/90 backdrop-blur-sm text-white hover:shadow-lg transition-all duration-300 mx-auto shadow-md"
                >
                  <Shield className="w-5 h-5" />
                  
                  {/* Tooltip */}
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
                    Admin Panel
                    <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45"></div>
                  </div>
                </Link>
              )}
            </div>
          )}
          
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
