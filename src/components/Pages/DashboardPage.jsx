import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import MainLayout from '../Layout/MainLayout';
import { Link } from 'react-router-dom';
import { 
  Calendar, Award, FileText, Star, Target, DollarSign,
  GraduationCap, BookOpen, Users, Settings, Bell, Clock
} from 'lucide-react';

const DashboardPage = () => {
  const { user, logout } = useContext(AuthContext);
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  // ✅ showNotification REMOVED - No password notification on dashboard

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const getRoleBadge = () => {
    const badges = {
      bachelor: { 
        color: 'bg-oric-royal', 
        bg: 'bg-oric-light-blue', 
        text: 'text-oric-navy',
        label: '📚 Bachelor\'s Student',
        icon: GraduationCap
      },
      masters: { 
        color: 'bg-oric-royal', 
        bg: 'bg-oric-light-blue', 
        text: 'text-oric-navy',
        label: '🎓 Master\'s Student',
        icon: BookOpen
      },
      phd: { 
        color: 'bg-oric-royal', 
        bg: 'bg-oric-light-blue', 
        text: 'text-oric-navy',
        label: '🔬 PhD Student',
        icon: Award
      },
      faculty: { 
        color: 'bg-oric-royal', 
        bg: 'bg-oric-light-blue', 
        text: 'text-oric-navy',
        label: '👨‍🏫 Faculty Member',
        icon: Users
      },
      admin: { 
        color: 'bg-oric-gold', 
        bg: 'bg-oric-gold/20', 
        text: 'text-oric-navy',
        label: '⚙️ Administrator',
        icon: Settings
      }
    };
    return badges[user?.role] || badges.bachelor;
  };

  const roleBadge = getRoleBadge();
  const RoleIcon = roleBadge.icon;

  const stats = [
    { 
      label: 'Active Opportunities', 
      value: '12', 
      change: '+3 this week', 
      icon: Target, 
      color: 'text-oric-royal', 
      bg: 'bg-oric-light-blue' 
    },
    { 
      label: 'Research Grants', 
      value: '₨2.5M', 
      change: '+₨500K', 
      icon: DollarSign, 
      color: 'text-oric-success', 
      bg: 'bg-green-50' 
    },
    { 
      label: 'Publications', 
      value: '89', 
      change: '+12 this year', 
      icon: FileText, 
      color: 'text-oric-navy', 
      bg: 'bg-blue-50' 
    },
    { 
      label: 'Saved Items', 
      value: '5', 
      change: '+2 this week', 
      icon: Star, 
      color: 'text-oric-gold', 
      bg: 'bg-oric-gold/20' 
    }
  ];

  const opportunities = [
    { id: 1, title: 'HEC Indigenous Scholarship', category: 'Scholarship', deadline: 'Dec 25, 2024', color: 'bg-oric-royal', icon: '🎓', amount: 'PKR 1,500,000', daysLeft: 15 },
    { id: 2, title: 'Summer Internship - Systems Ltd', category: 'Internship', deadline: 'Nov 30, 2024', color: 'bg-oric-gold', icon: '💼', stipend: 'PKR 75,000', daysLeft: 8 },
    { id: 3, title: 'NRPU Research Grant', category: 'Research Grant', deadline: 'Dec 10, 2024', color: 'bg-oric-success', icon: '🔬', amount: 'PKR 500,000', daysLeft: 12 },
    { id: 4, title: 'Career Development Webinar', category: 'Webinar', deadline: 'Oct 20, 2024', color: 'bg-oric-navy', icon: '🎤', daysLeft: 2 }
  ];

  return (
    <MainLayout>

      {/* Welcome Hero Card */}
      <div className="bg-gradient-to-r from-oric-navy via-oric-blue to-oric-royal rounded-oric-lg p-6 text-white mb-6 shadow-oric-lg">
        <div className="flex flex-wrap justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">👋</span>
              <span className="text-oric-light-blue">{greeting},</span>
            </div>
            <h1 className="text-2xl font-bold">{user?.name || 'User'}!</h1>
            <p className="text-oric-light-blue mt-1">Welcome to ORIC MUET Office of Research, Innovation & Commercialization</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${roleBadge.bg} ${roleBadge.text}`}>
                <RoleIcon size={16} />
                {roleBadge.label}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <Clock size={14} />
                {currentTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-4 rounded-oric shadow-oric border-l-4 border-oric-royal hover:shadow-oric-lg hover:translate-y-[-4px] transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs sm:text-sm truncate">{stat.label}</p>
                <p className="text-lg sm:text-2xl font-bold text-oric-navy mt-1">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-oric-success mt-0.5 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 bg-oric-success rounded-full animate-pulse"></span>
                  {stat.change}
                </p>
              </div>
              <div className={`${stat.bg} p-2 sm:p-3 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className={`${stat.color} w-4 h-4 sm:w-6 sm:h-6`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Opportunities Grid */}
      <div className="bg-white rounded-oric shadow-oric border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-oric-light-blue/30 to-white">
          <div>
            <h2 className="text-lg font-bold text-oric-navy">🎯 Opportunities for You</h2>
            <p className="text-sm text-gray-500">Showing {opportunities.length} opportunities</p>
          </div>
          <button className="text-oric-royal text-sm hover:text-oric-navy font-medium hover:underline">
            View All →
          </button>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {opportunities.map((opp) => (
            <div key={opp.id} className="border border-gray-200 rounded-oric-sm p-4 hover:shadow-oric-lg hover:border-oric-royal transition-all duration-300">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{opp.icon}</span>
                    <h3 className="font-semibold text-oric-dark-gray text-sm">{opp.title}</h3>
                  </div>
                  <span className={`inline-block px-2 py-0.5 text-xs text-white rounded-full ${opp.color} mt-1`}>
                    {opp.category}
                  </span>
                  <div className="mt-2 space-y-1 text-xs text-gray-500">
                    <p>📅 {opp.deadline}</p>
                    {opp.amount && <p>💰 {opp.amount}</p>}
                    {opp.stipend && <p>💵 {opp.stipend}</p>}
                    {opp.daysLeft <= 3 && (
                      <p className="text-oric-danger font-medium">⚠️ {opp.daysLeft} days left!</p>
                    )}
                  </div>
                </div>
                <button className="text-oric-royal hover:text-oric-navy text-sm font-medium hover:underline">
                  Apply →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </MainLayout>
  );
};

export default DashboardPage;