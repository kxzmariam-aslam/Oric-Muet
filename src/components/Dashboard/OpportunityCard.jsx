import React from 'react';
import { Calendar, MapPin, Heart, Eye } from 'lucide-react';

const getCategoryColor = (category) => {
  const colors = {
    'Scholarship': 'bg-pink-500',
    'Internship': 'bg-yellow-500',
    'Research Grant': 'bg-green-500',
    'Webinar': 'bg-blue-500'
  };
  return colors[category] || 'bg-gray-500';
};

const getCategoryIcon = (category) => {
  const icons = {
    'Scholarship': '🎓',
    'Internship': '💼',
    'Research Grant': '🔬',
    'Webinar': '🎤'
  };
  return icons[category] || '📌';
};

const OpportunityCard = ({ opportunity, onSave, onView, onApply }) => {
  const categoryColor = getCategoryColor(opportunity.category);
  const categoryIcon = getCategoryIcon(opportunity.category);
  const daysLeft = opportunity.daysLeft;
  const isUrgent = daysLeft <= 3;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group relative">
      {/* Category Badge */}
      <div className={`${categoryColor} absolute top-0 right-0 px-3 py-1.5 rounded-bl-xl text-white text-xs font-medium flex items-center gap-1`}>
        <span>{categoryIcon}</span>
        <span>{opportunity.category}</span>
      </div>
      
      <div className="p-5 pt-12">
        <h3 className="font-semibold text-gray-800 text-lg mb-2">
          {opportunity.title}
        </h3>
        
        <p className="text-gray-500 text-sm mb-3">
          {opportunity.description}
        </p>
        
        {/* Deadline */}
        <div className="flex items-center gap-2 text-sm mb-2">
          <Calendar size={14} className="text-gray-400" />
          <span className={isUrgent ? 'text-red-600 font-medium' : 'text-gray-600'}>
            Deadline: {opportunity.deadlineText}
          </span>
          {isUrgent && (
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
              {daysLeft} days left!
            </span>
          )}
        </div>
        
        {/* Details */}
        {opportunity.amount && (
          <p className="text-sm text-gray-600 mb-1">💰 Amount: {opportunity.amount}</p>
        )}
        {opportunity.stipend && (
          <p className="text-sm text-gray-600 mb-1">💵 Stipend: {opportunity.stipend}</p>
        )}
        {opportunity.location && (
          <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
            <MapPin size={12} />
            <span>{opportunity.location}</span>
          </div>
        )}
        
        {/* Eligibility */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            🎯 Eligible: {opportunity.eligibility?.join(', ') || 'All Students'}
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onSave(opportunity.id)}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm"
          >
            <Heart size={14} />
            Save
          </button>
          <button
            onClick={() => onView(opportunity.id)}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm"
          >
            <Eye size={14} />
            Details
          </button>
          <button
            onClick={() => onApply(opportunity.id)}
            className="flex-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            {opportunity.category === 'Webinar' ? 'Register' : 'Apply'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OpportunityCard;