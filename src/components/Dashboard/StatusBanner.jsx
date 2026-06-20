import React from 'react';
import { GraduationCap, BookOpen, FlaskConical, Briefcase, Settings } from 'lucide-react';

const StatusBanner = ({ user, rollNumber, semester, cgpa, department }) => {
  const getRoleIcon = () => {
    switch (user?.role) {
      case 'bachelor': return <GraduationCap size={24} />;
      case 'masters': return <BookOpen size={24} />;
      case 'phd': return <FlaskConical size={24} />;
      case 'faculty': return <Briefcase size={24} />;
      case 'admin': return <Settings size={24} />;
      default: return <GraduationCap size={24} />;
    }
  };

  const getRoleName = () => {
    const roles = {
      bachelor: "Bachelor's Student",
      masters: "Master's Student",
      phd: "PhD Student",
      faculty: "Faculty Member",
      admin: "Administrator"
    };
    return roles[user?.role] || user?.roleName || 'Student';
  };

  // Get consistent roll number from email if not provided
  const getRollNumber = () => {
    if (rollNumber) return rollNumber;
    if (user?.email && user.email.includes('@students.muet.edu.pk')) {
      return user.email.split('@')[0];
    }
    return 'N/A';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
            {getRoleIcon()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                {getRoleName()}
              </span>
              <span className="text-xs text-gray-400">• Active</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Status: {getRoleName()}</p>
          </div>
        </div>
      </div>
      
      {/* Student Details - Consistent with Welcome Card */}
      {user?.role === 'bachelor' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Program</p>
            <p className="text-sm font-medium">{department || 'Computer Systems Engineering'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Roll Number</p>
            <p className="text-sm font-medium">{getRollNumber()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Current Semester</p>
            <p className="text-sm font-medium">{semester || '6th'} Semester</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">CGPA</p>
            <p className="text-sm font-medium">{cgpa || '3.4'}/4.0</p>
          </div>
        </div>
      )}

      {/* For other roles - show email */}
      {user?.role !== 'bachelor' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Email</p>
            <p className="text-sm font-medium">{user?.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Department</p>
            <p className="text-sm font-medium">{department || 'N/A'}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusBanner;