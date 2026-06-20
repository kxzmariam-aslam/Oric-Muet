import React from 'react';
import { User, Sparkles } from 'lucide-react';

const UserTypeSelector = ({ onSelect, selectedType }) => {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Welcome to MUET ORIC Portal</h2>
        <p className="text-gray-500 mt-1">Are you an existing user or new user?</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Existing User Card */}
        <button
          onClick={() => onSelect('existing')}
          className={`p-6 rounded-xl border-2 transition-all text-left ${
            selectedType === 'existing'
              ? 'border-blue-600 bg-blue-50 shadow-md'
              : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">Existing User</h3>
              <p className="text-gray-500 text-sm mt-1">Already have an account? Sign in here.</p>
            </div>
          </div>
        </button>

        {/* New User Card */}
        <button
          onClick={() => onSelect('new')}
          className={`p-6 rounded-xl border-2 transition-all text-left ${
            selectedType === 'new'
              ? 'border-green-600 bg-green-50 shadow-md'
              : 'border-gray-200 hover:border-green-300 hover:shadow-md'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Sparkles className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">New User</h3>
              <p className="text-gray-500 text-sm mt-1">Create account with system-generated password.</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default UserTypeSelector;