// src/pages/register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cricketAPI } from '../services/api';
import {
    Person,
    Email,
    Lock,
    AppRegistration,
    SportsCricket,
    ArrowForward
} from '@mui/icons-material';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        setIsLoading(true);
        try {
            const { confirmPassword, ...registerData } = formData;
            await cricketAPI.register(registerData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed.');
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
            background: 'radial-gradient(circle at bottom right, #1e293b 0%, #0a0e14 100%)',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative Orbs */}
            <div style={{ position: 'absolute', top: '10%', right: '10%', width: '30%', height: '30%', background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', opacity: 0.2 }} />
            <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '30%', height: '30%', background: 'radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, transparent 70%)', opacity: 0.2 }} />

            <div className="glass-card" style={{
                width: '100%',
                maxWidth: '500px',
                padding: '40px',
                textAlign: 'center',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <div style={{
                    background: 'var(--secondary)',
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    boxShadow: '0 0 20px rgba(96, 165, 250, 0.3)'
                }}>
                    <SportsCricket style={{ color: '#0a101f', fontSize: '1.8rem' }} />
                </div>

                <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '8px', color: 'white' }}>
                    Create Account
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>
                    Join the pro analytics network
                </p>

                {error && (
                    <div style={{
                        background: 'rgba(248, 113, 113, 0.1)',
                        color: '#f87171',
                        padding: '12px',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        marginBottom: '20px',
                        border: '1px solid rgba(248, 113, 113, 0.2)'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ textAlign: 'left' }}>
                        <div style={{ position: 'relative' }}>
                            <Person style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: '1.1rem' }} />
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Full Name"
                                required
                                className="form-input"
                                style={{ width: '100%', paddingLeft: '48px' }}
                            />
                        </div>
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <div style={{ position: 'relative' }}>
                            <Email style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: '1.1rem' }} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email Address"
                                required
                                className="form-input"
                                style={{ width: '100%', paddingLeft: '48px' }}
                            />
                        </div>
                    </div>

                    <div style={{ textAlign: 'left', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div style={{ position: 'relative' }}>
                            <Lock style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: '1.1rem' }} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                required
                                className="form-input"
                                style={{ width: '100%', paddingLeft: '48px' }}
                            />
                        </div>
                        <div style={{ position: 'relative' }}>
                            <Lock style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: '1.1rem' }} />
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm"
                                required
                                className="form-input"
                                style={{ width: '100%', paddingLeft: '48px' }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={isLoading}
                        style={{ width: '100%', justifyContent: 'center', height: '54px', marginTop: '8px' }}
                    >
                        {isLoading ? 'Creating Account...' : (
                            <>
                                Get Started <ArrowForward />
                            </>
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--secondary)', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
