
// import React, { useState } from 'react';
// import './Register.css';

// const Register = ({ onBackToLogin, onRegisterSuccess }) => {
//   const [formData, setFormData] = useState({
//     fullName: '', // Added fullName to match your DB schema
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
    
//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match!");
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       const response = await fetch('http://localhost:5000/api/auth/register-customer', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           fullName: formData.fullName,
//           email: formData.email,
//           password: formData.password
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         onRegisterSuccess(formData.email);
//         // alert("Registration Successful! Please sign in.");
//         // onBackToLogin(); // Go back to Login screen instead of OTP screen
//       } else {
//         setError(data.error || 'Registration failed.');
//       }
//     } catch (err) {
//       setError('Connection error.');
//     } finally {
//       setLoading(false);
//     }
// };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <div className="auth-header">
//           <h2>Create Account</h2>
//           <p>Join the SEWA Logistics dashboard</p>
//         </div>

//         <form onSubmit={handleSubmit} className="auth-form">
//           {error && <p className="error-message" style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          
//           <div className="input-group">
//             <label>Full Name</label>
//             <input 
//               type="text" 
//               placeholder="Enter your full name" 
//               required
//               value={formData.fullName}
//               onChange={(e) => setFormData({...formData, fullName: e.target.value})}
//             />
//           </div>

//           <div className="input-group">
//             <label>Work Email</label>
//             <input 
//               type="email" 
//               placeholder="e.g. name@company.com" 
//               required
//               value={formData.email}
//               onChange={(e) => setFormData({...formData, email: e.target.value})}
//             />
//           </div>

//           <div className="input-group">
//             <label>Password</label>
//             <input 
//               type="password" 
//               placeholder="Min. 8 characters" 
//               required
//               value={formData.password}
//               onChange={(e) => setFormData({...formData, password: e.target.value})}
//             />
//           </div>

//           <div className="input-group">
//             <label>Confirm Password</label>
//             <input 
//               type="password" 
//               placeholder="Re-type password" 
//               required
//               value={formData.confirmPassword}
//               onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
//             />
//           </div>

//           <button type="submit" className="register-btn" disabled={loading}>
//             {loading ? 'Sending Verification Code...' : 'Create Account'}
//           </button>
//         </form>

//         <div className="auth-footer">
//           <p>Already have an account?</p>
//           <button className="back-to-login" onClick={onBackToLogin}>
//             Sign In instead
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState } from 'react';
import '../styles/LoginPage.css';  // shared auth layout and form styles (lg- classes)
import '../styles/Register.css';   // register-only extras (rg- classes)

/* ---------- Small inline icons (no extra dependency) ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  width: 18,
  height: 18,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const UserIcon = () => (
  <svg className="lg-icon" {...iconProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

const MailIcon = () => (
  <svg className="lg-icon" {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const LockIcon = () => (
  <svg className="lg-icon" {...iconProps}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const EyeIcon = () => (
  <svg {...iconProps}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg {...iconProps}>
    <path d="M3 3l18 18" />
    <path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.5-1" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

const AlertIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5h.01" />
  </svg>
);

/* Decorative steps shown on the brand panel (matches your real flow) */
const steps = [
  { label: 'Create your account', done: true },
  { label: 'Verify your email', done: false },
  { label: 'Sign in to your dashboard', done: false },
];

// 🌟 Destructure formData and setFormData from props
const Register = ({ onBackToLogin, onRegisterSuccess, formData, setFormData }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // live hint while typing (the submit check below is unchanged)
  const passwordsMismatch =
    formData.confirmPassword.length > 0 && formData.password !== formData.confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await fetch('https://sewaro-backend.onrender.com/api/auth/register-customer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // 🌟 We pass the email up so VerifyOTP knows where to track the matching token map keys
        onRegisterSuccess(formData.email);
      } else {
        setError(data.error || 'Registration failed.');
      }
    } catch (err) {
      setError('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg-page">
      {/* ---------- Brand panel (hidden on small screens) ---------- */}
      <aside className="lg-brand">
        <div className="lg-brand-top">
          <span className="lg-eyebrow">New account</span>
          <h2 className="lg-brand-title">Create an account to manage your shipments.</h2>
          <p className="lg-brand-text">
            We will email you a verification code to confirm your address before you sign in.
          </p>
        </div>

        <ol className="lg-route" aria-hidden="true">
          {steps.map((step) => (
            <li key={step.label} className={step.done ? 'lg-route-item is-done' : 'lg-route-item'}>
              <span className="lg-route-dot" />
              <span className="lg-route-label">{step.label}</span>
            </li>
          ))}
        </ol>

        <p className="lg-brand-foot">Namaste Sewaro Cargo Service Pvt. Ltd.</p>
      </aside>

      {/* ---------- Form panel ---------- */}
      <main className="lg-form-wrap">
        <div className="lg-form-inner">
          <h1 className="lg-title">Create account</h1>
          <p className="lg-subtitle">Enter your details to get started.</p>

          <form onSubmit={handleSubmit} className="lg-form rg-form">
            {error && (
              <div className="lg-alert" role="alert" id="rg-error">
                <AlertIcon />
                <span>{error}</span>
              </div>
            )}

            <div className="lg-group">
              <label className="lg-label" htmlFor="rg-name">Full name</label>
              <div className="lg-field">
                <UserIcon />
                <input
                  id="rg-name"
                  className="lg-input"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  value={formData.fullName}
                  // 🌟 Directly update parent state mapping
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>

            <div className="lg-group">
              <label className="lg-label" htmlFor="rg-email">Email address</label>
              <div className="lg-field">
                <MailIcon />
                <input
                  id="rg-email"
                  className="lg-input"
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  inputMode="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="lg-group">
              <label className="lg-label" htmlFor="rg-password">Password</label>
              <div className="lg-field">
                <LockIcon />
                <input
                  id="rg-password"
                  className="lg-input lg-input-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  aria-describedby="rg-password-hint"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="lg-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              <p className="rg-hint" id="rg-password-hint">Use at least 8 characters.</p>
            </div>

            <div className="lg-group">
              <label className="lg-label" htmlFor="rg-confirm">Confirm password</label>
              <div className="lg-field">
                <LockIcon />
                <input
                  id="rg-confirm"
                  className="lg-input lg-input-password"
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Re-type password"
                  autoComplete="new-password"
                  required
                  aria-invalid={passwordsMismatch ? 'true' : undefined}
                  aria-describedby={passwordsMismatch ? 'rg-confirm-hint' : undefined}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
                <button
                  type="button"
                  className="lg-toggle"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? 'Hide confirmed password' : 'Show confirmed password'}
                  aria-pressed={showConfirm}
                >
                  {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {passwordsMismatch && (
                <p className="rg-hint is-error" id="rg-confirm-hint" aria-live="polite">
                  Passwords do not match.
                </p>
              )}
            </div>

            <button type="submit" className="lg-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="lg-spinner" aria-hidden="true" />
                  Sending verification code...
                </>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          <p className="lg-switch">
            Already have an account?{' '}
            <button type="button" className="lg-link" onClick={onBackToLogin}>
              Sign in
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;