import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import MainLayout from '../Layout/MainLayout';
import { Heart, Trash2, Calendar, ChevronRight } from 'lucide-react';

const SavedPage = () => {
  const { user } = useContext(AuthContext);

  const savedItems = [
    { id: 1, title: 'HEC Indigenous Scholarship', type: 'Scholarship', deadline: 'Dec 25, 2024' },
    { id: 2, title: 'Summer Internship - Systems Ltd', type: 'Internship', deadline: 'Nov 30, 2024' },
    { id: 3, title: 'NRPU Research Grant', type: 'Research Grant', deadline: 'Dec 10, 2024' },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">⭐ Saved Items</h1>
          <p className="text-gray-500 mt-1">Opportunities you have saved for later</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Heart size={18} className="text-red-500 fill-red-500" />
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                  </div>
                  <span className="text-xs text-gray-500">{item.type}</span>
                  <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                    <Calendar size={14} />
                    <span>Deadline: {item.deadline}</span>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-700 transition">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default SavedPage;