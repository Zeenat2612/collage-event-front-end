import React, { useState } from 'react';
import { loginUser } from '../../api/authApi';
import campusBg from '../../assets/kalsekar_campus_bg.jpg';
import eventsCrestLogo from '../../assets/events_crest_logo.jpg';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Users,
  ShieldCheck,
  Building,
  KeyRound,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';
import './LoginPage.css';

const GoogleIcon = () => (
  <svg className="google-icon-svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.97 0 12s.46 3.84 1.26 5.42l4.02-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

export default function LoginPage({
  onLogin,
  theme,
  toggleTheme
}) {
  const [selectedRole, setSelectedRole] = useState('user'); // 'user' | 'organizer' | 'admin'
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Pre-configured accounts for testing & demo
  const demoAccounts = {
    user: {
      email: 'zeenat@college.edu',
      pass: 'user123',
      name: 'Zeenat'
    },
    organizer: {
      email: 'organizer@college.edu',
      pass: 'org123',
      name: 'Event Club'
    },
    admin: {
      email: 'admin@college.edu',
      pass: 'admin123',
      name: 'Admin'
    }
  };

  // Login fields empty by default (show placeholders only)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Signup fields
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI state
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [googleNotice, setGoogleNotice] = useState(false);

  // Switching role updates role state and pre-fills credentials
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setErrorMessage('');
    setSuccessMessage('');
    setEmail(demoAccounts[role].email);
    setPassword(demoAccounts[role].pass);
  };

  const handleGoogleSignIn = () => {
    setGoogleNotice(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (authMode === 'login') {
      if (!email.trim() || !password.trim()) {
        setErrorMessage('Please provide both email and password.');
        return;
      }

      setLoading(true);

      try {
        // Call FastAPI backend: POST /api/auth/login
        const response = await loginUser(email.trim(), password.trim(), selectedRole);

        if (response?.access_token) {
          localStorage.setItem('access_token', response.access_token);
        }
        if (response?.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }

        const backendUser = response?.user || {};
        const derivedName =
          backendUser.name ||
          backendUser.full_name ||
          (email.includes('@')
            ? email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1)
            : demoAccounts[selectedRole].name);

        onLogin({
          role: backendUser.role || selectedRole,
          email: backendUser.email || email.trim(),
          name: derivedName
        });
      } catch (err) {
        // Fallback for offline demo testing if backend is offline
        if (
          (err.message?.toLowerCase().includes('failed to fetch') ||
            err.message?.toLowerCase().includes('networkerror') ||
            err.message?.toLowerCase().includes('load failed')) &&
          email.trim() === demoAccounts[selectedRole].email &&
          password.trim() === demoAccounts[selectedRole].pass
        ) {
          localStorage.setItem('access_token', 'demo_token_' + selectedRole);
          localStorage.setItem(
            'user',
            JSON.stringify({
              role: selectedRole,
              email: email.trim(),
              name: demoAccounts[selectedRole].name
            })
          );
          onLogin({
            role: selectedRole,
            email: email.trim(),
            name: demoAccounts[selectedRole].name
          });
          return;
        }

        setLoading(false);
        setErrorMessage(err.message || 'Login failed. Please check your credentials.');
      }
    } else {
      // Registration flow
      if (!fullName.trim() || !email.trim() || !password.trim()) {
        setErrorMessage('Please fill out all required fields.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setErrorMessage('Password must be at least 6 characters long.');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSuccessMessage('Account created successfully! Logging you in...');
        setTimeout(() => {
          onLogin({
            role: selectedRole,
            email: email.trim(),
            name: fullName.trim(),
            department: department.trim()
          });
        }, 700);
      }, 600);
    }
  };

  return (
    <div className="login-root-container">
      {/* Full-bleed campus background with soft light overlay */}
      <div className="login-bg-layer" aria-hidden="true">
        <img
          src={campusBg}
          alt=""
          className="login-bg-img"
        />
        <div className="login-bg-overlay" />
      </div>

      {/* Decorative Corner Waves matching Reference */}
      <svg
        className="corner-accent corner-accent-tl"
        viewBox="0 0 220 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,0 L165,0 C115,48 92,115 0,185 Z" fill="#c4b5fd" opacity="0.55" />
        <path d="M0,0 L125,0 C78,38 58,95 0,150 Z" fill="#8b5cf6" opacity="0.82" />
      </svg>

      <svg
        className="corner-accent corner-accent-br"
        viewBox="0 0 360 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,180 C120,115 245,85 360,30 L360,180 Z" fill="#ddd6fe" opacity="0.7" />
        <path d="M220,180 C275,135 318,118 360,72 L360,180 Z" fill="#7c3aed" opacity="0.85" />
      </svg>

      <div className="login-page-shell">
        {/* ══════════════ TOP BAR — Branding & Tagline ══════════════ */}
        <header className="login-top-bar">
          <div className="top-brand-lockup">
            <div className="top-brand-crest-wrap">
              <img
                src={eventsCrestLogo}
                alt="College Events Logo"
                className="top-brand-crest-img"
              />
            </div>
            <span className="top-brand-divider" aria-hidden="true" />
            <div className="top-brand-text">
              <span>College Event</span>
              <span>Management System</span>
            </div>
          </div>

          <div className="top-tagline-wrap">
            <span className="top-tagline-text">Plan • Organize • Celebrate</span>
            <svg
              className="top-tagline-swoosh"
              viewBox="0 0 240 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 16 C75 6, 165 4, 234 9"
                stroke="url(#taglineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="taglineGrad" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.2" />
                  <stop offset="45%" stopColor="#6366f1" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.45" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </header>

        {/* ══════════════ MAIN CONTENT — Left Welcome & Right Login Card ══════════════ */}
        <div className="login-main-grid">
          {/* ── Left Welcome Copy ── */}
          <section className="login-left-panel">
            <div className="left-hero-copy">
              <p className="hero-welcome-line">Welcome to</p>
              <h1 className="hero-main-heading">
                <span className="hero-heading-row">
                  College <span className="hero-highlight-purple">Event</span>
                </span>
                <span className="hero-heading-row">Management System</span>
              </h1>

              <div className="hero-pillars-wrap">
                <p className="hero-pillars-text">Discover. Register. Participate.</p>
                <span className="hero-pillars-underline" aria-hidden="true" />
              </div>

              <div className="hero-script-quote-wrap">
                <p className="hero-script-quote">
                  Let&apos;s make every event
                  <br />
                  memorable together!
                </p>
                <svg
                  className="hero-quote-swoosh"
                  viewBox="0 0 260 26"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 20 C82 9, 178 4, 254 8"
                    stroke="#0f2357"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </section>

          {/* ── Right Floating White Card ── */}
          <main className="login-right-panel">
            <div className="login-card">
              <div className="login-card-top-rule" aria-hidden="true" />

              {/* Header: Welcome & Subtitle */}
              <div className="login-header">
                <h2 className="login-title">Welcome</h2>
                <p className="login-subtitle">Sign in to continue to your account</p>
              </div>

              {/* Role Selection: Pill Buttons matching Reference */}
              <div className="role-selector-container" role="tablist" aria-label="Role Selection">
                <button
                  type="button"
                  className={`role-tab-btn ${selectedRole === 'user' ? 'active' : ''}`}
                  onClick={() => handleRoleSelect('user')}
                  role="tab"
                  aria-selected={selectedRole === 'user'}
                >
                  <User size={15} className="role-tab-icon" />
                  <span>Student / User</span>
                </button>
                <button
                  type="button"
                  className={`role-tab-btn ${selectedRole === 'organizer' ? 'active' : ''}`}
                  onClick={() => handleRoleSelect('organizer')}
                  role="tab"
                  aria-selected={selectedRole === 'organizer'}
                >
                  <Users size={15} className="role-tab-icon" />
                  <span>Organizer</span>
                </button>
                <button
                  type="button"
                  className={`role-tab-btn ${selectedRole === 'admin' ? 'active' : ''}`}
                  onClick={() => handleRoleSelect('admin')}
                  role="tab"
                  aria-selected={selectedRole === 'admin'}
                >
                  <ShieldCheck size={15} className="role-tab-icon" />
                  <span>Admin</span>
                </button>
              </div>

              {/* Auth Tabs: Sign In | New Registration */}
              <div className="auth-tabs-row">
                <button
                  type="button"
                  className={`auth-tab-link ${authMode === 'login' ? 'active' : ''}`}
                  onClick={() => {
                    setAuthMode('login');
                    setErrorMessage('');
                  }}
                >
                  Sign In
                </button>
                <span className="auth-tabs-divider">|</span>
                <button
                  type="button"
                  className={`auth-tab-link ${authMode === 'signup' ? 'active' : ''}`}
                  onClick={() => {
                    setAuthMode('signup');
                    setErrorMessage('');
                  }}
                >
                  New Registration
                </button>
              </div>

              {/* Error & Success Notifications */}
              {errorMessage && (
                <div className="login-alert alert-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="login-alert alert-success" role="alert">
                  <CheckCircle2 size={16} />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Form */}
              <form className="login-form" onSubmit={handleFormSubmit}>
                {authMode === 'signup' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="reg-fullname" className="sr-only">
                        Full Name
                      </label>
                      <div className="input-field-wrapper">
                        <User size={18} className="field-icon" />
                        <input
                          id="reg-fullname"
                          type="text"
                          className="form-input"
                          placeholder="Full Name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="reg-dept" className="sr-only">
                        {selectedRole === 'organizer'
                          ? 'Department / Club Name'
                          : 'College Department / Year'}
                      </label>
                      <div className="input-field-wrapper">
                        <Building size={18} className="field-icon" />
                        <input
                          id="reg-dept"
                          type="text"
                          className="form-input"
                          placeholder={
                            selectedRole === 'organizer'
                              ? 'Department / Club Name'
                              : 'College Department / Year'
                          }
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label htmlFor="login-email" className="sr-only">
                    Email ID
                  </label>
                  <div className="input-field-wrapper">
                    <Mail size={18} className="field-icon" />
                    <input
                      id="login-email"
                      type="email"
                      className="form-input"
                      placeholder="Email ID"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="login-password" className="sr-only">
                    Password
                  </label>
                  <div className="input-field-wrapper">
                    <Lock size={18} className="field-icon" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div className="form-group">
                    <label htmlFor="reg-confirmpass" className="sr-only">
                      Confirm Password
                    </label>
                    <div className="input-field-wrapper">
                      <KeyRound size={18} className="field-icon" />
                      <input
                        id="reg-confirmpass"
                        type={showPassword ? 'text' : 'password'}
                        className="form-input"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Login Button with Blue-Purple Gradient & Arrow */}
                <button
                  type="submit"
                  className="submit-login-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="btn-loading">
                      <span className="login-spinner" />
                      <span>Please wait...</span>
                    </span>
                  ) : (
                    <>
                      <span>{authMode === 'login' ? 'Login' : 'Complete Registration'}</span>
                      <ArrowRight size={18} className="btn-arrow-icon" />
                    </>
                  )}
                </button>
              </form>

              {/* Google Authentication Section matching Reference */}
              {authMode === 'login' && (
                <div className="google-auth-section">
                  <div className="or-divider">
                    <span className="divider-line" />
                    <span className="divider-text">or</span>
                    <span className="divider-line" />
                  </div>

                  <button
                    type="button"
                    className="google-btn"
                    onClick={handleGoogleSignIn}
                  >
                    <GoogleIcon />
                    <span>Continue with Google</span>
                  </button>

                  {googleNotice && (
                    <div className="google-notice-box" role="alert">
                      <Info size={16} className="notice-icon" />
                      <span>
                        Google Sign-In is not enabled on the server yet. Please sign in using your campus credentials.
                      </span>
                      <button
                        type="button"
                        className="notice-close"
                        onClick={() => setGoogleNotice(false)}
                        aria-label="Dismiss"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
