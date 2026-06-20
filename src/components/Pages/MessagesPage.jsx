import { useState } from 'react';
import MainLayout from '../Layout/MainLayout';
import { MessageSquare, Bell } from 'lucide-react';

const MessagesPage = () => {
  const [activeTab, setActiveTab] = useState('announcements');

  const announcements = [
    { id: 1, title: 'Research Grant Deadline Extended', date: '2024-12-15', message: 'The deadline for HEC research grants has been extended to December 30th.' },
    { id: 2, title: 'New Collaboration Opportunity', date: '2024-12-10', message: 'International collaboration opportunity with MIT for research exchange.' },
    { id: 3, title: 'Workshop on Research Ethics', date: '2024-12-05', message: 'Join us for a workshop on research ethics and compliance.' }
  ];

  const notifications = [
    { id: 1, title: 'Your proposal has been reviewed', date: '2024-12-14', read: false },
    { id: 2, title: 'New funding opportunity available', date: '2024-12-13', read: false },
    { id: 3, title: 'Reminder: Project report due', date: '2024-12-12', read: true }
  ];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('announcements')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'announcements'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Bell size={18} />
              Announcements
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'notifications'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <MessageSquare size={18} />
              Notifications
            </button>
          </div>

          {/* Content */}
          <div className="divide-y divide-gray-100">
            {activeTab === 'announcements' ? (
              announcements.map((item) => (
                <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{item.message}</p>
                </div>
              ))
            ) : (
              notifications.map((item) => (
                <div key={item.id} className={`p-6 hover:bg-gray-50 transition-colors ${!item.read ? 'bg-blue-50' : ''}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-xs text-gray-400 mt-1">{item.date}</p>
                    </div>
                    {!item.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MessagesPage;