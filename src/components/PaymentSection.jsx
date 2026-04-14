import React, { useState } from 'react';
import BillBreakdown from './BillBreakdown.jsx';

function PaymentSection({ bills, payingBill, setPayingBill, setBills }) {
  const [form, setForm] = useState({ name:'', method:'upi', upiId:'', cardNo:'', expiry:'', cvv:'', bank:'' });
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [success, setSuccess] = useState(null);

  const unpaidBill = payingBill || bills.find(b=>b.status==='unpaid');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (form.method==='upi' && !form.upiId.match(/^[\w.-]+@[\w]+$/)) e.upiId = 'Valid UPI ID required (e.g. name@upi)';
    if (form.method==='card') {
      if (!form.cardNo.match(/^\d{16}$/)) e.cardNo = '16-digit card number required';
      if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'Format: MM/YY';
      if (!form.cvv.match(/^\d{3}$/)) e.cvv = '3-digit CVV required';
    }
    if (form.method==='netbanking' && !form.bank) e.bank = 'Select your bank';
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm(f=>({...f,[field]:e.target.value}));
    setErrors(err=>{const n={...err};delete n[field];return n;});
  };

  const handlePay = async () => {
    const e = validate();
    if (Object.keys(e).length>0) { setErrors(e); return; }
    setPaying(true);
    await new Promise(r=>setTimeout(r,2000));
    const txnId = 'TXN' + Date.now().toString().slice(-8);
    setSuccess({ bill: unpaidBill, txnId, method: form.method, name: form.name });
    setBills(prev => prev.map(b => b.id===unpaidBill?.id ? {...b, status:'paid', paidOn: new Date().toISOString().split('T')[0]} : b));
    setPayingBill(null);
    setPaying(false);
  };

  return (
    <div className="section" id="payment">
      <div className="section-title" style={{marginBottom:'1.5rem'}}>💳 <span>Payment</span> Portal</div>

      {unpaidBill && <BillBreakdown bill={unpaidBill}/>}

      {!unpaidBill && !payingBill ? (
        <div className="card">
          <div className="empty-state">
            <div style={{fontSize:'3rem',marginBottom:'1rem'}}>🎉</div>
            <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1.2rem',color:'var(--text)',marginBottom:'0.5rem'}}>All Bills Paid!</div>
            <div>You have no pending bills. Great job staying on top of payments!</div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem',flexWrap:'wrap',gap:'1rem'}}>
            <div>
              <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1rem'}}>
                Pay Bill — {unpaidBill?.month}
              </div>
              <div style={{color:'var(--text-dim)',fontSize:'0.85rem',marginTop:'0.2rem'}}>
                Amount: <strong style={{color:'var(--accent)',fontFamily:'JetBrains Mono,monospace'}}>₹{unpaidBill?.amount.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          {/* Payment Method Tabs */}
          <div className="tabs">
            {[['upi','📱 UPI'],['card','💳 Card'],['netbanking','🏦 Net Banking']].map(([m,l])=>(
              <button key={m} className={`tab ${form.method===m?'active':''}`} onClick={()=>setForm(f=>({...f,method:m}))}>{l}</button>
            ))}
          </div>

          <div className="payment-form">
            <div className="form-group">
              <label className="form-label">Account Holder Name *</label>
              <input className="form-input" placeholder="Full Name" value={form.name} onChange={handleChange('name')}/>
              {errors.name && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.name}</span>}
            </div>

            {form.method==='upi' && (
              <div className="form-group">
                <label className="form-label">UPI ID *</label>
                <input className="form-input" placeholder="yourname@upi" value={form.upiId} onChange={handleChange('upiId')}/>
                {errors.upiId && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.upiId}</span>}
              </div>
            )}

            {form.method==='card' && (
              <>
                <div className="form-group full">
                  <label className="form-label">Card Number *</label>
                  <input className="form-input" placeholder="16-digit card number" value={form.cardNo} onChange={handleChange('cardNo')} maxLength={16}/>
                  {errors.cardNo && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.cardNo}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Expiry (MM/YY) *</label>
                  <input className="form-input" placeholder="MM/YY" value={form.expiry} onChange={handleChange('expiry')} maxLength={5}/>
                  {errors.expiry && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.expiry}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">CVV *</label>
                  <input className="form-input" placeholder="3-digit CVV" value={form.cvv} onChange={handleChange('cvv')} maxLength={3} type="password"/>
                  {errors.cvv && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.cvv}</span>}
                </div>
              </>
            )}

            {form.method==='netbanking' && (
              <div className="form-group">
                <label className="form-label">Select Bank *</label>
                <select className="form-select" value={form.bank} onChange={handleChange('bank')}>
                  <option value="">-- Select Bank --</option>
                  {['SBI','HDFC Bank','ICICI Bank','Axis Bank','Canara Bank','Indian Bank','Bank of Baroda','Punjab National Bank'].map(b=>(
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                {errors.bank && <span style={{color:'var(--danger)',fontSize:'0.78rem'}}>⚠ {errors.bank}</span>}
              </div>
            )}
          </div>

          <button className="pay-now-btn" onClick={handlePay} disabled={paying}>
            {paying ? '⏳ Processing Payment...' : `⚡ PAY ₹${unpaidBill?.amount.toLocaleString()} NOW`}
          </button>
        </div>
      )}

      {success && (
        <div className="modal-overlay" onClick={()=>setSuccess(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-success-ring">✅</div>
            <div className="modal-title">Payment Successful!</div>
            <div className="modal-subtitle">Your electricity bill has been paid successfully.</div>
            <div className="modal-receipt">
              {[
                ['Transaction ID', success.txnId],
                ['Bill Month', success.bill.month],
                ['Amount Paid', `₹${success.bill.amount.toLocaleString()}`],
                ['Payment Method', success.method.toUpperCase()],
                ['Paid By', success.name],
                ['Date', new Date().toLocaleDateString('en-IN')],
              ].map(([l,v])=>(
                <div className="receipt-row" key={l}>
                  <span className="receipt-label">{l}</span>
                  <span className="receipt-value">{v}</span>
                </div>
              ))}
            </div>
            <button className="modal-close-btn" onClick={()=>setSuccess(null)}>✓ Done</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentSection;