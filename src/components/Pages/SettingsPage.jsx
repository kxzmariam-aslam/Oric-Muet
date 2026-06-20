import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import MainLayout from '../Layout/MainLayout';
import { Shield, Key, Save, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const { user, changePassword } = useContext(AuthContext);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Weak', color: 'red' });

  // Check password strength
  const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    
    let label = 'Weak';
    let color = 'red';
    if (score >= 4) { label = 'Strong'; color = 'green'; }
    else if (score >= 2) { label = 'Medium'; color = 'orange'; }
    
    return { score, label, color };
  };

  const handleNewPasswordChange = (e) => {
    const pwd = e.target.value;
    setNewPassword(pwd);
    setPasswordStrength(checkPasswordStrength(pwd));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill all fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match!');
      return;
    }
    
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    
    if (oldPassword === newPassword) {
      toast.error('New password must be different from current password');
      return;
    }
    
    setIsLoading(true);
    const result = changePassword(oldPassword, newPassword);
    setIsLoading(false);
    
    if (result) {
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully!');
    }
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        {/* ✅ Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-oric-navy flex items-center gap-2">
            <Shield size={28} className="text-oric-royal" />
            Settings
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage your account security and preferences</p>
        </div>

        {/* ✅ Main Card */}
        <div className="bg-white rounded-oric shadow-oric border border-gray-100 overflow-hidden">
          
          {/* Card Header */}
          <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-oric-light-blue/30 to-white border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-oric-royal rounded-lg">
                <Key className="text-white" size={20} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-oric-navy">Change Password</h2>
                <p className="text-sm text-gray-500">Update your account password</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-oric-dark-gray mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showOldPassword ? 'text' : 'password'}
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-oric-sm focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none text-sm sm:text-base transition-all"
                  placeholder="Enter your current password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-oric-navy"
                >
                  {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-oric-dark-gray mb-1.5">
                New Password
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={handleNewPasswordChange}
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-oric-sm focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none text-sm sm:text-base transition-all"
                  placeholder="Enter new password (min 6 characters)"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-oric-navy"
                >
                  {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {newPassword && (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          passwordStrength.color === 'green' ? 'bg-oric-success' : 
                          passwordStrength.color === 'orange' ? 'bg-oric-gold' : 'bg-oric-danger'
                        }`}
                        style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      passwordStrength.color === 'green' ? 'text-oric-success' : 
                      passwordStrength.color === 'orange' ? 'text-oric-gold' : 'text-oric-danger'
                    }`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-0.5">
                    <li className={`text-xs flex items-center gap-1 ${newPassword.length >= 6 ? 'text-oric-success' : 'text-gray-400'}`}>
                      {newPassword.length >= 6 ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      Minimum 6 characters
                    </li>
                    <li className={`text-xs flex items-center gap-1 ${/[A-Z]/.test(newPassword) ? 'text-oric-success' : 'text-gray-400'}`}>
                      {/[A-Z]/.test(newPassword) ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      At least one uppercase letter
                    </li>
                    <li className={`text-xs flex items-center gap-1 ${/[0-9]/.test(newPassword) ? 'text-oric-success' : 'text-gray-400'}`}>
                      {/[0-9]/.test(newPassword) ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      At least one number
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-oric-dark-gray mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-oric-sm focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none text-sm sm:text-base transition-all"
                  placeholder="Confirm your new password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-oric-navy"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {confirmPassword && newPassword && confirmPassword !== newPassword && (
                <p className="mt-1 text-xs text-oric-danger">❌ Passwords do not match</p>
              )}
              {confirmPassword && newPassword && confirmPassword === newPassword && (
                <p className="mt-1 text-xs text-oric-success">✅ Passwords match</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-oric-royal text-white rounded-oric-sm hover:bg-oric-blue transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base shadow-oric-hover"
            >
              <Save size={18} />
              {isLoading ? 'Changing Password...' : 'Change Password'}
            </button>
          </form>

          {/* Footer Info */}
          <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-oric-gold/10 to-oric-light-blue/20 border-t border-gray-100">
            <div className="flex items-start gap-2">
              <div className="p-1 bg-oric-gold/20 rounded-full mt-0.5">
                <span className="text-oric-gold text-xs">⚠️</span>
              </div>
              <div>
                <p className="text-xs text-gray-600">
                  <strong className="text-oric-navy">Password Requirements:</strong><br />
                  • Minimum 6 characters long<br />
                  • At least one uppercase letter (A-Z)<br />
                  • At least one number (0-9)<br />
                  • Should be different from your current password
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Quick Info Card */}
        <div className="mt-6 bg-white rounded-oric shadow-oric border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-oric-light-blue rounded-lg">
              <Shield size={20} className="text-oric-royal" />
            </div>
            <div>
              <p className="text-sm font-medium text-oric-navy">Account Security</p>
              <p className="text-xs text-gray-500">
                Logged in as: <span className="font-medium text-oric-dark-gray">{user?.email}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;