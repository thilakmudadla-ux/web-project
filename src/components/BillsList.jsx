import React, { useState } from 'react';

function BillsList({ bills, setBills, setPayingBill, setActiveSection }) {
  const [filter, setFilter] = useState('all');
  const filtered = filter==='all' ? bills : bills.filter(b=>b.status===filter);

  return (
    <div className="section" id="bills">
      <div className="section-header">
        <div className="section-title">📄 <span>Bills</span> History</div>
        <div style={{display:'flex',gap:'0.5rem'}}>
          {['all','unpaid','paid'].map(f=>(
            <button key={f} onClick={()=>setFilter(f)}
              style={{
                padding:'0.4rem 1rem', borderRadius:'8px', border:'1.5px solid',
                borderColor: filter===f ? 'var(--accent2)' : 'var(--border)',
                background: filter===f ? 'rgba(59,130,246,0.1)' : 'transparent',
                color: filter===f ? 'var(--accent2)' : 'var(--text-dim)',
                fontWeight:600, fontSize:'0.82rem', cursor:'pointer',
                fontFamily:'Plus Jakarta Sans,sans-serif',
              }}>
              {f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No bills found for this filter.</div>
      ) : (
        <div className="bills-grid">
          {filtered.map(bill => (
            <div key={bill.id} className={`bill-card ${bill.status}`}>
              <div className="bill-card-header">
                <div>
                  <div className="bill-month">{bill.month}</div>
                  <div style={{fontSize:'0.78rem',color:'var(--text-dim)',marginTop:'0.2rem',fontFamily:'JetBrains Mono,monospace'}}>
                    {bill.meterNo}
                  </div>
                </div>
                <span className={`bill-status ${bill.status}`}>{bill.status}</span>
              </div>
              <div className="bill-amount">₹{bill.amount.toLocaleString()}</div>
              <div className="bill-details">
                <div className="bill-detail-item">
                  <div className="bill-detail-label">Units</div>
                  <div className="bill-detail-value">{bill.units} kWh</div>
                </div>
                <div className="bill-detail-item">
                  <div className="bill-detail-label">Due Date</div>
                  <div className="bill-detail-value">{bill.dueDate}</div>
                </div>
                <div className="bill-detail-item">
                  <div className="bill-detail-label">Energy</div>
                  <div className="bill-detail-value">₹{bill.breakdown.energy}</div>
                </div>
                <div className="bill-detail-item">
                  <div className="bill-detail-label">Taxes</div>
                  <div className="bill-detail-value">₹{bill.breakdown.taxes}</div>
                </div>
              </div>
              {bill.status === 'unpaid' ? (
                <button className="bill-pay-btn" onClick={()=>{setPayingBill(bill);setActiveSection('payment');document.getElementById('payment')?.scrollIntoView({behavior:'smooth'})}}>
                  ⚡ Pay Now — ₹{bill.amount.toLocaleString()}
                </button>
              ) : (
                <div style={{marginTop:'1rem',padding:'0.6rem',background:'rgba(16,185,129,0.08)',borderRadius:'8px',textAlign:'center',fontSize:'0.82rem',color:'var(--accent3)',fontWeight:600}}>
                  ✅ Paid on {bill.paidOn}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BillsList;