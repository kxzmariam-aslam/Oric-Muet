import React, { useState } from 'react';
import { Copy, Check, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { validatePasswordStrength } from '../../utils/passwordGenerator';

const PasswordGeneratorModal = ({ password, onContinue, onGenerateNew, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const strength = validatePasswordStrength(password);

  if (!isOpen) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrengthColor = () => {
    if (strength.strength === 'strong') return 'bg-green-500';
    if (strength.strength === 'medium') return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="text-center mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Check className="text-green-600" size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Password Generated Successfully!</h2>
          <p className="text-gray-500 text-sm mt-1">Save this password securely</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Your system-generated password:</p>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  readOnly
                  className="w-full font-mono text-lg font-bold text-gray-800 bg-transparent border-none focus:outline-none"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="ml-3 p-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
            >
              {copied ? <Check size={18} className="text-green-600" /> : <Copy size={18} className="text-blue-600" />}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          <div className="mt-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getStrengthColor()}`} 
                  style={{ width: `${strength.score}%` }}
                />
              </div>
              <span className="text-xs font-medium capitalize text-gray-600">{strength.strength}</span>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded mb-5">
          <p className="text-sm font-medium text-yellow-800">⚠️ Important:</p>
          <ul className="text-xs text-yellow-700 mt-1 space-y-1">
            <li>• Save this password securely</li>
            <li>• Do not share with anyone</li>
            <li>• You will change it after first login</li>
            <li>• Password will expire if not used within 7 days</li>
          </ul>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onGenerateNew}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw size={16} />
            Generate New
          </button>
          <button
            onClick={onContinue}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasswordGeneratorModal;