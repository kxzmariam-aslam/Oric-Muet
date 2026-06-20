import React, { useState } from 'react';
import { Mail, CheckCircle, XCircle, ChevronLeft, Eye, EyeOff, Copy, Check } from 'lucide-react';
import { validateMUETEmail } from '../../utils/emailValidator';
import { generateSecurePassword } from '../../utils/passwordGenerator';

const NewUserForm = ({ onSubmit, onBack, loading }) => {
  const [email, setEmail] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [emailValidation, setEmailValidation] = useState(null);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordGenerated, setPasswordGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    setPasswordGenerated(false);
    setGeneratedPassword('');
    
    if (newEmail) {
      const validation = validateMUETEmail(newEmail);
      setEmailValidation(validation);
    } else {
      setEmailValidation(null);
    }
  };

  const handleGeneratePassword = () => {
    if (emailValidation?.valid && agreeTerms) {
      const newPassword = generateSecurePassword();
      setGeneratedPassword(newPassword);
      setPasswordGenerated(true);
      
      // ✅ Call onSubmit to create account
      onSubmit(email);
    }
  };

  const handleCopyPassword = async () => {
    await navigator.clipboard.writeText(generatedPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    onSubmit(email);
  };

  const isValid = emailValidation?.valid && agreeTerms;

  // Get dynamic example based on input
  const getDynamicExample = () => {
    if (email) {
      const [localPart] = email.split('@');
      if (/^\d{2}[a-z]{2,3}\d{3}$/.test(localPart)) {
        return `✓ Format looks correct: ${localPart}@students.muet.edu.pk`;
      } else if (localPart.includes('@')) {
        return `Enter a valid MUET email`;
      } else {
        return `Example: ${localPart || '24bscs048'}@students.muet.edu.pk`;
      }
    }
    return `Example: 24bscs048@students.muet.edu.pk (Bachelor's Student)`;
  };

  // Get suggested format
  const getSuggestedFormat = () => {
    if (email && !email.includes('@')) {
      return `💡 Tip: Try ${email}@students.muet.edu.pk`;
    }
    return null;
  };

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-gray-500 hover:text-oric-navy mb-6 transition-colors"
      >
        <ChevronLeft size={16} />
        Back to selection
      </button>

      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-oric-navy">✨ Create New Account</h2>
        <p className="text-gray-500 text-sm mt-1">Enter your official MUET email address</p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-oric-dark-gray mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              className={`w-full pl-10 pr-10 py-2 border rounded-oric-sm focus:ring-2 focus:ring-oric-royal outline-none transition-all ${
                emailValidation?.valid
                  ? 'border-oric-success bg-green-50'
                  : emailValidation && !emailValidation.valid
                  ? 'border-oric-danger bg-red-50'
                  : 'border-gray-300'
              }`}
              placeholder="24bscs048@students.muet.edu.pk"
            />
            {emailValidation?.valid && (
              <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-oric-success" size={18} />
            )}
            {emailValidation && !emailValidation.valid && (
              <XCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-oric-danger" size={18} />
            )}
          </div>
          
          {/* Dynamic example text */}
          <p className="text-xs text-gray-500 mt-1">
            {getDynamicExample()}
          </p>
          
          {/* Suggested format */}
          {getSuggestedFormat() && (
            <p className="text-xs text-oric-royal mt-1 font-medium">
              {getSuggestedFormat()}
            </p>
          )}
          
          {emailValidation?.valid ? (
            <p className="text-xs text-oric-success mt-1">
              ✓ {emailValidation.message} - Role: {emailValidation.roleName}
            </p>
          ) : emailValidation && !emailValidation.valid ? (
            <div className="mt-2 p-3 bg-red-50 border border-oric-danger rounded-lg">
              <p className="text-sm text-oric-danger font-medium">❌ {emailValidation.message}</p>
              <p className="text-xs text-oric-danger mt-1">
                <strong>Accepted formats:</strong><br />
                • Bachelor: 24bscs048@students.muet.edu.pk<br />
                • Master's: 23mese008@students.muet.edu.pk<br />
                • PhD: 24phdcs012@students.muet.edu.pk<br />
                • Faculty: name@faculty.muet.edu.pk<br />
                • Admin: name@admin.muet.edu.pk
              </p>
            </div>
          ) : null}
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 text-oric-royal rounded border-gray-300 focus:ring-oric-royal"
          />
          <span className="text-sm text-gray-600">
            I agree to the Terms and Conditions
          </span>
        </label>

        {/* Generate Password Button */}
        <button
          type="button"
          onClick={handleGeneratePassword}
          disabled={!isValid || loading}
          className="w-full bg-oric-gold text-oric-navy py-2.5 rounded-lg hover:bg-oric-dark-gold transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-oric-gold"
        >
          {loading ? 'Creating Account...' : '🚀 Generate Password'}
        </button>

        {/* ✅ Generated Password Section */}
        {passwordGenerated && generatedPassword && (
          <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-oric-light-blue border-2 border-oric-success rounded-lg shadow-md">
            <p className="text-sm font-semibold text-oric-success mb-2 flex items-center gap-2">
              <span className="text-lg">✅</span> Password Generated Successfully!
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={generatedPassword}
                  readOnly
                  className="w-full px-3 py-2 bg-white border-2 border-oric-royal rounded-lg font-mono text-sm font-bold text-oric-navy"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-oric-navy"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button
                type="button"
                onClick={handleCopyPassword}
                className="px-4 py-2 bg-oric-royal text-white rounded-lg hover:bg-oric-blue transition-colors text-sm font-medium flex items-center gap-1 flex-shrink-0"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="mt-3 p-2 bg-oric-gold/10 border border-oric-gold rounded-lg text-xs text-oric-navy">
              ⚠️ <strong>Important:</strong> Save this password! You will need it to login.
            </div>
            <button
              type="button"
              onClick={handleContinue}
              className="mt-3 w-full bg-oric-royal text-white py-2.5 rounded-lg hover:bg-oric-blue transition-colors font-medium shadow-oric-hover"
            >
              Continue to Login →
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default NewUserForm;