import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';
import { useState } from 'react';
import { bg } from '../theme/utils';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  return (
    <div className={`min-h-screen flex flex-col ${bg.page}`}>
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        {/* Sidebar is w-20 (80px) when collapsed */}
        <main className={`flex-1 lg:ml-20 transition-all duration-300 ${bg.page}`}>
          <Outlet />
        </main>
      </div>
      <Footer withSidebar={true} />
    </div>
  );
};

export default MainLayout;