


import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import LoginPage from './views/LoginPage'; 
import Navbar from './components/Navbar';        
import Dashboard from './views/Dashboard';
import Register from './views/Register';
import VerifyOTP from './views/VerifyOTP';
import SuccessModal from './components/SuccessModal';
import BarcodeScannerModal from './components/BarcodeScannerModal'; 
import ShippingLabel from './views/ShippingLabel'; 

import secureimg from './assets/secure.png';
import fastserviceimg from './assets/fast_service.png';
import reliableimg from './assets/reliable.png';
import affordableimg from './assets/affordable.png';

import airfreightimg from './assets/airfreight.png';
import cargostorageimg from './assets/cargostorage.png';
import landtransportimg from './assets/landtransport.png';
import bgimageimg from './assets/bgimage.png'; 

import Quote from './views/Quote';
import CustomerService from './components/CustomerService'; 
import WireframeBackground from './components/WireframeBackground';
import { Analytics } from '@vercel/analytics/react';
// ✨ INLINE REUSABLE SCROLL REVEAL COMPONENT 
function ScrollReveal({ children }) {
  const [scale, setScale] = useState(0.1);    
  const [opacity, setOpacity] = useState(0);   
  const domRef = useRef();

  useEffect(() => {
    const thresholds = [];
    for (let i = 0; i <= 100; i++) thresholds.push(i / 100);

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        const rect = entry.boundingClientRect;
        const elementCenter = rect.top + rect.height / 2;
        const viewportCenter = window.innerHeight / 2;
        
        const maxDistance = window.innerHeight / 1.1; 
        const distanceFromCenter = Math.abs(elementCenter - viewportCenter);
        const normalizedDistance = Math.min(distanceFromCenter / maxDistance, 1);
        const accelerationFactor = Math.pow(normalizedDistance, 1.8);

        const dynamicScale = 1 - (accelerationFactor * 0.90);
        const dynamicOpacity = 1 - (accelerationFactor * 1.0);

        setScale(Math.max(dynamicScale, 0.1));
        setOpacity(Math.max(dynamicOpacity, 0));
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      threshold: thresholds
    });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className="scroll-focus-item"
      style={{
        transform: `scale(${scale})`,
        opacity: opacity
      }}
    >
      {children}
    </div>
  );
}
// ✨ INLINE INCREMENTAL STATS COUNTER COMPONENT
function CounterItem({ targetNumber, label, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        // Trigger animation only when section scrolls into the viewport
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Linear progress mapping to state count
            setCount(Math.floor(progress * targetNumber));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 } // Triggers when 20% of the element is visible
    );

    const currentRef = elementRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [targetNumber, duration]);

  return (
    <div ref={elementRef} className="stat-counter-card" style={{ textAlign: 'center', padding: '20px' }}>
      <h2 style={{ fontSize: '3rem', margin: '0 0 10px 0', color: '#0056b3', fontWeight: 'bold' }}>
        {count.toLocaleString()}+
      </h2>
      <p style={{ fontSize: '1rem', color: '#495057', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>
        {label}
      </p>
    </div>
  );
}

// 🚚 TRACKING STATUS NORMALISER
// The backend can send short names ("Confirmed", "in_transit") while the tracker
// steps use full names ("shipment confirmed", "in transit"). Map them together
// so the matching step always lights up.
const normalizeStatus = (raw) => {
  const s = String(raw || '').toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (s === 'confirmed') return 'shipment confirmed';
  return s;
};

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('sewa_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showLogin, setShowLogin] = useState(false);
  const [authMode, setAuthMode] = useState('login'); 
  const [tempEmail, setTempEmail] = useState(''); 
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoadingCache, setIsLoadingCache] = useState(true); 

  const isLoggedIn = !!user; 
  const userRole = user ? user.role : null;

  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [publicLabelData, setPublicLabelData] = useState(null);
  const [isFetchingLabel, setIsFetchingLabel] = useState(false);
  const [scanError, setScanError] = useState('');

  const [trackingNumberInput, setTrackingNumberInput] = useState('');
  const [publicTrackingData, setPublicTrackingData] = useState(null);
  const [isSearchingTrack, setIsSearchingTrack] = useState(false);
  const [trackSearchError, setTrackSearchError] = useState('');

  const [registerFormData, setRegisterFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const menuItems = ["Home", "Customer Service", "Request a quote"];
  const scrollRef = useRef(null);
  const [showCustomerService, setShowCustomerService] = useState(false);
  const handleGoToRegister = () => setAuthMode('register');
  const handleBackToLogin = () => setAuthMode('login');

  const [showQuote, setShowQuote] = useState(false);

  // 🔄 BACKGROUND ROTATION STATE
  const [currentBg, setCurrentBg] = useState('/home.png');

  const handleLoginSuccess = (userData) => {
    setUser(userData); 
    setShowLogin(false);
    setShowQuote(false); 
    sessionStorage.setItem('sewa_user', JSON.stringify(userData));
    window.history.pushState({ dashboardActive: true }, '', window.location.pathname);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sewa_user');
    sessionStorage.removeItem('sewa_user_id'); 
    sessionStorage.removeItem('shp_sender');
    sessionStorage.removeItem('shp_receiver');
    sessionStorage.removeItem('shp_packages');
    
    setUser(null);
    setShowLogin(false);
    setShowQuote(false);
    setAuthMode('login');
    setTempEmail('');
    window.history.replaceState(null, '', window.location.pathname);
  };

  useEffect(() => {
    const checkSessionSecurity = () => {
      const savedUser = sessionStorage.getItem('sewa_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setUser(null);
      }
    };

    window.addEventListener('popstate', checkSessionSecurity);
    checkSessionSecurity();
    setIsLoadingCache(false);

    return () => {
      window.removeEventListener('popstate', checkSessionSecurity);
    };
  }, []);

  useEffect(() => {
    const handlePopState = (event) => {
      if (isLoggedIn) {
        handleLogout();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isLoggedIn]); 

  useEffect(() => {
    if (isLoggedIn || showLogin || publicLabelData || showQuote) return; 

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isLoggedIn, showLogin, publicLabelData, showQuote]);

  // ⏱️ ALTERNATES BACKGROUND IMAGE EVERY 4 SECONDS
  useEffect(() => {
    if (isLoggedIn || showLogin || publicLabelData || showQuote) return;

    const bgInterval = setInterval(() => {
      setCurrentBg((prevBg) => (prevBg === '/home.png' ? bgimageimg : '/home.png'));
    }, 4000); 

    return () => clearInterval(bgInterval);
  }, [isLoggedIn, showLogin, publicLabelData, showQuote]);

  const handlePublicTrackSearch = async (e) => {
    if (e) e.preventDefault();
    if (!trackingNumberInput.trim()) return;

    setIsSearchingTrack(true);
    setTrackSearchError('');
    setPublicTrackingData(null);

    try {
      const response = await fetch(`https://sewaro-backend.onrender.com/api/shipments/track/${trackingNumberInput.trim()}`);
      if (!response.ok) {
        throw new Error(`Tracking reference "${trackingNumberInput}" not found. Please enter a valid reference ID.`);
      }
      const data = await response.json();
      setPublicTrackingData(data);
    } catch (err) {
      setTrackSearchError(err.message);
    } finally {
      setIsSearchingTrack(false);
    }
  };

  const handleBarcodeDetection = async (detectedTrackingId) => {
    setIsScannerOpen(false);
    setIsFetchingLabel(true);
    setScanError('');

    try {
      const response = await fetch(`https://sewaro-backend.onrender.com/api/shipments/track/${detectedTrackingId}`);
      if (!response.ok) {
        throw new Error(`Tracking reference # ${detectedTrackingId} is not correct. Please enter a valid Tracking number.`);
      }
      
      const dbData = await response.json();

      const structuredLabel = {
        previewTrackingId: dbData.tracking_id,
        senderInfo: {
          fullName: dbData.shipper_name,
          contactNum: dbData.shipper_phone,
          address: dbData.shipper_address,
          city: dbData.shipper_city,
          country: dbData.shipper_country
        },
        receiverInfo: {
          fullName: dbData.receiver_name,
          contactNumber: dbData.receiver_phone,
          fullAddress: dbData.receiver_address,
          city: dbData.receiver_city,
          country: dbData.receiver_country,
          email: dbData.receiver_email || "N/A"
        },
        billingInfo: {
          method: dbData.payment_method,
          total: dbData.total_amount,
          currency: dbData.currency
        },
        packages: (dbData.shipment_package || []).map(p => ({
          id: p.id,
          type: p.type,
          items: (p.shipment_item || []).map(i => ({
            weight: i.weight,
            description: i.description,
            qty: i.qty
          }))
        }))
      };

      setPublicLabelData(structuredLabel);

    } catch (err) {
      setScanError(err.message);
    } finally {
      setIsFetchingLabel(false);
    }
  };

  if (isLoadingCache) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8f9fa' }}>
        <h3>Loading Secure Session Data...</h3>
      </div>
    );
  }

  return (
    <div className="layout">
      <WireframeBackground />
      {!isLoggedIn && (
        <Navbar 
          menuItems={menuItems} 
          onScannerClick={() => { setPublicLabelData(null); setShowQuote(false); setShowCustomerService(false); setIsScannerOpen(true); }} 
          onLoginClick={() => { setShowLogin(true); setAuthMode('login'); setPublicLabelData(null); setShowQuote(false); setShowCustomerService(false); }} 
          onHomeClick={() => { setShowLogin(false); setAuthMode('login'); setTempEmail(''); setPublicLabelData(null); setPublicTrackingData(null); setShowQuote(false); setShowCustomerService(false); }}
          onRequestQuoteClick={() => { setShowQuote(true); setShowLogin(false); setPublicLabelData(null); setPublicTrackingData(null); setShowCustomerService(false); }}
          onCustomerServiceClick={() => { setShowCustomerService(true); setShowQuote(false); setShowLogin(false); setPublicLabelData(null); setPublicTrackingData(null); }}
        />
      )}

      {isFetchingLabel && (
        <div className="scan-loading-toast" style={{ position: 'fixed', top: '20px', right: '20px', background: '#333', color: '#fff', padding: '12px 24px', borderRadius: '4px', zIndex: 10000, fontWeight: 'bold' }}>
          ⏳ Fetching shipment record...
        </div>
      )}

      {scanError && (
        <div style={{ maxWidth: '450px', margin: '20px auto', padding: '15px', backgroundColor: '#fff5f5', border: '1px solid #fc8181', borderRadius: '6px', color: '#c53030', textAlign: 'center' }}>
          ⚠️ <strong>Scan Error:</strong> {scanError}
          <button onClick={() => setScanError('')} style={{ display: 'block', margin: '10px auto 0', background: '#c53030', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer' }}>Dismiss</button>
        </div>
      )}

      {showCustomerService ? (
        <CustomerService onBackClick={() => setShowCustomerService(false)} />
      ) : showQuote ? (
        <Quote onBackHome={() => setShowQuote(false)} />
      ) : publicLabelData ? (
        <div className="public-label-viewer" style={{ padding: '40px 20px', backgroundColor: '#f1f3f5', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
            <button onClick={() => window.print()} style={{ background: '#212529', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              🖨️ Print Label
            </button>
            <button onClick={() => setPublicLabelData(null)} style={{ background: '#6c757d', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              ✕ Close Label
            </button>
          </div>
          
          <ShippingLabel 
            previewTrackingId={publicLabelData.previewTrackingId}
            senderInfo={publicLabelData.senderInfo}
            receiverInfo={publicLabelData.receiverInfo}
            billingInfo={publicLabelData.billingInfo}
            packages={publicLabelData.packages}
          />
        </div>
      ) : isLoggedIn ? (
        <Dashboard onLogout={handleLogout} userRole={userRole} user={user} />
      ) : showLogin ? (
        <div className="auth-container-wrapper">
          {authMode === 'login' && <LoginPage onSignIn={handleLoginSuccess} onGoToRegister={handleGoToRegister} />}
          {authMode === 'register' && <Register formData={registerFormData} setFormData={setRegisterFormData} onBackToLogin={handleBackToLogin} onRegisterSuccess={(email) => { setTempEmail(email); setAuthMode('verify'); }} />}
          {authMode === 'verify' && <VerifyOTP email={tempEmail} onVerifySuccess={() => { setShowSuccess(true); setRegisterFormData({ fullName: '', email: '', password: '', confirmPassword: '' }); setAuthMode('login'); }} onBackToRegister={() => setAuthMode('register')} />}
        </div>
      ) : (
        <>
          {/* 💥 HERO CONTAINER WITH AUTOMATED BACKGROUND SWITCHING */}
          <section 
            className="hero-banner"
            style={{ 
              backgroundImage: `url(${currentBg})`,
              transition: 'background-image 0.8s ease-in-out',
              height: '85vh',
            }}
          >
            {/* <section 
  className="hero-banner"
  style={{ 
    backgroundImage: `url(${currentBg})`,
    transition: 'background-image 0.8s ease-in-out',
    height: '100vh',
    width: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
></section> */}

            <div className="hero-overlay">
              <div className="hero-content">
                <h1 className="hero-animate">Reliable Logistics for Nepal</h1>
                <p className="hero-animate delay-1">Fast, secure, and real-time tracking for all your shipments.</p>
                
                <form 
                  onSubmit={handlePublicTrackSearch} 
                  className="search-track-form hero-animate delay-2"
                  style={{
                    display: 'flex',
                    backgroundColor: '#a7a5a5',
                    padding: '6px',
                    borderRadius: '30px',
                    maxWidth: '520px',
                    width: '90%',
                    margin: '25px auto 0 auto',
                    boxShadow: '0 4px 15px rgba(202, 202, 202, 0.15)',
                    boxSizing: 'border-box',
                    alignItems: 'center'
                  }}
                >
                  <input 
                    type="text" 
                    placeholder="Enter Tracking Number..." 
                    className="track-input-field"
                    value={trackingNumberInput}
                    onChange={(e) => setTrackingNumberInput(e.target.value)}
                    style={{
                      flex: '1 1 auto', 
                      minWidth: '0',    
                      border: 'none',
                      outline: 'none',
                      padding: '10px 15px',
                      fontSize: '14px',
                      borderRadius: '30px 0 0 30px',
                      color: '#fbfbfb' 
                    }}
                  />
                  <button 
                    type="submit" 
                    className="track-submit-btn"
                    disabled={isSearchingTrack}
                    style={{
                      flex: '0 0 auto',   
                      background: '#0056b3',
                      color: '#e1dede',
                      border: 'none',
                      padding: '10px 18px', 
                      borderRadius: '25px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: '14px',    
                      transition: 'background 0.2s',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {isSearchingTrack ? '...' : 'Track'}
                  </button>
                </form>

                {trackSearchError && (
                  <div style={{ marginTop: '15px', color: '#d6dc1c', fontWeight: 'bold', fontSize: '14px' }}>
                    ⚠️ {trackSearchError}
                  </div>
                )}
              </div>
            </div>
          </section>

          {publicTrackingData && (
            <section className="trk-section" style={{ padding: '40px 20px', backgroundColor: '#f8f9fa', display: 'flex', justifyContent: 'center' }}>
              <div className="trk-card" style={{
                backgroundColor: '#ffffff',
                maxWidth: '650px',
                width: '100%',
                padding: '30px',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                borderTop: '5px solid #0056b3'
              }}>
                <div className="trk-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                  <div>
                    <span style={{ fontSize: '12px', color: '#6c757d', fontWeight: 'bold', textTransform: 'uppercase' }}>Shipment Reference</span>
                    <h3 className="trk-ref" style={{ margin: '2px 0 0 0', color: '#0056b3', fontFamily: 'monospace', fontSize: '20px' }}>{publicTrackingData.tracking_id}</h3>
                  </div>
                  <div className="trk-status-block" style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '12px', color: '#6c757d', fontWeight: 'bold' }}>Current Status</span>
                    <div style={{
                      marginTop: '4px',
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      display: 'inline-block',
                      backgroundColor: 
                        publicTrackingData.status?.toLowerCase() === 'delivered' ? '#d4edda' :
                        publicTrackingData.status?.toLowerCase() === 'preparing for delivery' ? '#cce5ff' :
                        publicTrackingData.status?.toLowerCase() === 'arrived at destination' ? '#d1ecf1' :
                        publicTrackingData.status?.toLowerCase() === 'in transit' ? '#fff3cd' :
                        publicTrackingData.status?.toLowerCase() === 'departed nepal' ? '#fff3cd' :
                        publicTrackingData.status?.toLowerCase() === 'heading to nepal customs' ? '#e2e3e5' : '#e2e3e5',
                      color: 
                        publicTrackingData.status?.toLowerCase() === 'delivered' ? '#155724' :
                        publicTrackingData.status?.toLowerCase() === 'preparing for delivery' ? '#004085' :
                        publicTrackingData.status?.toLowerCase() === 'arrived at destination' ? '#0c5460' :
                        publicTrackingData.status?.toLowerCase() === 'in transit' ? '#856404' :
                        publicTrackingData.status?.toLowerCase() === 'departed nepal' ? '#856404' :
                        publicTrackingData.status?.toLowerCase() === 'heading to nepal customs' ? '#383d41' : '#383d41',
                      textTransform: 'uppercase'
                    }}>
                      {publicTrackingData.status || 'Pending'}
                    </div>
                  </div>
                </div>

                <div className="trk-timeline" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', position: 'relative' }}>
                  <div className="trk-line" style={{ position: 'absolute', top: '15px', left: '8%', right: '8%', height: '4px', backgroundColor: '#e9ecef', zIndex: 1 }}></div>

                  {['shipment confirmed', 'heading to nepal customs', 'departed nepal', 'in transit', 'arrived at destination', 'preparing for delivery', 'delivered'].map((step, idx) => {
                    const currentStatusLower = normalizeStatus(publicTrackingData.status);
                    const statusOrder = ['shipment confirmed', 'heading to nepal customs', 'departed nepal', 'in transit', 'arrived at destination', 'preparing for delivery', 'delivered'];
                    const currentIdx = statusOrder.indexOf(currentStatusLower);
                    const isCompleted = statusOrder.indexOf(step) <= currentIdx;

                    return (
                      <div key={step} className="trk-step" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, zIndex: 2 }}>
                        <div className="trk-circle" style={{
                          width: '32px', height: '32px', borderRadius: '50%',
                          backgroundColor: isCompleted ? '#0056b3' : '#fff',
                          border: isCompleted ? '2px solid #0056b3' : '2px solid #ced4da',
                          color: isCompleted ? '#fff' : '#ced4da',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 'bold', fontSize: '14px'
                        }}>
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <span className="trk-label" style={{ marginTop: '8px', fontSize: '11px', fontWeight: isCompleted ? 'bold' : 'normal', color: isCompleted ? '#212529' : '#6c757d', textTransform: 'capitalize', textAlign: 'center' }}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          <section className="services-section">
            <div className="container">
              <ScrollReveal>
                <div className="services-intro">
                  <h2>Our Services</h2>
                  <h3>Embark on a Global Journey with Namaste</h3> 
                  <h3>Sewaro Cargo Service</h3>
                  <p>
                    Experience the world at your doorstep with our extensive network of shipping destinations. 
                    Our commitment to reliability, affordability, and convenience ensures that your cargo 
                    travel seamlessly across borders.
                  </p>
                </div>
              </ScrollReveal>

              <div className="services-grid">
                <div className="services-slider" ref={scrollRef}>
                  <ScrollReveal>
                    <div className="service-card">
                      <div className="service-img-wrapper">
                        <img src={airfreightimg} alt="Air Freight" />
                      </div>
                      <div className="service-info">
                       <span className="service-tag">01 · AIR</span>

                        <h4>Air Freight Services</h4>
                        <p>Fast and efficient air cargo facilitation operating out of Tribhuvan International Airport (TIA) connecting Kathmandu directly to global airlines.</p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal>
                    <div className="service-card">
                      <div className="service-img-wrapper">
                        <img src={landtransportimg} alt="Land Transport" />
                      </div>
                      <div className="service-info">
                        <span className="service-tag">02 · GROUND</span>
                        <h4>Land Transport & Courier</h4>
                        <p>Secure cross-border logistics and express courier handling optimized for small parcels, priority packages, and bulk ground shipments.</p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal>
                    <div className="service-card">
                      <div className="service-img-wrapper">
                        <img src={cargostorageimg} alt="Cargo Storage" />
                      </div>
                      <div className="service-info">
                        <span className="service-tag">03 · STORAGE</span>
                        <h4>Secure Cargo Storage</h4>
                        <p>Premium warehouse facilities providing managed secure placement, 24/7 monitoring, and full protection for goods awaiting transit updates.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              <div className="destinations-badge">
                <span>Serving: USA • UK • Hong Kong • Portugal • Japan • Dubai • Malaysia • +Many more</span>
              </div>
            </div>
          </section>

          <section className="services-showcase-container">
            <div className="services-showcase-row">
              <ScrollReveal>
                <div className="services-showcase-image-wrapper">
                  <img src={secureimg} alt="Secure Handling" />
                </div>
              </ScrollReveal>
              <ScrollReveal>
                <div className="services-card-wrapper">
                  <span className="services-mini-badge">🛡️ SECURE STORAGE</span>
                  <h4>Is my cargo safe during transit?</h4>
                  <p>
                    <strong>Absolutely secure.</strong> We provide premium logistics handling backed by 
                    comprehensive protection strategies. Every shipment is processed through monitored 
                    hubs with absolute, specialized professional care.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="services-showcase-row row-reverse">
              <ScrollReveal>
                <div className="services-showcase-image-wrapper">
                  <img src={fastserviceimg} alt="Fast Service" />
                </div>
              </ScrollReveal>
              <ScrollReveal>
                <div className="services-card-wrapper">
                  <span className="services-mini-badge">⏱️ EXPRESS DELIVERY</span>
                  <h4>How fast can I get my delivery?</h4>
                  <p>
                    <strong>Rapid and reliable.</strong> Our express routing network bypasses traditional 
                    supply chain bottlenecks, delivering the fastest possible transit windows from Nepal 
                    directly to global destinations right on schedule.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="services-showcase-row">
              <ScrollReveal>
                <div className="services-showcase-image-wrapper">
                  <img src={reliableimg} alt="Reliable Support" />
                </div>
              </ScrollReveal>
              <ScrollReveal>
                <div className="services-card-wrapper">
                  <span className="services-mini-badge">📞 24/7 AVAILABILITY</span>
                  <h4>Can I get help at any hour?</h4>
                  <p>
                    <strong>Always dependable.</strong> Logistics never sleeps, and neither do we. 
                    Our dedicated global support team tracks your cargo across time zones, keeping your supply 
                    chain completely predictable and clear from origin to destination.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="services-showcase-row row-reverse">
              <ScrollReveal>
                <div className="services-showcase-image-wrapper">
                  <img src={affordableimg} alt="Affordable Rates" />
                </div>
              </ScrollReveal>
              <ScrollReveal>
                <div className="services-card-wrapper">
                  <span className="services-mini-badge">💰 COST EFFECTIVE</span>
                  <h4>Are international shipping rates high?</h4>
                  <p>
                    <strong>Highly cost-effective.</strong> We combine optimized container pooling with 
                    transparent customs clearances to deliver competitive freight rates that fit your 
                    business scale without hidden operational surcharges.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>
{/* 📊 ANIMATED COMPANY METRICS STATISTICS SECTION */}
          <section className="company-stats-banner" style={{ backgroundColor: '#f1f3f5', padding: '60px 20px', borderTop: '1px solid #e9ecef', borderBottom: '1px solid #e9ecef' }}>
            <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
              
              {/* 🎯 SECTION TITLE */}
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2.2rem', color: '#212529', fontWeight: '700', marginBottom: '10px' }}>
                  Namaste Sewaro Cargo By The Numbers
                </h2>
                <div style={{ width: '60px', height: '4px', backgroundColor: '#0056b3', margin: '0 auto', borderRadius: '2px' }}></div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
                <ScrollReveal>
                  <CounterItem targetNumber={1200} label="Cargo Delivered Successfully" />
                </ScrollReveal>
                <ScrollReveal>
                  <CounterItem targetNumber={30} label="Satisfied Corporate Clients" />
                </ScrollReveal>
                <ScrollReveal>
                  <CounterItem targetNumber={100} label="Global Destinations Served" />
                </ScrollReveal>
                <ScrollReveal>
                  <CounterItem targetNumber={24} label="Hours Customer Support" />
                </ScrollReveal>
              </div>
            </div>
          </section>
          <footer className="footer-section">
            <div className="footer-container">
              <div className="footer-column">
                <div className="footer-logo">
                  
                  <span className="footer-logo-text">  NAMASTE SEWARO CARGO</span>
                </div>
                <p className="footer-tagline">
                  Your trusted partner for global logistics and cargo services from Nepal to the world.
                </p>
              </div>

              <div className="footer-column">
                <h4>Physical Address</h4>
                <p className="address-text">
                  Kathmandu, Nepal<br />
                  (Main Office)
                </p>
                <div className="footer-map">
                <iframe
                  title="Sewa Logistics Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d733.9240538507814!2d85.34787906024164!3d27.70036566703931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8408b1a92f2b887f%3A0x8aa05535943a166a!2sNamaste%20Sewaro%20Cargo%20Service%20PVT.LTD!5e1!3m2!1sen!2snp!4v1788939188621!5m2!1sen!2snp"
                  width="100%"
                  height="150"
                  style={{ border: 0, borderRadius: '8px', marginTop: '15px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              </div>

              <div className="footer-column">
                <h4>Contact Info</h4>
                <div className="contact-links">
                  <a href="tel:+9779851134936" className="contact-link">
                    📞 +977 9851134936
                  </a>
                  <a href="mailto:namastesewaro@gmail.com" className="contact-link">
                    ✉️ namastesewaro@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} Sewa Logistics. All Rights Reserved.</p>
            </div>
          </footer>
        </>
      )}

      <BarcodeScannerModal 
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleBarcodeDetection}
      />

      {showSuccess && (
        <SuccessModal message="Your email has been verified. You can now sign in." onConfirm={() => { setShowSuccess(false); setAuthMode('login'); setTempEmail(''); }} />
      )}
      <Analytics />
    </div>
  );
}

export default App;



//below old code
// import React, { useState, useEffect, useRef } from 'react';
// import './App.css';
// import LoginPage from './views/LoginPage'; 
// import Navbar from './components/Navbar';        
// import Dashboard from './views/Dashboard';
// import Register from './views/Register';
// import VerifyOTP from './views/VerifyOTP';
// import SuccessModal from './components/SuccessModal';
// import BarcodeScannerModal from './components/BarcodeScannerModal'; 
// import ShippingLabel from './views/ShippingLabel'; 

// import secureimg from './assets/secure.png';
// import fastserviceimg from './assets/fast_service.png';
// import reliableimg from './assets/reliable.png';
// import affordableimg from './assets/affordable.png';

// import airfreightimg from './assets/airfreight.png';
// import cargostorageimg from './assets/cargostorage.png';
// import landtransportimg from './assets/landtransport.png';
// import bgimageimg from './assets/bgimage.png'; 

// import Quote from './views/Quote';
// import CustomerService from './components/CustomerService'; 
// import WireframeBackground from './components/WireframeBackground';
// // ✨ INLINE REUSABLE SCROLL REVEAL COMPONENT 
// function ScrollReveal({ children }) {
//   const [scale, setScale] = useState(0.1);    
//   const [opacity, setOpacity] = useState(0);   
//   const domRef = useRef();

//   useEffect(() => {
//     const thresholds = [];
//     for (let i = 0; i <= 100; i++) thresholds.push(i / 100);

//     const handleIntersect = (entries) => {
//       entries.forEach((entry) => {
//         const rect = entry.boundingClientRect;
//         const elementCenter = rect.top + rect.height / 2;
//         const viewportCenter = window.innerHeight / 2;
        
//         const maxDistance = window.innerHeight / 1.1; 
//         const distanceFromCenter = Math.abs(elementCenter - viewportCenter);
//         const normalizedDistance = Math.min(distanceFromCenter / maxDistance, 1);
//         const accelerationFactor = Math.pow(normalizedDistance, 1.8);

//         const dynamicScale = 1 - (accelerationFactor * 0.90);
//         const dynamicOpacity = 1 - (accelerationFactor * 1.0);

//         setScale(Math.max(dynamicScale, 0.1));
//         setOpacity(Math.max(dynamicOpacity, 0));
//       });
//     };

//     const observer = new IntersectionObserver(handleIntersect, {
//       root: null,
//       threshold: thresholds
//     });

//     const currentRef = domRef.current;
//     if (currentRef) observer.observe(currentRef);

//     return () => {
//       if (currentRef) observer.unobserve(currentRef);
//     };
//   }, []);

//   return (
//     <div
//       ref={domRef}
//       className="scroll-focus-item"
//       style={{
//         transform: `scale(${scale})`,
//         opacity: opacity
//       }}
//     >
//       {children}
//     </div>
//   );
// }
// // ✨ INLINE INCREMENTAL STATS COUNTER COMPONENT
// function CounterItem({ targetNumber, label, duration = 2000 }) {
//   const [count, setCount] = useState(0);
//   const elementRef = useRef(null);
//   const hasAnimated = useRef(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const [entry] = entries;
//         // Trigger animation only when section scrolls into the viewport
//         if (entry.isIntersecting && !hasAnimated.current) {
//           hasAnimated.current = true;
//           let startTimestamp = null;

//           const step = (timestamp) => {
//             if (!startTimestamp) startTimestamp = timestamp;
//             const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
//             // Linear progress mapping to state count
//             setCount(Math.floor(progress * targetNumber));

//             if (progress < 1) {
//               window.requestAnimationFrame(step);
//             }
//           };

//           window.requestAnimationFrame(step);
//         }
//       },
//       { threshold: 0.2 } // Triggers when 20% of the element is visible
//     );

//     const currentRef = elementRef.current;
//     if (currentRef) observer.observe(currentRef);

//     return () => {
//       if (currentRef) observer.unobserve(currentRef);
//     };
//   }, [targetNumber, duration]);

//   return (
//     <div ref={elementRef} className="stat-counter-card" style={{ textAlign: 'center', padding: '20px' }}>
//       <h2 style={{ fontSize: '3rem', margin: '0 0 10px 0', color: '#0056b3', fontWeight: 'bold' }}>
//         {count.toLocaleString()}+
//       </h2>
//       <p style={{ fontSize: '1rem', color: '#495057', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>
//         {label}
//       </p>
//     </div>
//   );
// }

// function App() {
//   const [user, setUser] = useState(() => {
//     const savedUser = sessionStorage.getItem('sewa_user');
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   const [showLogin, setShowLogin] = useState(false);
//   const [authMode, setAuthMode] = useState('login'); 
//   const [tempEmail, setTempEmail] = useState(''); 
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [isLoadingCache, setIsLoadingCache] = useState(true); 

//   const isLoggedIn = !!user; 
//   const userRole = user ? user.role : null;

//   const [isScannerOpen, setIsScannerOpen] = useState(false);
//   const [publicLabelData, setPublicLabelData] = useState(null);
//   const [isFetchingLabel, setIsFetchingLabel] = useState(false);
//   const [scanError, setScanError] = useState('');

//   const [trackingNumberInput, setTrackingNumberInput] = useState('');
//   const [publicTrackingData, setPublicTrackingData] = useState(null);
//   const [isSearchingTrack, setIsSearchingTrack] = useState(false);
//   const [trackSearchError, setTrackSearchError] = useState('');

//   const [registerFormData, setRegisterFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
//   const menuItems = ["Home", "Customer Service", "Request a quote"];
//   const scrollRef = useRef(null);
//   const [showCustomerService, setShowCustomerService] = useState(false);
//   const handleGoToRegister = () => setAuthMode('register');
//   const handleBackToLogin = () => setAuthMode('login');

//   const [showQuote, setShowQuote] = useState(false);

//   // 🔄 BACKGROUND ROTATION STATE
//   const [currentBg, setCurrentBg] = useState('/home.png');

//   const handleLoginSuccess = (userData) => {
//     setUser(userData); 
//     setShowLogin(false);
//     setShowQuote(false); 
//     sessionStorage.setItem('sewa_user', JSON.stringify(userData));
//     window.history.pushState({ dashboardActive: true }, '', window.location.pathname);
//   };

//   const handleLogout = () => {
//     sessionStorage.removeItem('sewa_user');
//     sessionStorage.removeItem('sewa_user_id'); 
//     sessionStorage.removeItem('shp_sender');
//     sessionStorage.removeItem('shp_receiver');
//     sessionStorage.removeItem('shp_packages');
    
//     setUser(null);
//     setShowLogin(false);
//     setShowQuote(false);
//     setAuthMode('login');
//     setTempEmail('');
//     window.history.replaceState(null, '', window.location.pathname);
//   };

//   useEffect(() => {
//     const checkSessionSecurity = () => {
//       const savedUser = sessionStorage.getItem('sewa_user');
//       if (savedUser) {
//         setUser(JSON.parse(savedUser));
//       } else {
//         setUser(null);
//       }
//     };

//     window.addEventListener('popstate', checkSessionSecurity);
//     checkSessionSecurity();
//     setIsLoadingCache(false);

//     return () => {
//       window.removeEventListener('popstate', checkSessionSecurity);
//     };
//   }, []);

//   useEffect(() => {
//     const handlePopState = (event) => {
//       if (isLoggedIn) {
//         handleLogout();
//       }
//     };

//     window.addEventListener('popstate', handlePopState);
//     return () => {
//       window.removeEventListener('popstate', handlePopState);
//     };
//   }, [isLoggedIn]); 

//   useEffect(() => {
//     if (isLoggedIn || showLogin || publicLabelData || showQuote) return; 

//     const interval = setInterval(() => {
//       if (scrollRef.current) {
//         const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
//         if (scrollLeft + clientWidth >= scrollWidth - 10) {
//           scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
//         } else {
//           scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
//         }
//       }
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [isLoggedIn, showLogin, publicLabelData, showQuote]);

//   // ⏱️ ALTERNATES BACKGROUND IMAGE EVERY 4 SECONDS
//   useEffect(() => {
//     if (isLoggedIn || showLogin || publicLabelData || showQuote) return;

//     const bgInterval = setInterval(() => {
//       setCurrentBg((prevBg) => (prevBg === '/home.png' ? bgimageimg : '/home.png'));
//     }, 4000); 

//     return () => clearInterval(bgInterval);
//   }, [isLoggedIn, showLogin, publicLabelData, showQuote]);

//   const handlePublicTrackSearch = async (e) => {
//     if (e) e.preventDefault();
//     if (!trackingNumberInput.trim()) return;

//     setIsSearchingTrack(true);
//     setTrackSearchError('');
//     setPublicTrackingData(null);

//     try {
//       const response = await fetch(`https://sewaro-backend.onrender.com/api/shipments/track/${trackingNumberInput.trim()}`);
//       if (!response.ok) {
//         throw new Error(`Tracking reference "${trackingNumberInput}" not found. Please enter a valid reference ID.`);
//       }
//       const data = await response.json();
//       setPublicTrackingData(data);
//     } catch (err) {
//       setTrackSearchError(err.message);
//     } finally {
//       setIsSearchingTrack(false);
//     }
//   };

//   const handleBarcodeDetection = async (detectedTrackingId) => {
//     setIsScannerOpen(false);
//     setIsFetchingLabel(true);
//     setScanError('');

//     try {
//       const response = await fetch(`https://sewaro-backend.onrender.com/api/shipments/track/${detectedTrackingId}`);
//       if (!response.ok) {
//         throw new Error(`Tracking reference # ${detectedTrackingId} is not correct. Please enter a valid Tracking number.`);
//       }
      
//       const dbData = await response.json();

//       const structuredLabel = {
//         previewTrackingId: dbData.tracking_id,
//         senderInfo: {
//           fullName: dbData.shipper_name,
//           contactNum: dbData.shipper_phone,
//           address: dbData.shipper_address,
//           city: dbData.shipper_city,
//           country: dbData.shipper_country
//         },
//         receiverInfo: {
//           fullName: dbData.receiver_name,
//           contactNumber: dbData.receiver_phone,
//           fullAddress: dbData.receiver_address,
//           city: dbData.receiver_city,
//           country: dbData.receiver_country,
//           email: dbData.receiver_email || "N/A"
//         },
//         billingInfo: {
//           method: dbData.payment_method,
//           total: dbData.total_amount,
//           currency: dbData.currency
//         },
//         packages: (dbData.shipment_package || []).map(p => ({
//           id: p.id,
//           type: p.type,
//           items: (p.shipment_item || []).map(i => ({
//             weight: i.weight,
//             description: i.description,
//             qty: i.qty
//           }))
//         }))
//       };

//       setPublicLabelData(structuredLabel);

//     } catch (err) {
//       setScanError(err.message);
//     } finally {
//       setIsFetchingLabel(false);
//     }
//   };

//   if (isLoadingCache) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8f9fa' }}>
//         <h3>Loading Secure Session Data...</h3>
//       </div>
//     );
//   }

//   return (
//     <div className="layout">
//       <WireframeBackground />
//       {!isLoggedIn && (
//         <Navbar 
//           menuItems={menuItems} 
//           onScannerClick={() => { setPublicLabelData(null); setShowQuote(false); setShowCustomerService(false); setIsScannerOpen(true); }} 
//           onLoginClick={() => { setShowLogin(true); setAuthMode('login'); setPublicLabelData(null); setShowQuote(false); setShowCustomerService(false); }} 
//           onHomeClick={() => { setShowLogin(false); setAuthMode('login'); setTempEmail(''); setPublicLabelData(null); setPublicTrackingData(null); setShowQuote(false); setShowCustomerService(false); }}
//           onRequestQuoteClick={() => { setShowQuote(true); setShowLogin(false); setPublicLabelData(null); setPublicTrackingData(null); setShowCustomerService(false); }}
//           onCustomerServiceClick={() => { setShowCustomerService(true); setShowQuote(false); setShowLogin(false); setPublicLabelData(null); setPublicTrackingData(null); }}
//         />
//       )}

//       {isFetchingLabel && (
//         <div className="scan-loading-toast" style={{ position: 'fixed', top: '20px', right: '20px', background: '#333', color: '#fff', padding: '12px 24px', borderRadius: '4px', zIndex: 10000, fontWeight: 'bold' }}>
//           ⏳ Fetching shipment record...
//         </div>
//       )}

//       {scanError && (
//         <div style={{ maxWidth: '450px', margin: '20px auto', padding: '15px', backgroundColor: '#fff5f5', border: '1px solid #fc8181', borderRadius: '6px', color: '#c53030', textAlign: 'center' }}>
//           ⚠️ <strong>Scan Error:</strong> {scanError}
//           <button onClick={() => setScanError('')} style={{ display: 'block', margin: '10px auto 0', background: '#c53030', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer' }}>Dismiss</button>
//         </div>
//       )}

//       {showCustomerService ? (
//         <CustomerService onBackClick={() => setShowCustomerService(false)} />
//       ) : showQuote ? (
//         <Quote onBackHome={() => setShowQuote(false)} />
//       ) : publicLabelData ? (
//         <div className="public-label-viewer" style={{ padding: '40px 20px', backgroundColor: '#f1f3f5', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
//             <button onClick={() => window.print()} style={{ background: '#212529', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
//               🖨️ Print Label
//             </button>
//             <button onClick={() => setPublicLabelData(null)} style={{ background: '#6c757d', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
//               ✕ Close Label
//             </button>
//           </div>
          
//           <ShippingLabel 
//             previewTrackingId={publicLabelData.previewTrackingId}
//             senderInfo={publicLabelData.senderInfo}
//             receiverInfo={publicLabelData.receiverInfo}
//             billingInfo={publicLabelData.billingInfo}
//             packages={publicLabelData.packages}
//           />
//         </div>
//       ) : isLoggedIn ? (
//         <Dashboard onLogout={handleLogout} userRole={userRole} user={user} />
//       ) : showLogin ? (
//         <div className="auth-container-wrapper">
//           {authMode === 'login' && <LoginPage onSignIn={handleLoginSuccess} onGoToRegister={handleGoToRegister} />}
//           {authMode === 'register' && <Register formData={registerFormData} setFormData={setRegisterFormData} onBackToLogin={handleBackToLogin} onRegisterSuccess={(email) => { setTempEmail(email); setAuthMode('verify'); }} />}
//           {authMode === 'verify' && <VerifyOTP email={tempEmail} onVerifySuccess={() => { setShowSuccess(true); setRegisterFormData({ fullName: '', email: '', password: '', confirmPassword: '' }); setAuthMode('login'); }} onBackToRegister={() => setAuthMode('register')} />}
//         </div>
//       ) : (
//         <>
//           {/* 💥 HERO CONTAINER WITH AUTOMATED BACKGROUND SWITCHING */}
//           <section 
//             className="hero-banner"
//             style={{ 
//               backgroundImage: `url(${currentBg})`,
//               transition: 'background-image 0.8s ease-in-out',
//               height: '85vh',
//             }}
//           >
//             {/* <section 
//   className="hero-banner"
//   style={{ 
//     backgroundImage: `url(${currentBg})`,
//     transition: 'background-image 0.8s ease-in-out',
//     height: '100vh',
//     width: '100%',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center'
//   }}
// ></section> */}

//             <div className="hero-overlay">
//               <div className="hero-content">
//                 <h1 className="hero-animate">Reliable Logistics for Nepal</h1>
//                 <p className="hero-animate delay-1">Fast, secure, and real-time tracking for all your shipments.</p>
                
//                 <form 
//                   onSubmit={handlePublicTrackSearch} 
//                   className="search-track-form hero-animate delay-2"
//                   style={{
//                     display: 'flex',
//                     backgroundColor: '#a7a5a5',
//                     padding: '6px',
//                     borderRadius: '30px',
//                     maxWidth: '520px',
//                     width: '90%',
//                     margin: '25px auto 0 auto',
//                     boxShadow: '0 4px 15px rgba(202, 202, 202, 0.15)',
//                     boxSizing: 'border-box',
//                     alignItems: 'center'
//                   }}
//                 >
//                   <input 
//                     type="text" 
//                     placeholder="Enter Tracking Number..." 
//                     className="track-input-field"
//                     value={trackingNumberInput}
//                     onChange={(e) => setTrackingNumberInput(e.target.value)}
//                     style={{
//                       flex: '1 1 auto', 
//                       minWidth: '0',    
//                       border: 'none',
//                       outline: 'none',
//                       padding: '10px 15px',
//                       fontSize: '14px',
//                       borderRadius: '30px 0 0 30px',
//                       color: '#fbfbfb' 
//                     }}
//                   />
//                   <button 
//                     type="submit" 
//                     className="track-submit-btn"
//                     disabled={isSearchingTrack}
//                     style={{
//                       flex: '0 0 auto',   
//                       background: '#0056b3',
//                       color: '#e1dede',
//                       border: 'none',
//                       padding: '10px 18px', 
//                       borderRadius: '25px',
//                       fontWeight: 'bold',
//                       cursor: 'pointer',
//                       fontSize: '14px',    
//                       transition: 'background 0.2s',
//                       whiteSpace: 'nowrap'
//                     }}
//                   >
//                     {isSearchingTrack ? '...' : 'Track'}
//                   </button>
//                 </form>

//                 {trackSearchError && (
//                   <div style={{ marginTop: '15px', color: '#d6dc1c', fontWeight: 'bold', fontSize: '14px' }}>
//                     ⚠️ {trackSearchError}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </section>

//           {publicTrackingData && (
//             <section className="trk-section" style={{ padding: '40px 20px', backgroundColor: '#f8f9fa', display: 'flex', justifyContent: 'center' }}>
//               <div className="trk-card" style={{
//                 backgroundColor: '#ffffff',
//                 maxWidth: '650px',
//                 width: '100%',
//                 padding: '30px',
//                 borderRadius: '12px',
//                 boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
//                 borderTop: '5px solid #0056b3'
//               }}>
//                 <div className="trk-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
//                   <div>
//                     <span style={{ fontSize: '12px', color: '#6c757d', fontWeight: 'bold', textTransform: 'uppercase' }}>Shipment Reference</span>
//                     <h3 className="trk-ref" style={{ margin: '2px 0 0 0', color: '#0056b3', fontFamily: 'monospace', fontSize: '20px' }}>{publicTrackingData.tracking_id}</h3>
//                   </div>
//                   <div className="trk-status-block" style={{ textAlign: 'right' }}>
//                     <span style={{ fontSize: '12px', color: '#6c757d', fontWeight: 'bold' }}>Current Status</span>
//                     <div style={{
//                       marginTop: '4px',
//                       padding: '6px 14px',
//                       borderRadius: '20px',
//                       fontSize: '12px',
//                       fontWeight: 'bold',
//                       display: 'inline-block',
//                       backgroundColor: 
//                         publicTrackingData.status?.toLowerCase() === 'delivered' ? '#d4edda' :
//                         publicTrackingData.status?.toLowerCase() === 'preparing for delivery' ? '#cce5ff' :
//                         publicTrackingData.status?.toLowerCase() === 'arrived at destination' ? '#d1ecf1' :
//                         publicTrackingData.status?.toLowerCase() === 'in transit' ? '#fff3cd' :
//                         publicTrackingData.status?.toLowerCase() === 'departed nepal' ? '#fff3cd' :
//                         publicTrackingData.status?.toLowerCase() === 'heading to nepal customs' ? '#e2e3e5' : '#e2e3e5',
//                       color: 
//                         publicTrackingData.status?.toLowerCase() === 'delivered' ? '#155724' :
//                         publicTrackingData.status?.toLowerCase() === 'preparing for delivery' ? '#004085' :
//                         publicTrackingData.status?.toLowerCase() === 'arrived at destination' ? '#0c5460' :
//                         publicTrackingData.status?.toLowerCase() === 'in transit' ? '#856404' :
//                         publicTrackingData.status?.toLowerCase() === 'departed nepal' ? '#856404' :
//                         publicTrackingData.status?.toLowerCase() === 'heading to nepal customs' ? '#383d41' : '#383d41',
//                       textTransform: 'uppercase'
//                     }}>
//                       {publicTrackingData.status || 'Pending'}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="trk-timeline" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', position: 'relative' }}>
//                   <div className="trk-line" style={{ position: 'absolute', top: '15px', left: '8%', right: '8%', height: '4px', backgroundColor: '#e9ecef', zIndex: 1 }}></div>

//                   {['shipment confirmed', 'heading to nepal customs', 'departed nepal', 'in transit', 'arrived at destination', 'preparing for delivery', 'delivered'].map((step, idx) => {
//                     const currentStatusLower = (publicTrackingData.status || '').toLowerCase();
//                     const statusOrder = ['shipment confirmed', 'heading to nepal customs', 'departed nepal', 'in transit', 'arrived at destination', 'preparing for delivery', 'delivered'];
//                     const currentIdx = statusOrder.indexOf(currentStatusLower);
//                     const isCompleted = statusOrder.indexOf(step) <= currentIdx;

//                     return (
//                       <div key={step} className="trk-step" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, zIndex: 2 }}>
//                         <div className="trk-circle" style={{
//                           width: '32px', height: '32px', borderRadius: '50%',
//                           backgroundColor: isCompleted ? '#0056b3' : '#fff',
//                           border: isCompleted ? '2px solid #0056b3' : '2px solid #ced4da',
//                           color: isCompleted ? '#fff' : '#ced4da',
//                           display: 'flex', alignItems: 'center', justifyContent: 'center',
//                           fontWeight: 'bold', fontSize: '14px'
//                         }}>
//                           {isCompleted ? '✓' : idx + 1}
//                         </div>
//                         <span className="trk-label" style={{ marginTop: '8px', fontSize: '11px', fontWeight: isCompleted ? 'bold' : 'normal', color: isCompleted ? '#212529' : '#6c757d', textTransform: 'capitalize', textAlign: 'center' }}>
//                           {step}
//                         </span>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </section>
//           )}

//           <section className="services-section">
//             <div className="container">
//               <ScrollReveal>
//                 <div className="services-intro">
//                   <h2>Our Services</h2>
//                   <h3>Embark on a Global Journey with Namaste</h3> 
//                   <h3>Sewaro Cargo Service</h3>
//                   <p>
//                     Experience the world at your doorstep with our extensive network of shipping destinations. 
//                     Our commitment to reliability, affordability, and convenience ensures that your cargo 
//                     travel seamlessly across borders.
//                   </p>
//                 </div>
//               </ScrollReveal>

//               <div className="services-grid">
//                 <div className="services-slider" ref={scrollRef}>
//                   <ScrollReveal>
//                     <div className="service-card">
//                       <div className="service-img-wrapper">
//                         <img src={airfreightimg} alt="Air Freight" />
//                       </div>
//                       <div className="service-info">
//                        <span className="service-tag">01 · AIR</span>

//                         <h4>Air Freight Services</h4>
//                         <p>Fast and efficient air cargo facilitation operating out of Tribhuvan International Airport (TIA) connecting Kathmandu directly to global airlines.</p>
//                       </div>
//                     </div>
//                   </ScrollReveal>

//                   <ScrollReveal>
//                     <div className="service-card">
//                       <div className="service-img-wrapper">
//                         <img src={landtransportimg} alt="Land Transport" />
//                       </div>
//                       <div className="service-info">
//                         <span className="service-tag">02 · GROUND</span>
//                         <h4>Land Transport & Courier</h4>
//                         <p>Secure cross-border logistics and express courier handling optimized for small parcels, priority packages, and bulk ground shipments.</p>
//                       </div>
//                     </div>
//                   </ScrollReveal>

//                   <ScrollReveal>
//                     <div className="service-card">
//                       <div className="service-img-wrapper">
//                         <img src={cargostorageimg} alt="Cargo Storage" />
//                       </div>
//                       <div className="service-info">
//                         <span className="service-tag">03 · STORAGE</span>
//                         <h4>Secure Cargo Storage</h4>
//                         <p>Premium warehouse facilities providing managed secure placement, 24/7 monitoring, and full protection for goods awaiting transit updates.</p>
//                       </div>
//                     </div>
//                   </ScrollReveal>
//                 </div>
//               </div>

//               <div className="destinations-badge">
//                 <span>Serving: USA • UK • Hong Kong • Portugal • Japan • Dubai • Malaysia • +Many more</span>
//               </div>
//             </div>
//           </section>

//           <section className="services-showcase-container">
//             <div className="services-showcase-row">
//               <ScrollReveal>
//                 <div className="services-showcase-image-wrapper">
//                   <img src={secureimg} alt="Secure Handling" />
//                 </div>
//               </ScrollReveal>
//               <ScrollReveal>
//                 <div className="services-card-wrapper">
//                   <span className="services-mini-badge">🛡️ SECURE STORAGE</span>
//                   <h4>Is my cargo safe during transit?</h4>
//                   <p>
//                     <strong>Absolutely secure.</strong> We provide premium logistics handling backed by 
//                     comprehensive protection strategies. Every shipment is processed through monitored 
//                     hubs with absolute, specialized professional care.
//                   </p>
//                 </div>
//               </ScrollReveal>
//             </div>

//             <div className="services-showcase-row row-reverse">
//               <ScrollReveal>
//                 <div className="services-showcase-image-wrapper">
//                   <img src={fastserviceimg} alt="Fast Service" />
//                 </div>
//               </ScrollReveal>
//               <ScrollReveal>
//                 <div className="services-card-wrapper">
//                   <span className="services-mini-badge">⏱️ EXPRESS DELIVERY</span>
//                   <h4>How fast can I get my delivery?</h4>
//                   <p>
//                     <strong>Rapid and reliable.</strong> Our express routing network bypasses traditional 
//                     supply chain bottlenecks, delivering the fastest possible transit windows from Nepal 
//                     directly to global destinations right on schedule.
//                   </p>
//                 </div>
//               </ScrollReveal>
//             </div>

//             <div className="services-showcase-row">
//               <ScrollReveal>
//                 <div className="services-showcase-image-wrapper">
//                   <img src={reliableimg} alt="Reliable Support" />
//                 </div>
//               </ScrollReveal>
//               <ScrollReveal>
//                 <div className="services-card-wrapper">
//                   <span className="services-mini-badge">📞 24/7 AVAILABILITY</span>
//                   <h4>Can I get help at any hour?</h4>
//                   <p>
//                     <strong>Always dependable.</strong> Logistics never sleeps, and neither do we. 
//                     Our dedicated global support team tracks your cargo across time zones, keeping your supply 
//                     chain completely predictable and clear from origin to destination.
//                   </p>
//                 </div>
//               </ScrollReveal>
//             </div>

//             <div className="services-showcase-row row-reverse">
//               <ScrollReveal>
//                 <div className="services-showcase-image-wrapper">
//                   <img src={affordableimg} alt="Affordable Rates" />
//                 </div>
//               </ScrollReveal>
//               <ScrollReveal>
//                 <div className="services-card-wrapper">
//                   <span className="services-mini-badge">💰 COST EFFECTIVE</span>
//                   <h4>Are international shipping rates high?</h4>
//                   <p>
//                     <strong>Highly cost-effective.</strong> We combine optimized container pooling with 
//                     transparent customs clearances to deliver competitive freight rates that fit your 
//                     business scale without hidden operational surcharges.
//                   </p>
//                 </div>
//               </ScrollReveal>
//             </div>
//           </section>
// {/* 📊 ANIMATED COMPANY METRICS STATISTICS SECTION */}
//           <section className="company-stats-banner" style={{ backgroundColor: '#f1f3f5', padding: '60px 20px', borderTop: '1px solid #e9ecef', borderBottom: '1px solid #e9ecef' }}>
//             <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
              
//               {/* 🎯 SECTION TITLE */}
//               <div style={{ textAlign: 'center', marginBottom: '40px' }}>
//                 <h2 style={{ fontSize: '2.2rem', color: '#212529', fontWeight: '700', marginBottom: '10px' }}>
//                   Namaste Sewaro Cargo By The Numbers
//                 </h2>
//                 <div style={{ width: '60px', height: '4px', backgroundColor: '#0056b3', margin: '0 auto', borderRadius: '2px' }}></div>
//               </div>

//               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
//                 <ScrollReveal>
//                   <CounterItem targetNumber={1200} label="Cargo Delivered Successfully" />
//                 </ScrollReveal>
//                 <ScrollReveal>
//                   <CounterItem targetNumber={30} label="Satisfied Corporate Clients" />
//                 </ScrollReveal>
//                 <ScrollReveal>
//                   <CounterItem targetNumber={100} label="Global Destinations Served" />
//                 </ScrollReveal>
//                 <ScrollReveal>
//                   <CounterItem targetNumber={24} label="Hours Customer Support" />
//                 </ScrollReveal>
//               </div>
//             </div>
//           </section>
//           <footer className="footer-section">
//             <div className="footer-container">
//               <div className="footer-column">
//                 <div className="footer-logo">
                  
//                   <span className="footer-logo-text">  NAMASTE SEWARO CARGO</span>
//                 </div>
//                 <p className="footer-tagline">
//                   Your trusted partner for global logistics and cargo services from Nepal to the world.
//                 </p>
//               </div>

//               <div className="footer-column">
//                 <h4>Physical Address</h4>
//                 <p className="address-text">
//                   Kathmandu, Nepal<br />
//                   (Main Office)
//                 </p>
//                 <div className="footer-map">
//                 <iframe
//                   title="Sewa Logistics Location"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d733.9240538507814!2d85.34787906024164!3d27.70036566703931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8408b1a92f2b887f%3A0x8aa05535943a166a!2sNamaste%20Sewaro%20Cargo%20Service%20PVT.LTD!5e1!3m2!1sen!2snp!4v1788939188621!5m2!1sen!2snp"
//                   width="100%"
//                   height="150"
//                   style={{ border: 0, borderRadius: '8px', marginTop: '15px' }}
//                   allowFullScreen
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                 ></iframe>
//               </div>
//               </div>

//               <div className="footer-column">
//                 <h4>Contact Info</h4>
//                 <div className="contact-links">
//                   <a href="tel:+9779851134936" className="contact-link">
//                     📞 +977 9851134936
//                   </a>
//                   <a href="mailto:namastesewaro@gmail.com" className="contact-link">
//                     ✉️ namastesewaro@gmail.com
//                   </a>
//                 </div>
//               </div>
//             </div>
//             <div className="footer-bottom">
//               <p>© {new Date().getFullYear()} Sewa Logistics. All Rights Reserved.</p>
//             </div>
//           </footer>
//         </>
//       )}

//       <BarcodeScannerModal 
//         isOpen={isScannerOpen}
//         onClose={() => setIsScannerOpen(false)}
//         onScanSuccess={handleBarcodeDetection}
//       />

//       {showSuccess && (
//         <SuccessModal message="Your email has been verified. You can now sign in." onConfirm={() => { setShowSuccess(false); setAuthMode('login'); setTempEmail(''); }} />
//       )}
//     </div>
//   );
// }

// export default App;


