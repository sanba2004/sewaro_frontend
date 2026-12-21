

// import React from 'react';

// const LoginPage = ({ onSignIn }) => {
//   return (
//     <div className="login-screen">
//       <div className="login-card">
//         <h2>Operator Login</h2>
//         <p>Enter your credentials to access the dashboard</p>
        
//         {/* We use onSubmit on the form to handle the click */}
//         <form className="login-form" onSubmit={onSignIn}>
//           <div className="input-group">
//             <label>Agent ID</label>
//             <input type="text" placeholder="e.g. SEWA-101"  />{/*required*/}
//           </div>
          
//           <div className="input-group">
//             <label>Password</label>
//             <input type="password" placeholder="••••••••"  />{/*required*/}
//           </div>
          
//           <button type="submit" className="submit-btn">
//             Sign In
//           </button>
//           <div className="login-footer">
//             <p>Don't have an account?</p>
//             <button 
//               className="create-acc-btn" 
//               onClick={() => setAuthMode('register')} // Assuming you use a state to toggle views
//             >
//               Create Account
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;\




// import React, { useState } from 'react';

// const LoginPage = ({ onSignIn, onGoToRegister }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const response = await fetch('https://sewaro-backend.onrender.com/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         localStorage.setItem('sewa_user', JSON.stringify(data.user));
//         // If login is successful, pass the user data back to App.jsx
//         onSignIn(data.user); 
//       } else {
//         setError(data.error || 'Invalid credentials');
//       }
//     } catch (err) {
//       setError('Server connection failed. Is the backend running?');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-screen">
//       <div className="login-card">
//         <h2>Operator Login</h2>
//         <p>Enter your credentials to access the dashboard</p>
        
//         <form className="login-form" onSubmit={handleLogin}>
//           {error && <p style={{ color: '#ff4d4d', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}
          
//           <div className="input-group">
//             <label>Email Address</label>
//             <input 
//               type="email" 
//               placeholder="e.g. name@company.com" 
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required 
//             />
//           </div>
          
//           <div className="input-group">
//             <label>Password</label>
//             <input 
//               type="password" 
//               placeholder="••••••••" 
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required 
//             />
//           </div>
          
//           <button type="submit" className="submit-btn" disabled={loading}>
//             {loading ? 'Authenticating...' : 'Sign In'}
//           </button>

//           <div className="login-footer">
//             <p>Don't have an account?</p>
//             <button 
//               type="button" 
//               className="create-acc-btn" 
//               onClick={onGoToRegister}
//             >
//               Create Account
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;



// import React, { useState } from 'react';

// const LoginPage = ({ onSignIn, onGoToRegister }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const response = await fetch('https://sewaro-backend.onrender.com/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         /* 🔄 CORRECTION: Committing credentials to session storage instead of local storage */
//         sessionStorage.setItem('sewa_user', JSON.stringify(data.user));
//         sessionStorage.setItem('sewa_user_id', data.user.id || data.user.userId);
        
//         // If login is successful, pass the user data back to App.jsx
//         onSignIn(data.user); 
//       } else {
//         setError(data.error || 'Invalid credentials');
//       }
//     } catch (err) {
//       setError('Server connection failed. Is the backend running?');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-screen">
//       <div className="login-card">
//         <h2>Operator Login</h2>
//         <p>Enter your credentials to access the dashboard</p>
        
//         <form className="login-form" onSubmit={handleLogin}>
//           {error && <p style={{ color: '#ff4d4d', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}
          
//           <div className="input-group">
//             <label>Email Address</label>
//             <input 
//               type="email" 
//               placeholder="e.g. name@company.com" 
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required 
//             />
//           </div>
          
//           <div className="input-group">
//             <label>Password</label>
//             <input 
//               type="password" 
//               placeholder="••••••••" 
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required 
//             />
//           </div>
          
//           <button type="submit" className="submit-btn" disabled={loading}>
//             {loading ? 'Authenticating...' : 'Sign In'}
//           </button>

//           <div className="login-footer">
//             <p>Don't have an account?</p>
//             <button 
//               type="button" 
//               className="create-acc-btn" 
//               onClick={onGoToRegister}
//             >
//               Create Account
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;

// import React, { useState } from 'react';
// import '../styles/LoginPage.css';
// /* ---------- Small inline icons (no extra dependency) ---------- */
// const MailIcon = () => (
//   <svg className="lg-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <rect x="3" y="5" width="18" height="14" rx="2" />
//     <path d="m3 7 9 6 9-6" />
//   </svg>
// );

// const LockIcon = () => (
//   <svg className="lg-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <rect x="4" y="11" width="16" height="10" rx="2" />
//     <path d="M8 11V8a4 4 0 0 1 8 0v3" />
//   </svg>
// );

// const EyeIcon = () => (
//   <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M3 3l18 18" />
//     <path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.5-1" />
//     <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
//   </svg>
// );

// const AlertIcon = () => (
//   <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <circle cx="12" cy="12" r="9" />
//     <path d="M12 7.5v5.5M12 16.5h.01" />
//   </svg>
// );

// /* Decorative route shown on the brand panel (mirrors your tracking steps) */
// const routeSteps = [
//   { label: 'Shipment confirmed', done: true },
//   { label: 'Customs clearance, Nepal', done: true },
//   { label: 'In transit', done: true },
//   { label: 'Arrived at destination', done: false },
//   { label: 'Delivered', done: false },
// ];

// const LoginPage = ({ onSignIn, onGoToRegister, onForgotPassword }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const response = await fetch('https://sewaro-backend.onrender.com/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         /* 🔄 CORRECTION: Committing credentials to session storage instead of local storage */
//         sessionStorage.setItem('sewa_user', JSON.stringify(data.user));
//         sessionStorage.setItem('sewa_user_id', data.user.id || data.user.userId);
        
//         // If login is successful, pass the user data back to App.jsx
//         onSignIn(data.user); 
//       } else {
//         setError(data.error || 'Invalid credentials');
//       }
//     } catch (err) {
//       setError('Server connection failed. Is the backend running?');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="lg-page">
//       {/* ---------- Brand panel (hidden on small screens) ---------- */}
//       <aside className="lg-brand">
//         <div className="lg-brand-top">
//           <span className="lg-eyebrow">Shipment dashboard</span>
//           <h2 className="lg-brand-title">Track and manage your shipments in one place.</h2>
//           <p className="lg-brand-text">
//             Sign in to view shipment records, labels and tracking status.
//           </p>
//         </div>

//         <ol className="lg-route" aria-hidden="true">
//           {routeSteps.map((step) => (
//             <li key={step.label} className={step.done ? 'lg-route-item is-done' : 'lg-route-item'}>
//               <span className="lg-route-dot" />
//               <span className="lg-route-label">{step.label}</span>
//             </li>
//           ))}
//         </ol>

//         <p className="lg-brand-foot">Namaste Sewaro Cargo Service Pvt. Ltd.</p>
//       </aside>

//       {/* ---------- Form panel ---------- */}
//       <main className="lg-form-wrap">
//         <div className="lg-form-inner">
//           <h1 className="lg-title">Sign in</h1>
//           <p className="lg-subtitle">Enter your email and password to access your dashboard.</p>

//           <form className="lg-form" onSubmit={handleLogin}>
//             {error && (
//               <div className="lg-alert" role="alert" id="lg-error">
//                 <AlertIcon />
//                 <span>{error}</span>
//               </div>
//             )}

//             <div className="lg-group">
//               <label className="lg-label" htmlFor="lg-email">Email address</label>
//               <div className="lg-field">
//                 <MailIcon />
//                 <input
//                   id="lg-email"
//                   className="lg-input"
//                   type="email"
//                   name="email"
//                   placeholder="name@company.com"
//                   autoComplete="username"
//                   autoCapitalize="none"
//                   spellCheck={false}
//                   inputMode="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   aria-invalid={error ? 'true' : undefined}
//                   aria-describedby={error ? 'lg-error' : undefined}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="lg-group">
//               <div className="lg-label-row">
//                 <label className="lg-label" htmlFor="lg-password">Password</label>
//                 {onForgotPassword && (
//                   <button type="button" className="lg-link" onClick={onForgotPassword}>
//                     Forgot password?
//                   </button>
//                 )}
//               </div>
//               <div className="lg-field">
//                 <LockIcon />
//                 <input
//                   id="lg-password"
//                   className="lg-input lg-input-password"
//                   type={showPassword ? 'text' : 'password'}
//                   name="password"
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   aria-invalid={error ? 'true' : undefined}
//                   aria-describedby={error ? 'lg-error' : undefined}
//                   required
//                 />
//                 <button
//                   type="button"
//                   className="lg-toggle"
//                   onClick={() => setShowPassword((v) => !v)}
//                   aria-label={showPassword ? 'Hide password' : 'Show password'}
//                   aria-pressed={showPassword}
//                 >
//                   {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </button>
//               </div>
//             </div>

