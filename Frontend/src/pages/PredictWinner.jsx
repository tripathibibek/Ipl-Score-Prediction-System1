// src/pages/PredictWinner.jsx
import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    EmojiEvents,
    TrendingUp,
    SportsCricket,
    LocationOn,
    Casino,
    BarChart
} from '@mui/icons-material';

const PredictWinner = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [matches, setMatches] = useState([]);
    const [selectedMatch, setSelectedMatch] = useState('');
    const [tossWinner, setTossWinner] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const response = await cricketAPI.getMatches();
                setMatches(response.data || []);
            } catch (err) {
                console.error('Error fetching matches:', err);
            }
        };
        fetchMatches();
    }, []);

    const handlePredict = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const match = matches.find(m => m._id === selectedMatch);
        if (!match) {
            setError('Please select a match');
            setLoading(false);
            return;
        }

        try {
            const response = await cricketAPI.predictWinner({
                team1: match.team1,
                team2: match.team2,
                venue: match.venue,
                tossWinner: tossWinner || null
            });

            setPrediction(response.data);
        } catch (err) {
            console.error('Prediction error:', err);
            setError(err.response?.data?.error || 'Failed to predict winner');
        } finally {
            setLoading(false);
        }
    };

    const selectedMatchData = matches.find(m => m._id === selectedMatch);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '40px' }}>
                <h1 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <EmojiEvents style={{ color: 'var(--accent)', fontSize: '2.5rem' }} />
                    Match Winner Predictor
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    Predict match outcomes using AI-powered analysis of historical head-to-head records
                </p>
            </div>

            {!user && (
                <div className="glass-card" style={{ padding: '24px', marginBottom: '32px', textAlign: 'center', background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                    <p style={{ color: 'var(--accent)', marginBottom: '12px' }}>
                        🔒 You need to be logged in to use the Winner Predictor
                    </p>
                    <button className="btn-primary" onClick={() => navigate('/login')}>
                        Sign In to Continue
                    </button>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: prediction ? '1fr 1.2fr' : '1fr', gap: '32px' }}>
                {/* Prediction Form */}
                <div className="glass-card">
                    <h3 style={{ marginBottom: '24px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <SportsCricket style={{ color: 'var(--primary)' }} />
                        Select Match
                    </h3>

                    <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {error && (
                            <div style={{ padding: '12px', background: 'rgba(248, 113, 113, 0.1)', border: '1px solid rgba(248, 113, 113, 0.3)', borderRadius: '8px', color: '#f87171', fontSize: '0.9rem' }}>
                                {error}
                            </div>
                        )}

                        {/* Match Selector */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                Upcoming Match
                            </label>
                            <select
                                value={selectedMatch}
                                onChange={(e) => {
                                    setSelectedMatch(e.target.value);
                                    setTossWinner('');
                                    setPrediction(null);
                                }}
                                required
                                disabled={!user}
                                className="form-input"
                                style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                            >
                                <option value="" style={{ background: '#1e293b' }}>-- Select a match --</option>
                                {matches.map(match => (
                                    <option key={match._id} value={match._id} style={{ background: '#1e293b' }}>
                                        {match.team1} vs {match.team2} - {new Date(match.date).toLocaleDateString()}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {selectedMatchData && (
                            <>
                                {/* Match Details */}
                                <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                        <LocationOn style={{ fontSize: '1rem', color: 'var(--accent)' }} />
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Venue</span>
                                    </div>
                                    <div style={{ fontSize: '1rem', fontWeight: '600' }}>{selectedMatchData.venue}</div>
                                </div>

                                {/* Toss Winner (Optional) */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        <Casino style={{ fontSize: '1rem', marginRight: '6px', verticalAlign: 'middle' }} />
                                        Toss Winner (Optional)
                                    </label>
                                    <select
                                        value={tossWinner}
                                        onChange={(e) => setTossWinner(e.target.value)}
                                        disabled={!user}
                                        className="form-input"
                                        style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                    >
                                        <option value="" style={{ background: '#1e293b' }}>Not decided yet</option>
                                        <option value={selectedMatchData.team1} style={{ background: '#1e293b' }}>{selectedMatchData.team1}</option>
                                        <option value={selectedMatchData.team2} style={{ background: '#1e293b' }}>{selectedMatchData.team2}</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || !user}
                                    className="btn-primary"
                                    style={{ width: '100%', padding: '16px', fontSize: '1rem', justifyContent: 'center' }}
                                >
                                    {loading ? 'Analyzing...' : 'Predict Winner'}
                                </button>
                            </>
                        )}
                    </form>
                </div>

                {/* Prediction Results */}
                {prediction && (
                    <div className="glass-card">
                        <h3 style={{ marginBottom: '24px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <TrendingUp style={{ color: 'var(--accent)' }} />
                            AI Prediction
                        </h3>

                        {/* Win Probabilities */}
                        <div style={{ marginBottom: '32px' }}>
                            <div style={{ marginBottom: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{prediction.team1}</span>
                                    <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                                        {prediction.team1_probability}%
                                    </span>
                                </div>
                                <div style={{ height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${prediction.team1_probability}%`,
                                        background: 'linear-gradient(90deg, var(--primary), #3b82f6)',
                                        borderRadius: '10px',
                                        transition: 'width 1s ease'
                                    }} />
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{prediction.team2}</span>
                                    <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--secondary)' }}>
                                        {prediction.team2_probability}%
                                    </span>
                                </div>
                                <div style={{ height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${prediction.team2_probability}%`,
                                        background: 'linear-gradient(90deg, var(--secondary), #8b5cf6)',
                                        borderRadius: '10px',
                                        transition: 'width 1s ease'
                                    }} />
                                </div>
                            </div>
                        </div>

                        {/* Confidence Score */}
                        <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', marginBottom: '24px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '4px', textTransform: 'uppercase' }}>
                                AI Confidence
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                {prediction.confidence}%
                            </div>
                        </div>

                        {/* Head-to-Head Stats */}
                        {prediction.head_to_head && (
                            <div style={{ marginBottom: '24px' }}>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase' }}>
                                    <BarChart style={{ fontSize: '1rem', marginRight: '6px', verticalAlign: 'middle' }} />
                                    Head-to-Head Record
                                </h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                                    <div style={{ padding: '12px', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '8px', textAlign: 'center' }}>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                                            {prediction.head_to_head.team1_wins}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{prediction.team1} Wins</div>
                                    </div>
                                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                            {prediction.head_to_head.total_matches}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Total Matches</div>
                                    </div>
                                    <div style={{ padding: '12px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '8px', textAlign: 'center' }}>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>
                                            {prediction.head_to_head.team2_wins}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{prediction.team2} Wins</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Key Factors */}
                        {prediction.factors && prediction.factors.length > 0 && (
                            <div>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase' }}>
                                    Key Insights
                                </h4>
                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {prediction.factors.map((factor, idx) => (
                                        <li key={idx} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '10px' }}>
                                            <span style={{ color: 'var(--accent)' }}>•</span>
                                            {factor}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PredictWinner;
