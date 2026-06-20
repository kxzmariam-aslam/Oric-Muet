import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import MainLayout from '../Layout/MainLayout';
import { opportunities } from '../../data/opportunities';
import { Search, Filter, Grid, List, Heart, Eye, Award, Briefcase, GraduationCap, ChevronRight, Clock, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const OpportunitiesPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  // ✅ Handle Opportunity Click - Navigate to Details
  const handleOpportunityClick = (opp) => {
    setSelectedOpportunity(opp);
    toast.info(`📋 Viewing: ${opp.title}`);
    // Navigate to details page (you can create a details page later)
    // navigate(`/opportunities/${opp.id}`);
  };

  const handleSave = (id, e) => {
    e.stopPropagation(); // Prevent card click
    toast.success('✅ Opportunity saved!');
  };

  const handleView = (id, e) => {
    e.stopPropagation(); // Prevent card click
    toast.info('👁️ Viewing opportunity details...');
  };

  const handleApply = (id, e) => {
    e.stopPropagation(); // Prevent card click
    toast.success('🚀 Application started!');
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'Scholarship': <GraduationCap size={16} />,
      'Internship': <Briefcase size={16} />,
      'Research Grant': <Award size={16} />,
      'Webinar': <Clock size={16} />
    };
    return icons[category] || <Award size={16} />;
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      'Scholarship': 'bg-oric-royal',
      'Internship': 'bg-oric-gold',
      'Research Grant': 'bg-oric-success',
      'Webinar': 'bg-oric-navy'
    };
    return colors[category] || 'bg-gray-500';
  };

  // Get category badge style
  const getCategoryBadge = (category) => {
    const styles = {
      'Scholarship': 'bg-oric-royal/10 text-oric-royal border-oric-royal/30',
      'Internship': 'bg-oric-gold/10 text-oric-gold border-oric-gold/30',
      'Research Grant': 'bg-oric-success/10 text-oric-success border-oric-success/30',
      'Webinar': 'bg-oric-navy/10 text-oric-navy border-oric-navy/30'
    };
    return styles[category] || 'bg-gray-100 text-gray-600';
  };

  // Filter opportunities
  const filteredOpportunities = opportunities?.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          opp.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || opp.category === filterCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  // Categories for filter
  const categories = ['all', 'Scholarship', 'Internship', 'Research Grant', 'Webinar'];

  return (
    <MainLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* ✅ Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-oric-navy flex items-center gap-2">
            🎯 All Opportunities
          </h1>
          <p className="text-gray-500 text-sm mt-1">Explore scholarships, internships, research grants, and webinars</p>
        </div>

        {/* ✅ Search and Filter Bar */}
        <div className="bg-white rounded-oric shadow-oric border border-gray-100 p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-oric-sm focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none text-sm transition-all"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <Filter size={18} className="text-gray-400 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 text-xs rounded-full font-medium whitespace-nowrap transition-all duration-200 ${
                    filterCategory === cat
                      ? 'bg-oric-royal text-white shadow-oric-hover'
                      : 'bg-oric-gray text-gray-600 hover:bg-oric-light-blue hover:text-oric-navy'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-oric-gray rounded-oric-sm p-1 flex-shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-oric-sm transition-all duration-200 ${
                  viewMode === 'grid' ? 'bg-white shadow-sm text-oric-royal' : 'text-gray-400 hover:text-oric-navy'
                }`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-oric-sm transition-all duration-200 ${
                  viewMode === 'list' ? 'bg-white shadow-sm text-oric-royal' : 'text-gray-400 hover:text-oric-navy'
                }`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* ✅ Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-oric-navy">{filteredOpportunities.length}</span> opportunities
          </p>
        </div>

        {/* ✅ Opportunities Grid/List */}
        {filteredOpportunities.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 gap-4' 
            : 'space-y-4'
          }>
            {filteredOpportunities.map((opp) => (
              <div 
                key={opp.id} 
                onClick={() => handleOpportunityClick(opp)}
                className={`bg-white rounded-oric shadow-oric border border-gray-100 hover:shadow-oric-lg hover:translate-y-[-4px] transition-all duration-300 overflow-hidden cursor-pointer group ${
                  viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                }`}
              >
                {/* Color Accent Bar */}
                <div className={`h-1.5 ${getCategoryColor(opp.category)}`} />
                
                <div className={`p-5 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="flex flex-col h-full">
                    {/* Header with Click Indicator */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-oric-dark-gray text-base group-hover:text-oric-royal transition-colors">
                            {opp.title}
                          </h3>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full font-medium border ${getCategoryBadge(opp.category)}`}>
                            {getCategoryIcon(opp.category)}
                            {opp.category}
                          </span>
                        </div>
                      </div>
                      {opp.daysLeft && opp.daysLeft <= 3 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full font-medium bg-oric-danger/10 text-oric-danger border border-oric-danger/30 whitespace-nowrap">
                          ⚠️ {opp.daysLeft} days left
                        </span>
                      )}
                      {/* Click Indicator */}
                      <ExternalLink size={14} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {opp.description}
                    </p>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="text-oric-royal" />
                        <span>Deadline: <span className="font-medium text-oric-dark-gray">{opp.deadlineText || opp.deadline}</span></span>
                      </div>
                      {opp.amount && (
                        <div className="flex items-center gap-1.5">
                          <Award size={12} className="text-oric-gold" />
                          <span>Amount: <span className="font-medium text-oric-dark-gray">{opp.amount}</span></span>
                        </div>
                      )}
                      {opp.stipend && (
                        <div className="flex items-center gap-1.5">
                          <Briefcase size={12} className="text-oric-success" />
                          <span>Stipend: <span className="font-medium text-oric-dark-gray">{opp.stipend}</span></span>
                        </div>
                      )}
                      {opp.eligibility && (
                        <div className="flex items-center gap-1.5 col-span-2">
                          <GraduationCap size={12} className="text-oric-royal" />
                          <span>Eligible: <span className="font-medium text-oric-dark-gray">{opp.eligibility.join(', ')}</span></span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                      <button
                        onClick={(e) => handleSave(opp.id, e)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-oric-danger hover:bg-oric-danger/10 rounded-oric-sm transition-all duration-200"
                      >
                        <Heart size={16} />
                        Save
                      </button>
                      <button
                        onClick={(e) => handleView(opp.id, e)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-oric-royal hover:bg-oric-light-blue rounded-oric-sm transition-all duration-200"
                      >
                        <Eye size={16} />
                        Details
                      </button>
                      <button
                        onClick={(e) => handleApply(opp.id, e)}
                        className="flex items-center gap-1.5 px-4 py-1.5 text-sm bg-oric-royal text-white rounded-oric-sm hover:bg-oric-blue transition-all duration-200 shadow-oric-hover ml-auto"
                      >
                        {opp.category === 'Webinar' ? 'Register' : 'Apply'}
                        <ChevronRight size={14} />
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
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-oric-navy">No Opportunities Found</h3>
            <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filter criteria.</p>
            <button 
              onClick={() => { setSearchTerm(''); setFilterCategory('all'); }}
              className="mt-4 bg-oric-royal text-white px-6 py-2 rounded-oric-sm hover:bg-oric-blue transition-all duration-300 shadow-oric-hover"
            >
              Clear Filters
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
                Click on any opportunity card to view full details. 
                Use filters to find opportunities that match your profile.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default OpportunitiesPage;