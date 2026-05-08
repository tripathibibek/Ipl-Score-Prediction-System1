import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { cricketAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import {
  Assessment,
  AdsClick,
  SportsCricket,
  Timeline,
  AddCircleOutline,
  Analytics,
  Download,
  Groups,
  ArrowForward
} from '@mui/icons-material';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalPredictions: 0,
    avgAccuracy: 0,
    avgScore: 0,
    recentAccuracy: 0
  });
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const [statsRes, historyRes] = await Promise.all([
          cricketAPI.getDashboardStats(user.id || user._id),
          cricketAPI.getPredictionHistory(user.id || user._id)
        ]);
        setStats(statsRes.data);
        setHistory(historyRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const formatAccuracy = (acc) => (acc ? `${acc}%` : '0%');

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '60vh', gap: '20px' }}>
        <div className="loading">Syncing your cricket profile...</div>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Fetching your latest performance metrics</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Decorative Background Glows */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-50px',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
        zIndex: -1,
        opacity: 0.5
      }} />

      {/* Hero / Header Section */}
      <div style={{ marginBottom: '40px' }}>
        <h1 className="section-title">Match Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          {user ? (
            <>Welcome back, <span style={{ color: 'white', fontWeight: 'bold' }}>{user.full_name?.split(' ')[0]}</span>. Here's your cricket analytics overview.</>
          ) : (
            <>Welcome, <span style={{ color: 'white', fontWeight: 'bold' }}>Guest</span>. Log in to track your predictions and accuracy.</>
          )}
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {[
          { label: 'Total Predictions', value: stats.totalPredictions, icon: <Assessment />, color: 'var(--secondary)' },
          { label: 'Avg Accuracy', value: formatAccuracy(stats.avgAccuracy), icon: <AdsClick />, color: 'var(--primary)' },
          { label: 'Season Average', value: stats.avgScore, icon: <SportsCricket />, color: 'var(--accent)' },
          { label: 'Recent Trend', value: formatAccuracy(stats.recentAccuracy), icon: <Timeline />, color: '#a855f7' }
        ].map((item, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative' }}>
            {!user && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
                borderRadius: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                fontSize: '0.75rem',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer'
              }} onClick={() => navigate('/login')}>
                LOGIN TO VIEW
              </div>
            )}
            <div style={{
              background: `rgba(${item.color === 'var(--primary)' ? '74, 222, 128' : '96, 165, 250'}, 0.1)`,
              padding: '16px',
              borderRadius: '16px',
              color: item.color,
              display: 'flex',
              boxShadow: `0 0 15px ${item.color}22`
            }}>
              {React.cloneElement(item.icon, { style: { fontSize: '2rem' } })}
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>
                {item.label}
              </span>
              <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white' }}>
                {user ? item.value : '---'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analysis Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', marginBottom: '48px' }}>
        {/* Chart Card */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.3rem' }}>Analytics Insight</h3>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Last 7 Matches
            </div>
          </div>

          <div style={{ height: '240px', display: 'flex', alignItems: 'flex-end', gap: '16px', padding: '0 10px' }}>
            {history.length > 0 ? (
              history.slice(0, 7).reverse().map((match, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '100%',
                    background: 'linear-gradient(to top, var(--primary), #22c55e)',
                    height: `${match.accuracy || 70}%`,
                    borderRadius: '8px 8px 4px 4px',
                    position: 'relative',
                    boxShadow: '0 0 20px var(--primary-glow)'
                  }}>
                    <div style={{ position: 'absolute', top: '-25px', width: '100%', textAlign: 'center', fontSize: '0.8rem', color: 'white', fontWeight: 'bold' }}>
                      {Math.round(match.accuracy || 70)}%
                    </div>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textAlign: 'center' }}>M{i + 1}</span>
                </div>
              ))
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-dim)', border: '2px dashed rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                Generate your first prediction to see trends
              </div>
            )}
          </div>
        </div>

        {/* Recent Matches Card */}
        <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Recent History</h3>
            <button
              onClick={() => navigate('/history')}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}
            >
              See All <ArrowForward style={{ fontSize: '1rem' }} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, position: 'relative' }}>
            {!user && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(8px)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                padding: '20px',
                textAlign: 'center'
              }}>
                <p style={{ color: 'white', fontWeight: 'bold', marginBottom: '12px', fontSize: '0.9rem' }}>Private Archive</p>
                <button className="btn-primary" onClick={() => navigate('/login')} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Sign In</button>
              </div>
            )}
            {history.length > 0 ? (
              history.slice(0, 3).map((match, idx) => (
                <div key={idx} style={{
                  padding: '16px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'all 0.3s'
                }}
                  className="hover-bright"
                >
                  <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px', color: 'white' }}>
                    {match.match_teams}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      {new Date(match.date).toLocaleDateString()}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                      {Math.round(match.predicted_score)} Runs
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '40px' }}>{user ? 'No history found' : 'Login to view history'}</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 style={{ marginBottom: '24px', fontSize: '1.3rem' }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            { title: 'Predict Score', sub: 'Generate live match predictions', icon: <AddCircleOutline />, path: '/predict', color: 'var(--primary)' },
            { title: 'Match Analysis', sub: 'Deep dive into team performance', icon: <Analytics />, path: '/analysis', color: 'var(--secondary)' },
            { title: 'Export History', sub: 'Download your prediction logs', icon: <Download />, path: '/history', color: '#94a3b8' }
          ].map((action, idx) => (
            <div
              key={idx}
              className="glass-card"
              onClick={() => navigate(action.path)}
              style={{ cursor: 'pointer', padding: '24px' }}
            >
              <div style={{ color: action.color, marginBottom: '16px' }}>
                {React.cloneElement(action.icon, { style: { fontSize: '2.5rem' } })}
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{action.title}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{action.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;