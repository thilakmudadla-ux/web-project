import React, { useState, useEffect } from 'react';
import SignIn from './components/SignIn.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import StatCards from './components/StatCards.jsx';
import BillsList from './components/BillsList.jsx';
import PaymentSection from './components/PaymentSection.jsx';
import Analytics from './components/Analytics.jsx';
import Footer from './components/Footer.jsx';

// ── MOCK DATA ──────────────────────────────────────────────────────────────
const BILLS = [
  {
    id: "B001", month: "March 2026", status: "unpaid",
    amount: 1842, units: 312, dueDate: "2026-04-10",
    breakdown: { energy: 1248, fixed: 180, taxes: 221, subsidy: -120, misc: 313 },
    meterNo: "TN-04-28371",
  },
  {
    id: "B002", month: "February 2026", status: "paid",
    amount: 1654, units: 278, dueDate: "2026-03-10",
    breakdown: { energy: 1112, fixed: 180, taxes: 199, subsidy: -120, misc: 283 },
    meterNo: "TN-04-28371",
    paidOn: "2026-03-07",
  },
  {
    id: "B003", month: "January 2026", status: "paid",
    amount: 2103, units: 364, dueDate: "2026-02-10",
    breakdown: { energy: 1456, fixed: 180, taxes: 252, subsidy: -120, misc: 335 },
    meterNo: "TN-04-28371",
    paidOn: "2026-02-05",
  },
  {
    id: "B004", month: "December 2025", status: "paid",
    amount: 1923, units: 330, dueDate: "2026-01-10",
    breakdown: { energy: 1320, fixed: 180, taxes: 231, subsidy: -120, misc: 312 },
    meterNo: "TN-04-28371",
    paidOn: "2025-01-08",
  },
  {
    id: "B005", month: "November 2025", status: "paid",
    amount: 1567, units: 265, dueDate: "2025-12-10",
    breakdown: { energy: 1060, fixed: 180, taxes: 188, subsidy: -120, misc: 259 },
    meterNo: "TN-04-28371",
    paidOn: "2025-12-06",
  },
  {
    id: "B006", month: "October 2025", status: "paid",
    amount: 1398, units: 234, dueDate: "2025-11-10",
    breakdown: { energy: 936, fixed: 180, taxes: 168, subsidy: -120, misc: 234 },
    meterNo: "TN-04-28371",
    paidOn: "2025-11-04",
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [bills, setBills] = useState(BILLS);
  const [payingBill, setPayingBill] = useState(null);

  const toggleTheme = () => {
    setTheme(t => t==='light'?'dark':'light');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveSection('dashboard');
    setPayingBill(null);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (!isLoggedIn) {
    return <SignIn onLogin={handleLogin} />;
  }

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} setActiveSection={setActiveSection} onLogout={handleLogout}/>
      <Hero bills={bills}/>
      <div className="main" id="dashboard">
        <div style={{paddingTop:'2rem'}}>
          {bills.find(b=>b.status==='unpaid') && (
            <div className="alert-banner">
              <div className="alert-banner-icon">⚠️</div>
              <div className="alert-banner-text">
                You have <strong>1 unpaid bill</strong> of <strong>₹1,842</strong> due on <strong>April 10, 2026</strong>. Pay now to avoid late fees!
              </div>
              <button onClick={()=>document.getElementById('payment')?.scrollIntoView({behavior:'smooth'})}
                style={{marginLeft:'auto',padding:'0.5rem 1.2rem',background:'var(--accent)',color:'white',border:'none',borderRadius:'8px',fontWeight:700,cursor:'pointer',fontSize:'0.85rem',whiteSpace:'nowrap'}}>
                Pay Now
              </button>
            </div>
          )}
          <StatCards bills={bills}/>
        </div>
        <BillsList bills={bills} setBills={setBills} setPayingBill={setPayingBill} setActiveSection={setActiveSection}/>
        <PaymentSection bills={bills} payingBill={payingBill} setPayingBill={setPayingBill} setBills={setBills}/>
        <Analytics/>
      </div>
      <Footer/>
    </>
  );
}

export default App;