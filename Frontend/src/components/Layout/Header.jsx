import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  SportsCricket,
  Logout,
  TrendingUp,
  CheckCircle,
  Person,
  Login
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header style={{
      position: 'sticky',
      top: '20px',
      zIndex: 1000,
      padding: '0 24px',
      width: '100%',
      pointerEvents: 'none'
    }}>
      <div className="glass" style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '14px 28px',
        borderRadius: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        pointerEvents: 'auto',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary), #22c55e)',
            padding: '10px',
            borderRadius: '14px',
            display: 'flex',
            boxShadow: '0 0 20px var(--primary-glow)'
          }}>
            <SportsCricket style={{ color: '#0a101f', fontSize: '1.8rem' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontSize: '1.2rem',
              fontWeight: '800',
              color: 'white',
              letterSpacing: '0.5px',
              lineHeight: '1.1'
            }}>
              IPL PREDICTOR
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
              PRO ANALYTICS
            </span>
          </div>
        </Link>

        {/* Stats Section - Desktop Only */}
        <div style={{ display: 'flex', gap: '48px', alignItems: 'center' }} className="header-stats-desktop">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(74, 222, 128, 0.1)', display: 'flex' }}>
              <TrendingUp style={{ color: 'var(--primary)', fontSize: '1.2rem' }} />
            </div>
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: '600' }}>Live Matches</span>
              <span style={{ fontSize: '1rem', fontWeight: 'bold', color: 'white' }}>850+</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(96, 165, 250, 0.1)', display: 'flex' }}>
              <CheckCircle style={{ color: 'var(--secondary)', fontSize: '1.2rem' }} />
            </div>
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: '600' }}>AI Accuracy</span>
              <span style={{ fontSize: '1rem', fontWeight: 'bold', color: 'white' }}>92.5%</span>
            </div>
          </div>
        </div>

        {/* User Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {user ? (
            <>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                paddingRight: '16px',
                borderRight: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <span style={{ fontSize: '0.95rem', fontWeight: '700', color: 'white' }}>{user.full_name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  padding: '10px',
                  borderRadius: '14px',
                  background: 'rgba(255, 77, 77, 0.05)',
                  border: '1px solid rgba(255, 77, 77, 0.1)',
                  color: '#ff4d4d',
                  cursor: 'pointer',
                  display: 'flex',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 77, 77, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255, 77, 77, 0.3)';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 77, 77, 0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255, 77, 77, 0.1)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <Logout fontSize="small" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '14px',
                background: 'var(--primary)',
                color: '#0a101f',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '0.9rem',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 20px var(--primary-glow)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Login fontSize="small" />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;