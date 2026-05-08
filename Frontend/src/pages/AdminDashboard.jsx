// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';
import TeamManagement from '../components/Admin/TeamManagement';
import MatchManagement from '../components/Admin/MatchManagement';
import UserManagement from '../components/Admin/UserManagement';
import PredictionMonitoring from '../components/Admin/PredictionMonitoring';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    AdminPanelSettings,
    Logout,
    Web,
    Group,
    SportsCricket,
    Security,
    Hub
} from '@mui/icons-material';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('analytics');
    const { adminUser, logoutAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutAdmin();
        navigate('/admin/login');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-deep)',
            color: 'white',
            fontFamily: "'Outfit', sans-serif"
        }}>
            {/* Admin Sticky Header */}
            <header style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                background: 'rgba(15, 23, 42, 0.8)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                padding: '16px 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: 'var(--primary-glow)', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Security style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0 }}>Command Center</h1>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Secured Administrative Access</p>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right', display: 'block' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{adminUser?.full_name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>Authorized {adminUser?.role}</div>
                    </div>
                    <div style={{ height: '32px', width: '1px', background: 'rgba(255,255,255,1)' }} />
                    <button onClick={() => navigate('/')} className="glass" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'white' }}>
                        <Web fontSize="small" /> User Site
                    </button>
                    <button onClick={handleLogout} style={{ border: 'none', background: 'rgba(248, 113, 113, 0.1)', color: '#f87171', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                        <Logout fontSize="small" /> Exit
                    </button>
                </div>
            </header>

            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px' }}>
                <div style={{ display: 'flex', gap: '32px' }}>
                    {/* Sidebar Nav */}
                    <nav style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[
                            { id: 'analytics', label: 'Strategic Oversight', icon: <Hub /> },
                            { id: 'teams', label: 'Team Authority', icon: <AdminPanelSettings /> },
                            { id: 'matches', label: 'Match Protocols', icon: <SportsCricket /> },
                            { id: 'users', label: 'User Governance', icon: <Group /> }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px 20px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: activeTab === tab.id ? 'var(--primary-glow)' : 'transparent',
                                    color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-dim)',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    fontSize: '0.95rem',
                                    fontWeight: activeTab === tab.id ? 'bold' : '500',
                                    transition: 'all 0.3s'
                                }}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    {/* Main Workspace */}
                    <main style={{ flex: 1 }}>
                        <div className="glass-card" style={{ padding: '40px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                            {activeTab === 'analytics' && <PredictionMonitoring />}
                            {activeTab === 'teams' && <TeamManagement />}
                            {activeTab === 'matches' && <MatchManagement />}
                            {activeTab === 'users' && <UserManagement />}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
