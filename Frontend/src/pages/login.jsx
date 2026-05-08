// src/pages/login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cricketAPI } from '../services/api';
import {
    Email,
    Lock,
    Security,
    ArrowForwardIos
} from '@mui/icons-material';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await cricketAPI.login(formData);
            const user = response.data.user;
            if (user) {
                loginUser(user);
                navigate(user.role === 'admin' ? '/admin/dashboard' : '/');
            } else {
                const userData = {
                    email: formData.email,
                    full_name: response.data.full_name || 'User',
                    role: response.data.role || 'user'
                };
                loginUser(userData);
                navigate(userData.role === 'admin' ? '/admin/dashboard' : '/');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Access Denied. Check credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#020617',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'Outfit', sans-serif"
        }}>
            {/* Dark Technical Background */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundSize: '40px 40px',
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
                zIndex: 0
            }} />

            <div style={{
                position: 'absolute',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 0
            }} />

            <div className="glass-card" style={{
                width: '100%',
                maxWidth: '460px',
                padding: '56px',
                position: 'relative',
                zIndex: 1,
                background: 'rgba(15, 23, 42, 0.6)',
                boxShadow: '0 0 50px rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '4px'
            }}>
                {/* Access Badge */}
                <div style={{
                    position: 'absolute',
                    top: '-30px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#020617',
                    padding: '10px 24px',
                    borderRadius: '50px',
                    border: '1px solid var(--primary)',
                    color: 'var(--primary)',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 0 20px rgba(74, 222, 128, 0.2)'
                }}>
                    <Security style={{ fontSize: '1rem' }} /> User Access Portal
                </div>

                <div style={{ textAlign: 'center', marginBottom: '48px', paddingTop: '10px' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'white', letterSpacing: '1px', marginBottom: '12px', textTransform: 'uppercase' }}>
                        Login
                    </h1>
                    <div style={{ height: '2px', width: '40px', background: 'var(--primary)', margin: '0 auto 16px' }} />
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                        Enter your credentials to access the IPL precision engine.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: '#f87171',
                        padding: '12px 16px',
                        fontSize: '0.8rem',
                        marginBottom: '32px',
                        borderLeft: '4px solid #ef4444',
                        fontWeight: '500'
                    }}>
                        FAULT: {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <label style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Access Key (Email)
                            </label>
                            <Email style={{ fontSize: '14px', color: 'var(--text-dim)' }} />
                        </div>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="name@analyst.com"
                                required
                                className="form-input"
                                style={{
                                    width: '100%',
                                    height: '50px',
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '4px',
                                    padding: '0 16px',
                                    color: 'white',
                                    fontSize: '0.9rem'
                                }}
                            />
                        </div>
                    </div>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <label style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Security Protocol (Password)
                            </label>
                            <Lock style={{ fontSize: '14px', color: 'var(--text-dim)' }} />
                        </div>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                required
                                className="form-input"
                                style={{
                                    width: '100%',
                                    height: '50px',
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '4px',
                                    padding: '0 16px',
                                    color: 'white',
                                    fontSize: '0.9rem'
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            height: '54px',
                            marginTop: '12px',
                            background: 'var(--primary)',
                            color: '#020617',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            transition: 'all 0.3s',
                            boxShadow: '0 4px 15px rgba(74, 222, 128, 0.3)'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                        {isLoading ? 'AUTHENTICATING...' : (
                            <>
                                INITIALIZE SESSION <ArrowForwardIos style={{ fontSize: '12px' }} />
                            </>
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '40px', textAlign: 'center' }}>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Don't have an ID? <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', marginLeft: '8px' }}>Register Access</Link>
                    </div>
                </div>
            </div>

            {/* Terminal Decoration */}
            <div style={{ position: 'absolute', bottom: '20px', right: '30px', color: 'rgba(255,255,255,0.05)', fontSize: '0.6rem', fontFamily: 'monospace', textAlign: 'right', pointerEvents: 'none' }}>
                USER_ACCESS_REV_2.4<br />
                ENCRYPTION_LEVEL: AES-256<br />
                STATUS: WAITING_AUTH
            </div>
        </div>
    );
};

export default Login;
