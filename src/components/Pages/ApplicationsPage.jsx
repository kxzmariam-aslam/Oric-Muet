import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import MainLayout from '../Layout/MainLayout';
import { Heart, Trash2, Calendar, Award, Briefcase, GraduationCap, Clock, ChevronRight, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const SavedPage = () => {
  const { user } = useContext(AuthContext);
  const [savedItems, setSavedItems] = useState([
    { 
      id: 1, 
      title: 'HEC Indigenous Scholarship', 
      type: 'Scholarship', 
      deadline: 'Dec 25, 2024',
      daysLeft: 15,
      icon: '🎓',
      description: 'Fully funded 2-year scholarship for engineering students with CGPA 3.0+',
      color: 'bg-oric-royal'
    },
    { 
      id: 2, 
      title: 'Summer Internship - Systems Ltd', 
      type: 'Internship', 
      deadline: 'Nov 30, 2024',
      daysLeft: 8,
      icon: '💼',
      description: '6-week paid summer internship in Karachi focusing on Python and React.js',
      color: 'bg-oric-gold'
    },
    { 
      id: 3, 
      title: 'NRPU Research Grant', 
      type: 'Research Grant', 
      deadline: 'Dec 10, 2024',
      daysLeft: 12,
      icon: '🔬',
      description: 'Funding for innovative research projects in engineering and technology',
      color: 'bg-oric-success'
    },
  ]);

  const handleRemove = (id) => {
    setSavedItems(savedItems.filter(item => item.id !== id));
    toast.success('Item removed from saved list');
  };

  const handleApply = (id) => {
    toast.success('Application started!');
  };

  const getTypeIcon = (type) => {
    const icons = {
      'Scholarship': <GraduationCap size={18} />,
      'Internship': <Briefcase size={18} />,
      'Research Grant': <Award size={18} />,
      'Webinar': <Star size={18} />
    };
    return icons[type] || <Star size={18} />;
  };

  const getTypeColor = (type) => {
    const colors = {
      'Scholarship': 'bg-oric-royal/10 text-oric-royal border-oric-royal/30',
      'Internship': 'bg-oric-gold/10 text-oric-gold border-oric-gold/30',
      'Research Grant': 'bg-oric-success/10 text-oric-success border-oric-success/30',
      'Webinar': 'bg-oric-navy/10 text-oric-navy border-oric-navy/30'
    };
    return colors[type] || 'bg-gray-100 text-gray-600';
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* ✅ Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-oric-navy flex items-center gap-2">
            <Heart size={28} className="text-oric-danger fill-oric-danger" />
            My Applications
          </h1>
          <p className="text-gray-500 text-sm mt-1">Opportunities you have saved for later</p>
        </div>

        {/* ✅ Stats Bar */}
        <div className="bg-white rounded-oric shadow-oric border border-gray-100 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart size={18} className="text-oric-danger fill-oric-danger" />
              <span className="text-sm font-medium text-oric-navy">
                {savedItems.length} Items Saved
              </span>
            </div>
            <div className="h-6 w-px bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock size={14} />
              <span>Last saved: Today</span>
            </div>
          </div>
          <button className="text-oric-royal text-sm hover:text-oric-navy font-medium hover:underline">
            View All Opportunities →
          </button>
        </div>

        {/* ✅ Saved Items Grid */}
        {savedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-oric shadow-oric border border-gray-100 hover:shadow-oric-lg hover:translate-y-[-4px] transition-all duration-300 overflow-hidden group"
              >
                {/* Card Header with Color Accent */}
                <div className={`h-1.5 ${item.color}`} />
                
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h3 className="font-semibold text-oric-dark-gray text-base hover:text-oric-royal transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      
                      {/* Type Badge */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full font-medium border ${getTypeColor(item.type)}`}>
                          {getTypeIcon(item.type)}
                          {item.type}
                        </span>
                        
                        {/* Days Left Badge */}
                        {item.daysLeft <= 3 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full font-medium bg-oric-danger/10 text-oric-danger border border-oric-danger/30">
                            ⚠️ {item.daysLeft} days left
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full font-medium bg-oric-success/10 text-oric-success border border-oric-success/30">
                            📅 {item.daysLeft} days left
                          </span>
                        )}
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                        {item.description}
                      </p>
                      
                      {/* Deadline */}
                      <div className="flex items-center gap-1.5 mt-3 text-sm text-gray-500">
                        <Calendar size={14} className="text-oric-royal" />
                        <span>Deadline: <span className="font-medium text-oric-dark-gray">{item.deadline}</span></span>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col items-end gap-2 ml-2">
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="p-2 rounded-lg text-gray-400 hover:text-oric-danger hover:bg-oric-danger/10 transition-all duration-300"
                        title="Remove from saved"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button
                        onClick={() => handleApply(item.id)}
                        className="text-oric-royal hover:text-oric-navy text-sm font-medium flex items-center gap-1 hover:underline opacity-0 group-hover:opacity-100 transition-all duration-300"
                      >
                        Apply Now <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ✅ Empty State */
          <div className="bg-white rounded-oric shadow-oric border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">💔</div>
            <h3 className="text-lg font-semibold text-oric-navy">No Saved Items</h3>
            <p className="text-gray-500 text-sm mt-1">You haven't saved any opportunities yet.</p>
            <button className="mt-4 bg-oric-royal text-white px-6 py-2 rounded-oric-sm hover:bg-oric-blue transition-all duration-300 shadow-oric-hover">
              Browse Opportunities
            </button>
          </div>
        )}

        {/* ✅ Quick Tip Card */}
        <div className="bg-gradient-to-r from-oric-light-blue/30 to-white rounded-oric shadow-oric border border-gray-100 p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-oric-royal/10 rounded-lg">
              <span className="text-2xl">💡</span>
            </div>
            <div>
              <p className="text-sm font-medium text-oric-navy">Quick Tip</p>
              <p className="text-xs text-gray-500 mt-1">
                Save opportunities you're interested in and apply before the deadline. 
                You can remove them anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SavedPage;