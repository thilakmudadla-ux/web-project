import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1.1rem',color:'var(--text)',marginBottom:'0.5rem'}}>
        ⚡ VoltGrid — Electricity Bill Management System
      </div>
      <div>Tamil Nadu Generation and Distribution Corporation (TNEB) | Consumer Portal</div>
      <div style={{marginTop:'0.5rem',fontSize:'0.78rem'}}>© 2026 VoltGrid | Built with React + HTML + CSS + JavaScript</div>
    </footer>
  );
}

export default Footer;