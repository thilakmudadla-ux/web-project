import React, { useState } from 'react';

function SignIn({ onLogin }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock authentication
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (credentials.username === 'user' && credentials.password === 'pass') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      padding: '2rem'
    }}>
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '24px',
        padding: '3rem',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center',
        boxShadow: 'var(--shadow-lg)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, var(--accent), #f97316)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          margin: '0 auto 1.5rem',
          boxShadow: '0 8px 24px rgba(245,158,11,0.4)'
        }}>
          ⚡
        </div>
        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: '2rem',
          fontWeight: 800,
          color: 'var(--text)',
          marginBottom: '0.5rem'
        }}>
          Volt<span style={{color: 'var(--accent)'}}>Grid</span>
        </h1>
        <p style={{
          color: 'var(--text-dim)',
          marginBottom: '2rem',
          fontSize: '0.9rem'
        }}>
          Sign in to your TNEB Consumer Portal
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={credentials.username}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1.5px solid var(--border)',
                borderRadius: '12px',
                background: 'var(--surface2)',
                color: 'var(--text)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              required
            />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1.5px solid var(--border)',
                borderRadius: '12px',
                background: 'var(--surface2)',
                color: 'var(--text)',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              required
            />
          </div>
          {error && (
            <div style={{
              color: 'var(--danger)',
              fontSize: '0.85rem',
              marginBottom: '1rem',
              padding: '0.5rem',
              background: 'rgba(239,68,68,0.1)',
              borderRadius: '8px'
            }}>
              ⚠ {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '1rem',
              background: 'linear-gradient(135deg, var(--accent), #f97316)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontFamily: 'Syne, sans-serif',
              fontSize: '1rem',
              fontWeight: 800,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 6px 20px rgba(245,158,11,0.4)',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={{
          marginTop: '2rem',
          fontSize: '0.8rem',
          color: 'var(--text-dim)'
        }}>
          Demo Credentials: user / pass
        </div>
      </div>
    </div>
  );
}

export default SignIn;