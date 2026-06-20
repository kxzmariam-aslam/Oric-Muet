import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, ChevronLeft, Key, Copy, Check, AlertCircle } from 'lucide-react';
import { generateSecurePassword } from '../../utils/passwordGenerator';

const ExistingUserForm = ({ onSubmit, onBack, loading, initialEmail = '' }) => {
  const [email, setEmail]                         = useState(initialEmail);
  const [typedPassword, setTypedPassword]         = useState('');
  const [showTyped, setShowTyped]                 = useState(false);

  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showGenerated, setShowGenerated]         = useState(false);
  const [copied, setCopied]                       = useState(false);

  // 'idle' → user typing
  // 'invalid' → user submitted typed password → show error + auto-generate
  // 'ready' → generated password shown, ready to login
  const [step, setStep] = useState('idle');

  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (initialEmail) setEmail(initialEmail);
  }, [initialEmail]);

  // ── Step 1: user types their own password ──────────────────────────────
  const handlePasswordChange = (e) => {
    setTypedPassword(e.target.value);
    // If they edit after seeing error, reset to idle
    if (step === 'invalid' || step === 'ready') {
      setStep('idle');
      setGeneratedPassword('');
      setCopied(false);
    }
  };

  // ── Step 2: Sign In clicked → block typed password → auto-generate ─────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return;

    // If no password typed at all
    if (!typedPassword.trim()) {
      alert('Please enter your password first.');
      return;
    }

    // Typed password → INVALID → auto-generate
    const newPass = generateSecurePassword();
    setGeneratedPassword(newPass);
    setStep('invalid'); // show red on typed field + green generated block
    setCopied(false);
  };

  // ── Step 3: Copy generated password ───────────────────────────────────
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPassword);
    } catch {
      const el = document.createElement('textarea');
      el.value = generatedPassword;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Step 4: Login with generated password ─────────────────────────────
  const handleLoginWithGenerated = () => {
    if (generatedPassword && email) {
      onSubmit(email, generatedPassword);
    }
  };

  const isInvalidStep = step === 'invalid';

  return (
    <div>
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ChevronLeft size={16} />
        Back to selection
      </button>

      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Sign In to Your Account</h2>
        <p className="text-gray-500 text-sm mt-1">Enter your MUET email and password</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ── Email ── */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="your.email@students.muet.edu.pk"
              required
            />
          </div>
        </div>

        {/* ── Typed Password (Step 1) ── */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showTyped ? 'text' : 'password'}
              value={typedPassword}
              onChange={handlePasswordChange}
              className={`w-full pl-10 pr-10 py-2 border rounded-lg outline-none transition-all
                ${isInvalidStep
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                }`}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowTyped(!showTyped)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showTyped ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* ── Invalid message (Step 2) ── */}
          {isInvalidStep && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-red-700 font-semibold">
                  ❌ Your password is invalid!
                </p>
                <p className="text-xs text-red-600 mt-0.5">
                  System has auto-generated a secure password for you. Use it below to login.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-600">Remember me for 30 days</span>
          </label>
        </div>

        {/* Sign In button — only visible before step 2 */}
        {!isInvalidStep && (
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg
                       hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        )}
      </form>

      {/* ── Generated Password Block (Step 3 & 4) ── */}
      {isInvalidStep && generatedPassword && (
        <div className="mt-4 p-4 bg-green-50 border-2 border-green-400 rounded-xl shadow-sm">

          {/* Label */}
          <p className="text-sm font-semibold text-green-800 mb-3 flex items-center gap-2">
            <Key size={16} className="text-green-600" />
            System Generated Password
          </p>

          {/* Password display with copy */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type={showGenerated ? 'text' : 'password'}
                value={generatedPassword}
                readOnly
                className="w-full px-3 py-2.5 bg-white border-2 border-green-400 rounded-lg
                           font-mono text-sm font-bold text-blue-700 select-all pr-10"
              />
              <button
                type="button"
                onClick={() => setShowGenerated(!showGenerated)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showGenerated ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <button
              onClick={handleCopy}
              className={`px-3 py-2.5 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium
                ${copied
                  ? 'bg-green-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          {/* Save warning */}
          <div className="mt-2.5 p-2 bg-yellow-50 border border-yellow-200 rounded-lg text-xs text-yellow-800">
            ⚠️ Save this password — you will need it for future logins.
          </div>

          {/* Login button (Step 4) */}
          <button
            onClick={handleLoginWithGenerated}
            disabled={loading}
            className="mt-3 w-full bg-green-600 text-white py-2.5 rounded-lg
                       hover:bg-green-700 transition-all font-medium
                       disabled:opacity-50 flex items-center justify-center gap-2
                       shadow-sm hover:shadow-md"
          >
            {loading ? 'Logging in...' : '🔓 Login with Generated Password →'}
          </button>

          {/* Try again link */}
          <button
            type="button"
            onClick={() => {
              setStep('idle');
              setTypedPassword('');
              setGeneratedPassword('');
              setCopied(false);
            }}
            className="mt-2 w-full text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Try with a different email
          </button>
        </div>
      )}

      {/* Info note */}
      {!isInvalidStep && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-500 border border-gray-200">
          <p className="font-medium text-gray-600 mb-1">ℹ️ Note:</p>
          <p>Enter any password and click Sign In. The system will auto-generate a secure password for you.</p>
        </div>
      )}
    </div>
  );
};

export default ExistingUserForm;