import React from 'react';
import { Target, FileCheck, Bookmark, Award } from 'lucide-react';

const StatisticsCards = ({ stats }) => {
  const cards = [
    { 
      icon: Target, 
      label: 'Active Opportunities', 
      value: stats?.active || 12, 
      subtext: 'Opportunities Available',
      color: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    { 
      icon: FileCheck, 
      label: 'Already Applied', 
      value: stats?.applied || 3, 
      subtext: 'Applications Submitted',
      color: 'bg-pink-50',
      iconColor: 'text-pink-600'
    },
    { 
      icon: Bookmark, 
      label: 'Saved for Later', 
      value: stats?.saved || 5, 
      subtext: 'Saved Items to Review',
      color: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    { 
      icon: Award, 
      label: 'Completed Programs', 
      value: stats?.completed || 2, 
      subtext: 'Programs Finished',
      color: 'bg-yellow-50',
      iconColor: 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className={`${card.color} rounded-xl p-5 transition-transform hover:scale-105`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-800">{card.value}</p>
              <p className="text-sm font-medium text-gray-700 mt-1">{card.label}</p>
              <p className="text-xs text-gray-500 mt-1">{card.subtext}</p>
            </div>
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <card.icon className={card.iconColor} size={28} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatisticsCards;