import React from 'react';
import { Clock } from 'lucide-react';

const DeadlinesTicker = ({ opportunities }) => {
  const sortedOpportunities = [...opportunities]
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 5);

  const getUrgencyColor = (daysLeft) => {
    if (daysLeft <= 3) return 'text-red-600 bg-red-50';
    if (daysLeft <= 7) return 'text-orange-600 bg-orange-50';
    if (daysLeft <= 14) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getUrgencyIcon = (daysLeft) => {
    if (daysLeft <= 3) return '🔴';
    if (daysLeft <= 7) return '🟡';
    return '🟢';
  };

  if (sortedOpportunities.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-blue-600" />
          <h3 className="font-semibold text-gray-800">Upcoming Deadlines</h3>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {sortedOpportunities.map((opp) => (
          <div key={opp.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getUrgencyIcon(opp.daysLeft)}</span>
                  <span className="font-medium text-gray-800">{opp.title}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{opp.category}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(opp.daysLeft)}`}>
                  {opp.daysLeft} days left
                </span>
                <p className="text-xs text-gray-400 mt-1">Deadline: {opp.deadlineText}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeadlinesTicker;