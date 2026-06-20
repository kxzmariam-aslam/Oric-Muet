import React from 'react';
import { Clock } from 'lucide-react';

const WelcomeCard = ({ user, greeting, rollNumber }) => {
  // Get consistent user name
  const getUserDisplayName = () => {
    if (user?.name) return user.name;
    if (rollNumber) return rollNumber;
    return 'User';
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-10">
        <div className="text-8xl">🎓</div>
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <Clock size={18} className="text-blue-200" />
          <span className="text-blue-100">{new Date().toLocaleTimeString()}</span>
        </div>
        <h1 className="text-2xl font-bold">
          {greeting}, {getUserDisplayName()}!
        </h1>
        <p className="text-blue-100 mt-1">
          Welcome to MUET Office of Research, Innovation & Commercialization
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <div className="bg-white/20 rounded-full px-3 py-1 text-sm">
            Role: <span className="font-semibold">{user?.roleName || user?.role || 'Student'}</span>
          </div>
          <div className="bg-white/20 rounded-full px-3 py-1 text-sm">
            Roll No: <span className="font-semibold">{rollNumber || 'N/A'}</span>
          </div>
          <div className="bg-white/20 rounded-full px-3 py-1 text-sm">
            Member since 2024
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;