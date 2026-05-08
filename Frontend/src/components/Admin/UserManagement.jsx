// src/components/Admin/UserManagement.jsx
import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../../services/api';
import {
    PersonOutline,
    AdminPanelSettings,
    DeleteForever,
    Security,
    History
} from '@mui/icons-material';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [historyModalUser, setHistoryModalUser] = useState(null);
    const [userHistory, setUserHistory] = useState([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(false);

    const handleViewHistory = async (user) => {
        setHistoryModalUser(user);
        setIsLoadingHistory(true);
        try {
            const response = await cricketAPI.getPredictionHistory(user._id);
            setUserHistory(response.data);
        } catch (err) {
            console.error('Failed to fetch user history', err);
        } finally {
            setIsLoadingHistory(false);
        }
    };

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await cricketAPI.getUsers();
            setUsers(response.data);
        } catch (err) {
            setError('Failed to fetch user database.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Revoke all access for this user permanently?')) return;
        try {
            await cricketAPI.deleteUser(id);
            fetchUsers();
        } catch (err) {
            setError('Access revocation failed.');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '4px' }}>User Governance</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Management of global system access and authentication roles.</p>
                </div>
                <div style={{ background: 'var(--primary-glow)', padding: '12px', borderRadius: '12px', display: 'flex' }}>
                    <Security style={{ color: 'var(--primary)' }} />
                </div>
            </div>

            {error && <p style={{ color: '#f87171', marginBottom: '20px' }}>{error}</p>}

            <div style={{ overflow: 'hidden', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Individual</th>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Contact Email</th>
                            <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Joined Date</th>
                            <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Security Role</th>
                            <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Activity</th>
                            <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Compliance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>Scanning users...</td></tr>
                        ) : (
                            users.map((u) => (
                                <tr key={u._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                    <td style={{ padding: '16px 24px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <PersonOutline fontSize="small" />
                                            </div>
                                            <span style={{ fontWeight: 'bold' }}>{u.full_name}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{u.email}</td>
                                    <td style={{ padding: '16px 24px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                                        {new Date(u.created_at).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                                        <div style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '0.7rem',
                                            fontWeight: 'bold',
                                            textTransform: 'uppercase',
                                            background: u.role === 'admin' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(96, 165, 250, 0.1)',
                                            color: u.role === 'admin' ? '#4ade80' : '#60a5fa',
                                            border: `1px solid ${u.role === 'admin' ? 'rgba(74, 222, 128, 0.2)' : 'rgba(96, 165, 250, 0.2)'}`,
                                            minWidth: '70px',
                                            justifyContent: 'center'
                                        }}>
                                            {u.role === 'admin' && <AdminPanelSettings style={{ fontSize: '0.8rem' }} />}
                                            {u.role || 'user'}
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                                        <button
                                            onClick={() => handleViewHistory(u)}
                                            style={{
                                                background: 'rgba(255,255,255,0.05)',
                                                border: '1px solid rgba(255,255,255,0.1)',
                                                color: 'var(--text-dim)',
                                                padding: '6px 12px',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                fontSize: '0.75rem',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseOver={(e) => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
                                            onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                                        >
                                            <History fontSize="small" /> View
                                        </button>
                                    </td>
                                    <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                        <button
                                            onClick={() => handleDeleteUser(u._id)}
                                            disabled={u.role === 'admin'}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                color: u.role === 'admin' ? 'transparent' : '#f87171',
                                                cursor: u.role === 'admin' ? 'default' : 'pointer',
                                                padding: '4px'
                                            }}
                                        >
                                            <DeleteForever fontSize="small" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {historyModalUser && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="glass-card" style={{ width: '600px', maxWidth: '90%', maxHeight: '80vh', overflowY: 'auto', padding: '32px', position: 'relative', background: 'var(--bg-deep)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <button onClick={() => setHistoryModalUser(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
                        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
                            <History style={{ color: 'var(--primary)' }} /> Predictions by {historyModalUser.full_name}
                        </h3>
                        {isLoadingHistory ? (
                            <p style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '20px' }}>Loading history...</p>
                        ) : userHistory.length > 0 ? (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                        <th style={{ textAlign: 'left', padding: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date</th>
                                        <th style={{ textAlign: 'left', padding: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Match</th>
                                        <th style={{ textAlign: 'right', padding: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Prediction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userHistory.map((pred, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '12px', fontSize: '0.85rem', color: 'white' }}>{new Date(pred.date).toLocaleDateString()}</td>
                                            <td style={{ padding: '12px', fontSize: '0.85rem', color: 'white' }}>{pred.match_teams}</td>
                                            <td style={{ padding: '12px', fontSize: '0.9rem', textAlign: 'right', color: 'var(--primary)', fontWeight: 'bold' }}>{pred.predicted_score || pred.team1_probability + '%'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                <p style={{ color: 'var(--text-dim)', margin: 0 }}>No record of analytical activity.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
