import { Link } from 'react-router-dom';
import { Menu, FileText, User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';
import { DarkModeToggle } from '../common/DarkModeToggle';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const { user, logout, isAdmin } = useUser();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.user-menu') && !target.closest('.user-button')) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-20 z-30 h-14 bg-white/5 dark:bg-slate-900/20 backdrop-blur-md border-b border-white/10 dark:border-slate-700/30">
      <div className="flex items-center h-full px-4 lg:px-6">
        {/* Mobile menu button - Elegant pill */}
        <button
          onClick={onMenuClick}
          className="lg:hidden mr-4 p-2.5 rounded-full bg-white/10 dark:bg-slate-800/50 backdrop-blur-sm border border-white/20 dark:border-slate-700/50 shadow-sm text-white dark:text-white/90 hover:bg-white/20 dark:hover:bg-slate-700/50 hover:shadow-md transition-all duration-200"
          aria-label="Toggle menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right section */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle - Elegant pill */}
          <div className="p-1 rounded-full bg-white/10 dark:bg-slate-800/50 backdrop-blur-sm border border-white/20 dark:border-slate-700/50 shadow-sm">
            <DarkModeToggle size="sm" />
          </div>
          
          {/* User profile - Elegant pill button */}
          <div className="relative">
            <button 
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="user-button flex items-center gap-3 py-1.5 pl-1.5 pr-5 rounded-full bg-white/10 dark:bg-slate-800/50 backdrop-blur-sm border border-white/20 dark:border-slate-700/50 shadow-sm hover:bg-white/20 dark:hover:bg-slate-700/50 hover:shadow-md transition-all duration-200 min-w-[140px] md:min-w-[180px]"
              aria-expanded={userMenuOpen}
            >
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-white/40 dark:ring-slate-600"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#00AAFF] to-[#23D2B5] flex items-center justify-center text-white font-bold text-sm ring-2 ring-white/40 dark:ring-slate-600 shadow-inner">
                  {user?.name?.charAt(0) || 'U'}
                </div>
              )}
              <span className="hidden md:block text-sm font-medium text-slate-800 dark:text-white/90 flex-1 truncate drop-shadow-sm">
                {user?.name || 'Loading...'}
              </span>
            </button>

            {/* Dropdown Menu - Simplified */}
            {userMenuOpen && (
              <div className="user-menu absolute right-0 mt-2 w-56 rounded-xl shadow-xl z-[60] overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                {/* User Info */}
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <p className="font-semibold text-sm text-slate-800 dark:text-white truncate">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user?.email || 'Loading...'}
                  </p>
                </div>
                
                {/* Menu Items - Simplified with inline icons */}
                <div className="py-1">
                  <Link 
                    to="/my-data"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <FileText className="h-4 w-4 text-slate-400" />
                    My Datasets
                  </Link>
                  
                  {isAdmin && (
                    <Link 
                      to="/admin"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="h-4 w-4 text-slate-400" />
                      Admin Dashboard
                    </Link>
                  )}
                </div>
                
                <div className="border-t border-slate-100 dark:border-slate-700">
                  <button
                    onClick={() => { logout(); setUserMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
