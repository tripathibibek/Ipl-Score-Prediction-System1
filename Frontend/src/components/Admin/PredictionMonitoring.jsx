import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../../services/api';
import {
    Assessment,
    Timeline,
    CompareArrows,
    Hub,
    TrendingUp,
    CrisisAlert
} from '@mui/icons-material';

const PredictionMonitoring = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await cricketAPI.getAdminStats();
                setStats(response.data);
            } catch (err) {
                console.error("Error fetching admin stats:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>
            Initializing global data stream...
        </div>
    );

    if (!stats) return (
        <div style={{ padding: '40px', textAlign: 'center', color: '#f87171' }}>
            <CrisisAlert style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.5 }} />
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '8px' }}>
                Failed to establish neural link with prediction engine.
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>
                The global intelligence feed is temporarily offline or unreachable.
            </div>
            <button
                onClick={() => window.location.reload()}
                style={{
                    marginTop: '24px',
                    padding: '8px 20px',
                    background: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid #f87171',
                    color: '#f87171',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                }}
            >
                RETRY HANDSHAKE
            </button>
        </div>
    );

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                <div style={{ background: 'var(--primary-glow)', padding: '12px', borderRadius: '15px', display: 'flex' }}>
                    <Hub style={{ color: 'var(--primary)', fontSize: '2rem' }} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '900', margin: 0 }}>Strategic Oversight</h2>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>Global prediction telemetry and system-wide intelligence.</p>
                </div>
            </div>

            {/* Top Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '40px' }}>
                {[
                    { label: 'Total Analyses', value: stats?.totalPredictions || 0, icon: <Assessment />, color: 'var(--primary)' },
                    { label: 'AI Accuracy', value: (stats?.modelAccuracy || 0) + '%', icon: <Timeline />, color: '#4ade80' },
                    { label: 'System status', value: stats?.systemStatus || 'Unknown', icon: <CompareArrows />, color: '#60a5fa' },
                    { label: 'Avg Projected', value: stats?.avgScore || 0, icon: <TrendingUp />, color: '#f472b6' }
                ].map((stat, i) => (
                    <div className="glass-card" key={i} style={{ padding: '24px', position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1, fontSize: '4rem', display: 'flex' }}>
                            {stat.icon}
                        </div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '12px' }}>
                            {stat.label}
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: stat.color }}>
                            {stat.value}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '32px' }}>
                {/* Global Activity Table */}
                <div className="glass-card" style={{ padding: '32px', background: 'rgba(255,255,255,0.01)' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <CrisisAlert style={{ color: 'var(--primary)' }} /> Live Intelligence Feed
                    </h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>TIMESTAMP</th>
                                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>SCENARIO</th>
                                    <th style={{ textAlign: 'right', padding: '16px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>PROJECTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats?.recentActivity && stats.recentActivity.length > 0 ? (
                                    stats.recentActivity.map((p, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                            <td style={{ padding: '16px', fontSize: '0.85rem' }}>
                                                {new Date(p.date).toLocaleString()}
                                            </td>
                                            <td style={{ padding: '16px', fontSize: '0.85rem' }}>
                                                <div style={{ fontWeight: 'bold' }}>{p.match_teams}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                                    Batting: {p.batting_team}
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px', textAlign: 'right', fontWeight: '900', color: 'var(--primary)' }}>
                                                {p.predicted_score}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>
                                            No recent activity detected.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Team Distribution Chart */}
                <div className="glass-card" style={{ padding: '32px', background: 'rgba(255,255,255,0.01)' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Analysis Distribution</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {stats?.teamDistribution && stats.teamDistribution.length > 0 ? (
                            stats.teamDistribution.map((t, i) => (
                                <div key={i}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                                        <span>{t._id || 'Unknown Team'}</span>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{t.count}</span>
                                    </div>
                                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                        <div style={{
                                            height: '100%',
                                            width: `${stats.totalPredictions > 0 ? (t.count / stats.totalPredictions) * 100 : 0}%`,
                                            background: 'linear-gradient(to right, var(--primary), var(--secondary))'
                                        }} />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '20px' }}>
                                Insufficient data for distribution.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PredictionMonitoring;
