import React from 'react';
import OpportunityCard from './OpportunityCard';
import toast from 'react-hot-toast';

const OpportunitiesGrid = ({ opportunities }) => {
  const handleSave = (id) => {
    toast.success('Opportunity saved!');
  };

  const handleView = (id) => {
    toast.info('Viewing opportunity details...');
  };

  const handleApply = (id) => {
    toast.success('Application started!');
  };

  if (!opportunities || opportunities.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
        <div className="text-6xl mb-4">📭</div>
        <h3 className="text-lg font-semibold text-gray-800">No opportunities available</h3>
        <p className="text-gray-500 mt-1">Check back later for new opportunities!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((opportunity) => (
        <OpportunityCard
          key={opportunity.id}
          opportunity={opportunity}
          onSave={handleSave}
          onView={handleView}
          onApply={handleApply}
        />
      ))}
    </div>
  );
};

export default OpportunitiesGrid;