//             <button type="submit" className="lg-btn" disabled={loading}>
//               {loading ? (
//                 <>
//                   <span className="lg-spinner" aria-hidden="true" />
//                   Signing in...
//                 </>
//               ) : (
//                 'Sign in'
//               )}
//             </button>
//           </form>

//           <p className="lg-switch">
//             Don't have an account?{' '}
//             <button type="button" className="lg-link" onClick={onGoToRegister}>
//               Create account
//             </button>
//           </p>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default LoginPage;




import React, { useState } from 'react';
import '../styles/LoginPage.css';

/* ---------- Small inline icons (no extra dependency) ---------- */
const MailIcon = () => (
  <svg className="lg-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const LockIcon = () => (
  <svg className="lg-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 3l18 18" />
    <path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.5-1" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5h.01" />
  </svg>
);

/* Decorative route shown on the brand panel (mirrors your tracking steps) */
const routeSteps = [
  { label: 'Shipment confirmed', done: true },
  { label: 'Customs clearance, Nepal', done: true },
  { label: 'In transit', done: true },
  { label: 'Arrived at destination', done: false },
  { label: 'Delivered', done: false },
];

const LoginPage = ({ onSignIn, onGoToRegister, onForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('https://sewaro-backend.onrender.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        /* 🔄 CORRECTION: Committing credentials to session storage instead of local storage */
        sessionStorage.setItem('sewa_user', JSON.stringify(data.user));
        sessionStorage.setItem('sewa_user_id', data.user.id || data.user.userId);
        
        // If login is successful, pass the user data back to App.jsx
        onSignIn(data.user); 
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Server connection failed. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg-page">
      {/* ---------- Brand panel (hidden on small screens) ---------- */}
      <aside className="lg-brand">
        <div className="lg-brand-top">
          <span className="lg-eyebrow">Shipment dashboard</span>
          <h2 className="lg-brand-title">Track and manage your shipments in one place.</h2>
          <p className="lg-brand-text">
            Sign in to view shipment records, labels and tracking status.
          </p>
        </div>

        <ol className="lg-route" aria-hidden="true">
          {routeSteps.map((step) => (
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
          <h1 className="lg-title">Sign in</h1>
          <p className="lg-subtitle">Enter your email and password to access your dashboard.</p>

          <form className="lg-form" onSubmit={handleLogin}>
            {error && (
              <div className="lg-alert" role="alert" id="lg-error">
                <AlertIcon />
                <span>{error}</span>
              </div>
            )}

            <div className="lg-group">
              <label className="lg-label" htmlFor="lg-email">Email address</label>
              <div className="lg-field">
                <MailIcon />
                <input
                  id="lg-email"
                  className="lg-input"
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'lg-error' : undefined}
                  required
                />
              </div>
            </div>

            <div className="lg-group">
              <div className="lg-label-row">
                <label className="lg-label" htmlFor="lg-password">Password</label>
                {onForgotPassword && (
                  <button type="button" className="lg-link" onClick={onForgotPassword}>
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="lg-field">
                <LockIcon />
                <input
                  id="lg-password"
                  className="lg-input lg-input-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'lg-error' : undefined}
                  required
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
            </div>

            <button type="submit" className="lg-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="lg-spinner" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <p className="lg-switch">
            Don't have an account?{' '}
            <button type="button" className="lg-link" onClick={onGoToRegister}>
              Create account
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;