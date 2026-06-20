import React from 'react';
import { Info, Copy, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SystemNotificationBanner = ({ password, onDismiss }) => {
  const [copied, setCopied] = React.useState(false);
  const navigate = useNavigate();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGoToSettings = () => {
    navigate('/settings');
  };

  return (
    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <Info className="text-blue-600 mt-0.5" size={20} />
          <div>
            <h4 className="font-semibold text-blue-800">System Notification - First Login</h4>
            <p className="text-sm text-blue-700 mt-1">
              Your temporary system-generated password has been assigned. For security, please change it immediately.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm text-gray-600">System Password:</span>
              <code className="px-3 py-1 bg-white rounded-lg font-mono text-sm font-bold text-gray-800">
                {password}
              </code>
              <button
                onClick={handleCopy}
                className="p-1 hover:bg-blue-100 rounded transition-colors"
              >
                {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} className="text-blue-600" />}
              </button>
            </div>
            <div className="mt-3 flex gap-3">
              <button
                onClick={handleGoToSettings}
                className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                ⚙️ Go to Settings
              </button>
              <button
                onClick={onDismiss}
                className="px-3 py-1.5 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
        <button onClick={onDismiss} className="text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default SystemNotificationBanner;