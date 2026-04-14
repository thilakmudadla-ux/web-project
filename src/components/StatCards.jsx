import React from 'react';

function StatCards({ bills }) {
  const totalPaid = bills.filter(b=>b.status==='paid').reduce((s,b)=>s+b.amount,0);
  const avgUnits = Math.round(bills.reduce((s,b)=>s+b.units,0)/bills.length);
  const unpaid = bills.filter(b=>b.status==='unpaid').length;

  return (
    <div className="stat-cards">
      {[
        { icon:"💰", bg:"rgba(245,158,11,0.12)", value:`₹${totalPaid.toLocaleString()}`, label:"Total Paid (6 months)", trend:"↑ 8.2% vs last year", up:false },
        { icon:"⚡", bg:"rgba(59,130,246,0.12)", value:`${avgUnits} kWh`, label:"Avg Monthly Units", trend:"↓ 4.1% efficiency", up:true },
        { icon:"📋", bg:"rgba(239,68,68,0.12)", value:`${unpaid} Bill`, label:"Pending Payment", trend:"Due in 11 days", up:false },
        { icon:"✅", bg:"rgba(16,185,129,0.12)", value:`${bills.filter(b=>b.status==='paid').length}`, label:"Bills Paid On Time", trend:"100% on-time record", up:true },
      ].map((s,i) => (
        <div className="stat-card" key={i} style={{animationDelay:`${i*0.1}s`}}>
          <div className="stat-card-icon" style={{background:s.bg}}>{s.icon}</div>
          <div className="stat-card-value">{s.value}</div>
          <div className="stat-card-label">{s.label}</div>
          <div className={`stat-card-trend ${s.up?'trend-up':'trend-down'}`}>{s.trend}</div>
        </div>
      ))}
    </div>
  );
}

export default StatCards;