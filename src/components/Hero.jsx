import React, { useState, useEffect } from 'react';

function Hero({ bills }) {
  const unpaidBill = bills.find(b => b.status === 'unpaid');
  const [units, setUnits] = useState(0);
  useEffect(()=>{
    let f=0; const t=60;
    const timer=setInterval(()=>{
      f++; setUnits(Math.floor(312*(f/t)));
      if(f>=t)clearInterval(timer);
    },20);
    return ()=>clearInterval(timer);
  },[]);

  return (
    <div className="hero">
      <div className="hero-inner">
        <div style={{animation:'fadeUp 0.6s ease both'}}>
          <div className="hero-badge">⚡ TNEB Consumer Portal</div>
          <h1>Smart Electricity<br/><span>Bill Management</span></h1>
          <p className="hero-sub">View, analyze and pay your electricity bills in one place. Clean, fast, and always up-to-date.</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">{units}</div>
              <div className="hero-stat-label">Units This Month</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">₹{unpaidBill?.amount.toLocaleString() || '0'}</div>
              <div className="hero-stat-label">Amount Due</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">Apr 10</div>
              <div className="hero-stat-label">Due Date</div>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-title">📊 Current Month Usage</div>
          {[
            { label: "Peak Hours (6PM-10PM)", pct: 78 },
            { label: "Off-Peak Hours", pct: 45 },
            { label: "Appliances", pct: 62 },
          ].map(item => (
            <div key={item.label}>
              <div className="hero-meter-label">
                <span style={{fontSize:'0.82rem'}}>{item.label}</span>
                <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'0.82rem'}}>{item.pct}%</span>
              </div>
              <div className="hero-meter-bar">
                <div className="hero-meter-fill" style={{width:`${item.pct}%`}}/>
              </div>
            </div>
          ))}
          <div style={{marginTop:'1rem',paddingTop:'1rem',borderTop:'1px solid rgba(255,255,255,0.15)'}}>
            <div style={{fontSize:'0.8rem',opacity:0.7,marginBottom:'0.25rem'}}>Total Bill Amount</div>
            <div className="hero-bill-amount">₹1,842</div>
            <div className="hero-bill-due">Due by April 10, 2026 • Meter: TN-04-28371</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;