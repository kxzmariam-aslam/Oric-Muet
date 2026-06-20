import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { generateSecurePassword } from '../../utils/passwordGenerator';
import { validateMUETEmail } from '../../utils/emailValidator';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('existing');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [emailValidation, setEmailValidation] = useState(null);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showGeneratedPw, setShowGeneratedPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    logout();
  }, [logout]);

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (newEmail) {
      setEmailValidation(validateMUETEmail(newEmail));
    } else {
      setEmailValidation(null);
    }
  };

  const handleCreateAccount = async () => {
    if (!emailValidation?.valid) {
      toast.error('Please enter a valid MUET email');
      return;
    }

    if (!agreeTerms) {
      toast.error('Please accept Terms & Privacy Policy');
      return;
    }

    setIsLoading(true);
    const finalPassword = generateSecurePassword();
    setGeneratedPassword(finalPassword);

    const result = login(email, finalPassword, true);

    if (result.success) {
      setShowGeneratedPw(true);
      setPassword(finalPassword);
      setActiveTab('existing');
      toast.success('Account created! Copy the password below and sign in.');
    } else {
      toast.error(result.message || 'Failed to create account');
    }

    setIsLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    if (!validateMUETEmail(email)?.valid) {
      toast.error('Please enter a valid MUET email');
      return;
    }

    setIsLoading(true);
    const result = login(email, password, false);

    if (result.success) {
      toast.success(`Welcome ${result.user?.name || 'User'}!`);
      navigate('/');
    } else {
      toast.error(result.message || 'Invalid email or password');
    }

    setIsLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
    toast.success('📋 Password copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-oric-light-blue via-blue-50 to-purple-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-oric-navy via-oric-blue to-oric-royal px-4 sm:px-6 py-4 sm:py-6 text-center">
            <div className="flex justify-center mb-2 sm:mb-3">
              <img 
                src="https://media.licdn.com/dms/image/v2/D4D0BAQGxKTAJAKoPSA/company-logo_200_200/B4DZfo9EQtHkAU-/0/1751960012437?e=2147483647&v=beta&t=yyCBiw0f0esKh9ZHFOJkIWUmS-IJWZ7J1ZqiL1ZnVV4"
                alt="ORIC MUET Logo"
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-xl shadow-lg bg-white p-1 sm:p-2"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://oric.muet.edu.pk/assets/ab1-Cere0Ipv.png";
                }}
              />
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white">ORIC MUET</h1>
            <p className="text-oric-light-blue text-xs sm:text-sm mt-1">Office of Research, Innovation & Commercialization</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => {
                setActiveTab('existing');
                setShowGeneratedPw(false);
              }}
              className={`flex-1 py-2.5 sm:py-3 text-sm sm:text-base font-medium transition-all ${
                activeTab === 'existing'
                  ? 'text-oric-royal border-b-2 border-oric-gold bg-oric-light-blue'
                  : 'text-gray-500 hover:text-oric-navy hover:bg-oric-light-blue/50'
              }`}
            >
              👤 Existing User
            </button>
            <button
              onClick={() => {
                setActiveTab('new');
                setShowGeneratedPw(false);
                setGeneratedPassword('');
                setEmail('');
                setPassword('');
              }}
              className={`flex-1 py-2.5 sm:py-3 text-sm sm:text-base font-medium transition-all ${
                activeTab === 'new'
                  ? 'text-oric-royal border-b-2 border-oric-gold bg-oric-light-blue'
                  : 'text-gray-500 hover:text-oric-navy hover:bg-oric-light-blue/50'
              }`}
            >
              ✨ New User
            </button>
          </div>

          <div className="p-4 sm:p-6">
            {/* Existing User Form */}
            {activeTab === 'existing' && (
              <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
                {showGeneratedPw && generatedPassword && (
                  <div className="p-4 bg-gradient-to-r from-green-50 to-oric-light-blue border-2 border-oric-success rounded-lg shadow-md">
                    <p className="text-sm font-semibold text-oric-success mb-2 flex items-center gap-2">
                      <span className="text-lg">✅</span> Your Auto-Generated Password
                    </p>
                    <p className="text-xs text-gray-600 mb-2">
                      Copy this password and use it below to sign in.
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <input
                        type="text"
                        value={generatedPassword}
                        readOnly
                        className="flex-1 px-3 py-2.5 bg-white border-2 border-oric-royal rounded-lg font-mono text-sm sm:text-base font-bold text-oric-navy"
                      />
                      <button
                        type="button"
                        onClick={copyToClipboard}
                        className="px-4 py-2.5 bg-oric-royal text-white rounded-lg hover:bg-oric-blue transition-colors text-sm font-medium"
                      >
                        📋 Copy
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-oric-dark-gray mb-1 sm:mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    className="w-full px-3 sm:px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none text-sm sm:text-base"
                    placeholder="your.email@students.muet.edu.pk"
                    required
                  />
                  {emailValidation && emailValidation.valid && (
                    <p className="text-xs text-oric-success mt-1 flex items-center gap-1">
                      ✅ Valid MUET email - {emailValidation.roleName}
                    </p>
                  )}
                  {email && emailValidation && !emailValidation.valid && (
                    <p className="text-xs text-oric-danger mt-1 flex items-center gap-1">
                      ❌ {emailValidation.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-oric-dark-gray mb-1 sm:mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-oric-royal focus:border-oric-royal outline-none pr-10 text-sm sm:text-base"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-oric-navy"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-oric-royal rounded border-gray-300 focus:ring-oric-royal" />
                    <span className="text-xs sm:text-sm text-gray-600">Remember me</span>
                  </label>
                  <button type="button" className="text-xs sm:text-sm text-oric-royal hover:text-oric-navy hover:underline text-left sm:text-right">
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-oric-royal text-white py-2.5 sm:py-3 rounded-lg hover:bg-oric-blue transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base shadow-oric-hover"
                >
                  {isLoading ? 'Signing in...' : '🔑 Sign In'}
                </button>

                <div className="text-center text-xs sm:text-sm text-gray-500">
                  Don't have an account?{' '}
                  <button type="button" onClick={() => setActiveTab('new')} className="text-oric-royal hover:text-oric-navy font-medium hover:underline">
                    Create account
                  </button>
                </div>
              </form>
            )}

            {/* ✅ New User Form - INSTANT Auto-login */}
            {activeTab === 'new' && (
              <div className="space-y-4 sm:space-y-5">
                <div className="text-center mb-2">
                  <h2 className="text-base sm:text-lg font-semibold text-oric-navy">✨ Create Account</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter your official MUET email — a secure password will be generated for you
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-oric-dark-gray mb-1 sm:mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    className={`w-full px-3 sm:px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-oric-royal outline-none text-sm sm:text-base ${
                      emailValidation?.valid ? 'border-oric-success bg-green-50' : 
                      emailValidation && !emailValidation.valid ? 'border-oric-danger bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="your.email@students.muet.edu.pk"
                  />
                  {emailValidation?.valid && (
                    <p className="text-xs text-oric-success mt-1 flex items-center gap-1">
                      ✅ Valid {emailValidation.roleName} email
                    </p>
                  )}
                  {emailValidation && !emailValidation.valid && (
                    <div className="mt-2 p-3 bg-red-50 border border-oric-danger rounded-lg">
                      <p className="text-sm text-oric-danger font-medium whitespace-pre-line">
                        {emailValidation.message}
                      </p>
                    </div>
                  )}
                  <div className="mt-2 p-2 bg-oric-light-blue border border-oric-royal/30 rounded-lg">
                    <p className="text-xs font-medium text-oric-navy">📝 Accepted Formats:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 mt-0.5 text-[10px] text-oric-blue">
                      <div>🎓 Bachelor: 24bscs048@students.muet.edu.pk</div>
                      <div>🎓 Master's: 23msee008@students.muet.edu.pk</div>
                      <div>🔬 PhD: 24phdcs012@students.muet.edu.pk</div>
                      <div>👨‍🏫 Faculty: name@faculty.muet.edu.pk</div>
                      <div className="sm:col-span-2">⚙️ Admin: name@admin.muet.edu.pk</div>
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 text-oric-royal rounded border-gray-300 focus:ring-oric-royal"
                  />
                  <span className="text-xs sm:text-sm text-gray-600">
                    I agree to the Terms & Privacy Policy
                  </span>
                </label>

                <button
                  type="button"
                  onClick={handleCreateAccount}
                  disabled={!emailValidation?.valid || !agreeTerms || isLoading}
                  className="w-full bg-oric-gold text-oric-navy py-2.5 sm:py-3 rounded-lg hover:bg-oric-dark-gold transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base shadow-oric-gold"
                >
                  {isLoading ? 'Creating Account...' : '🚀 Create Account'}
                </button>

                <div className="text-center text-xs sm:text-sm text-gray-500 pt-2">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setActiveTab('existing')} className="text-oric-royal hover:text-oric-navy font-medium hover:underline">
                    Sign in
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-oric-navy px-4 sm:px-6 py-3 border-t border-oric-blue/30">
            <p className="text-xs text-center text-oric-light-blue">
              © 2024 ORIC MUET Office of Research, Innovation & Commercialization
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;