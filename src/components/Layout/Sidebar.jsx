import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  LayoutDashboard, Target, Settings, LogOut, User, 
  FileText, Calendar, Star, X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isMobile]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    if (onClose) onClose();
  };

  // ✅ Menu Items with icons and paths
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/opportunities', icon: Target, label: 'Opportunities' },
    { path: '/applications', icon: FileText, label: 'My Applications' },
    { path: '/saved', icon: Star, label: 'Saved Items' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
  ];

  const bottomMenuItems = [
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  // ✅ Check if path is active
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Sidebar Content
  const SidebarContent = () => (
    <>
      {/* ✅ ORIC MUET Brand Header */}
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-oric-navy to-oric-blue">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <img 
              src="https://media.licdn.com/dms/image/v2/D4D0BAQGxKTAJAKoPSA/company-logo_200_200/B4DZfo9EQtHkAU-/0/1751960012437?e=2147483647&v=beta&t=yyCBiw0f0esKh9ZHFOJkIWUmS-IJWZ7J1ZqiL1ZnVV4"
              alt="ORIC MUET"
              className="w-8 h-8 object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://oric.muet.edu.pk/assets/ab1-Cere0Ipv.png";
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-white text-sm tracking-wide">ORIC MUET</h1>
            <p className="text-xs text-oric-light-blue/80 truncate">Office of Research & Innovation</p>
          </div>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="m-3 p-3 bg-gradient-to-r from-oric-light-blue/50 to-white rounded-oric-sm border border-oric-light-blue/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-oric-royal to-oric-blue rounded-full flex items-center justify-center text-white font-bold text-base shadow-md flex-shrink-0">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-oric-dark-gray text-sm truncate">
              {user?.name || 'User'}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="inline-block w-2 h-2 bg-oric-success rounded-full animate-pulse"></span>
              <span className="text-xs text-gray-500 truncate">{user?.roleName || 'Student'}</span>
            </div>
          </div>
          <Link 
            to="/profile" 
            className="p-1.5 rounded-lg hover:bg-oric-royal/10 text-oric-royal transition-colors flex-shrink-0"
            onClick={onClose}
          >
            <User size={16} />
          </Link>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="px-3 py-2 space-y-1 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-oric-sm transition-all duration-200 group relative
                ${active 
                  ? 'bg-oric-royal text-white shadow-oric-hover scale-[1.02]' 
                  : 'text-gray-600 hover:bg-oric-light-blue/50 hover:text-oric-navy hover:scale-[1.01]'
                }
              `}
            >
              {active && (
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-oric-gold rounded-r-full"></span>
              )}
              
              <item.icon 
                size={20} 
                className={`
                  transition-all duration-200
                  ${active 
                    ? 'text-white' 
                    : 'text-gray-400 group-hover:text-oric-royal'
                  }
                `}
              />
              <span className={`text-sm font-medium ${active ? 'text-white' : ''}`}>
                {item.label}
              </span>
              
              {active && (
                <span className="ml-auto flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-pulse delay-200"></span>
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="border-t border-gray-100 bg-gray-50/50 px-3 py-2">
        {bottomMenuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-oric-sm transition-all duration-200 group relative
                ${active 
                  ? 'bg-oric-royal text-white shadow-oric-hover scale-[1.02]' 
                  : 'text-gray-600 hover:bg-oric-light-blue/50 hover:text-oric-navy hover:scale-[1.01]'
                }
              `}
            >
              {active && (
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-oric-gold rounded-r-full"></span>
              )}
              <item.icon 
                size={20} 
                className={`
                  transition-all duration-200
                  ${active 
                    ? 'text-white' 
                    : 'text-gray-400 group-hover:text-oric-royal'
                  }
                `}
              />
              <span className={`text-sm font-medium ${active ? 'text-white' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 mt-1 rounded-oric-sm text-oric-danger hover:bg-oric-danger/10 transition-all duration-200 group hover:scale-[1.02]"
        >
          <LogOut size={20} className="text-oric-danger/70 group-hover:text-oric-danger transition-colors" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

      {/* ✅ Footer Version */}
      <div className="p-3 border-t border-gray-100 bg-white/50">
        <p className="text-[10px] text-center text-gray-400">
          ORIC MUET © 2024
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 z-30 shadow-oric">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fadeIn"
          onClick={onClose}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`
        lg:hidden fixed top-0 left-0 bottom-0 w-72 bg-white z-50 
        transform transition-all duration-300 ease-in-out shadow-oric-lg
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* ✅ Mobile Header with Close Button */}
          <div className="p-3 border-b border-gray-100 bg-gradient-to-r from-oric-navy to-oric-blue flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <img 
                  src="https://media.licdn.com/dms/image/v2/D4D0BAQGxKTAJAKoPSA/company-logo_200_200/B4DZfo9EQtHkAU-/0/1751960012437?e=2147483647&v=beta&t=yyCBiw0f0esKh9ZHFOJkIWUmS-IJWZ7J1ZqiL1ZnVV4"
                  alt="ORIC MUET"
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://oric.muet.edu.pk/assets/ab1-Cere0Ipv.png";
                  }}
                />
              </div>
              <span className="font-bold text-white text-sm">ORIC MUET</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <SidebarContent />
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;