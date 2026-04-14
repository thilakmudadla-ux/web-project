import React from 'react';

function BillBreakdown({ bill }) {
  if (!bill) return null;
  return (
    <div className="card" style={{marginBottom:'1.5rem'}}>
      <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1rem',marginBottom:'1rem',color:'var(--text)'}}>
        🔍 Bill Breakdown — {bill.month}
      </div>
      <div className="breakdown-grid">
        {[
          {icon:'⚡',label:'Energy Charges',value:`₹${bill.breakdown.energy}`},
          {icon:'📌',label:'Fixed Charges',value:`₹${bill.breakdown.fixed}`},
          {icon:'🏛️',label:'Taxes & Cess',value:`₹${bill.breakdown.taxes}`},
          {icon:'🎁',label:'Subsidy',value:`₹${Math.abs(bill.breakdown.subsidy)}`},
          {icon:'📎',label:'Misc Charges',value:`₹${bill.breakdown.misc}`},
          {icon:'💳',label:'Total Payable',value:`₹${bill.amount}`},
        ].map(item => (
          <div key={item.label} className="breakdown-item">
            <div className="breakdown-icon">{item.icon}</div>
            <div className="breakdown-value">{item.value}</div>
            <div className="breakdown-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BillBreakdown;