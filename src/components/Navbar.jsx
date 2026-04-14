import React from 'react';

function Navbar({ theme, toggleTheme, activeSection, setActiveSection, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="nav-logo-icon">⚡</div>
        <div className="nav-brand-name">Volt<span>Grid</span></div>
      </div>
      <ul className="nav-links">
        {[["dashboard","Dashboard"],["bills","Bills"],["payment","Payment"],["analytics","Analytics"]].map(([id,label])=>(
          <li key={id}>
            <a href="#" className={activeSection===id?"active":""} onClick={e=>{e.preventDefault();setActiveSection(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <span className="theme-label">{theme==='dark'?'🌙 Dark':'☀️ Light'}</span>
        <button className={`theme-toggle ${theme==='dark'?'dark':''}`} onClick={toggleTheme} aria-label="Toggle theme"/>
        <button
          onClick={onLogout}
          style={{
            padding: '0.5rem 1rem',
            background: 'var(--danger)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            marginLeft: '0.5rem',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = 'var(--danger)'}
          onMouseOut={(e) => e.target.style.background = 'var(--danger)'}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;