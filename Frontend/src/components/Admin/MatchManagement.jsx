// src/components/Admin/MatchManagement.jsx
import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../../services/api';
import {
    Event,
    DeleteSweep,
    AddBox,
    LocationOn,
    TwoWheeler
} from '@mui/icons-material';

const STADIUMS = [
    "Arun Jaitley Stadium", "Arun Jaitley Stadium, Delhi", "Barabati Stadium",
    "Barsapara Cricket Stadium, Guwahati", "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow",
    "Brabourne Stadium", "Brabourne Stadium, Mumbai", "Buffalo Park",
    "De Beers Diamond Oval", "Dr DY Patil Sports Academy", "Dr DY Patil Sports Academy, Mumbai",
    "Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium", "Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium, Visakhapatnam",
    "Dubai International Cricket Stadium", "Eden Gardens", "Eden Gardens, Kolkata",
    "Feroz Shah Kotla", "Green Park", "Himachal Pradesh Cricket Association Stadium",
    "Himachal Pradesh Cricket Association Stadium, Dharamsala", "Holkar Cricket Stadium",
    "JSCA International Stadium Complex", "Kingsmead", "M Chinnaswamy Stadium",
    "M Chinnaswamy Stadium, Bengaluru", "M.Chinnaswamy Stadium", "MA Chidambaram Stadium",
    "MA Chidambaram Stadium, Chepauk", "MA Chidambaram Stadium, Chepauk, Chennai",
    "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    "Maharaja Yadavindra Singh International Cricket Stadium, New Chandigarh",
    "Maharashtra Cricket Association Stadium", "Maharashtra Cricket Association Stadium, Pune",
    "Narendra Modi Stadium, Ahmedabad", "Nehru Stadium", "New Wanderers Stadium",
    "Newlands", "OUTsurance Oval", "Punjab Cricket Association IS Bindra Stadium",
    "Punjab Cricket Association IS Bindra Stadium, Mohali",
    "Punjab Cricket Association IS Bindra Stadium, Mohali, Chandigarh",
    "Punjab Cricket Association Stadium, Mohali", "Rajiv Gandhi International Stadium",
    "Rajiv Gandhi International Stadium, Uppal", "Rajiv Gandhi International Stadium, Uppal, Hyderabad",
    "Sardar Patel Stadium, Motera", "Saurashtra Cricket Association Stadium",
    "Sawai Mansingh Stadium", "Sawai Mansingh Stadium, Jaipur",
    "Shaheed Veer Narayan Singh International Stadium", "Sharjah Cricket Stadium",
    "Sheikh Zayed Stadium", "St George's Park", "Subrata Roy Sahara Stadium",
    "SuperSport Park", "Vidarbha Cricket Association Stadium, Jamtha",
    "Wankhede Stadium", "Wankhede Stadium, Mumbai", "Zayed Cricket Stadium, Abu Dhabi"
];

const MatchManagement = () => {
    const [matches, setMatches] = useState([]);
    const [teams, setTeams] = useState([]);
    const [formData, setFormData] = useState({
        team1: '',
        team2: '',
        date: '',
        venue: '',
        matchType: 'League'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchData = async () => {
        try {
            const [matchesRes, teamsRes] = await Promise.all([
                cricketAPI.getMatches(),
                cricketAPI.getTeams()
            ]);
            setMatches(matchesRes.data);
            setTeams(teamsRes.data);
        } catch (err) {
            setError('Failed to synchronize match database.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddMatch = async (e) => {
        e.preventDefault();
        if (formData.team1 === formData.team2) {
            setError('Contending teams must be unique entities.');
            return;
        }

        setIsLoading(true);
        try {
            await cricketAPI.addMatch(formData);
            setFormData({ team1: '', team2: '', date: '', venue: '', matchType: 'League' });
            setError('');
            fetchData();
        } catch (err) {
            setError('Failed to deploy new match protocol.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteMatch = async (id) => {
        if (!window.confirm('Delete this match record?')) return;
        try {
            await cricketAPI.deleteMatch(id);
            fetchData();
        } catch (err) {
            setError('System deletion fault.');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '4px' }}>Match Scheduling</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Core protocol for upcoming season fixtures.</p>
                </div>
                <div style={{ background: 'var(--secondary-glow)', padding: '12px', borderRadius: '12px', display: 'flex' }}>
                    <Event style={{ color: 'var(--secondary)' }} />
                </div>
            </div>

            <form onSubmit={handleAddMatch} style={{
                background: 'rgba(255,255,255,0.02)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.05)',
                marginBottom: '40px'
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                    <select name="matchType" value={formData.matchType} onChange={handleChange} required className="form-input">
                        <option value="League" style={{ background: '#1e293b' }}>League Match</option>
                        <option value="Playoff" style={{ background: '#1e293b' }}>Playoff</option>
                        <option value="Final" style={{ background: '#1e293b' }}>Final</option>
                    </select>
                    <select name="team1" value={formData.team1} onChange={handleChange} required className="form-input">
                        <option value="">{formData.matchType === 'League' ? 'Home Team' : 'Team 1'}</option>
                        {teams.map(team => (
                            <option key={team._id} value={team.name} style={{ background: '#1e293b' }}>{team.name}</option>
                        ))}
                    </select>
                    <select name="team2" value={formData.team2} onChange={handleChange} required className="form-input">
                        <option value="">{formData.matchType === 'League' ? 'Away Team' : 'Team 2'}</option>
                        {teams.map(team => (
                            <option key={team._id} value={team.name} style={{ background: '#1e293b' }}>{team.name}</option>
                        ))}
                    </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '8px', display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', position: 'relative', zIndex: 1 }}>Match Date</label>
                        <input type="date" name="date" value={formData.date} onChange={handleChange} required className="form-input" />
                    </div>
                    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '8px', display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', position: 'relative', zIndex: 1 }}>Stadium Venue</label>
                        <select name="venue" value={formData.venue} onChange={handleChange} required className="form-input" style={{ position: 'relative', zIndex: 0 }}>
                            <option value="">Select Stadium</option>
                            {STADIUMS.map(stadium => (
                                <option key={stadium} value={stadium} style={{ background: '#1e293b' }}>{stadium}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <button type="submit" className="btn-primary" disabled={isLoading} style={{ width: '100%', justifyContent: 'center', height: '50px' }}>
                    {isLoading ? 'Deploying...' : (
                        <>
                            <AddBox /> Schedule Match
                        </>
                    )}
                </button>
                {error && <p style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '12px', textAlign: 'center' }}>{error}</p>}
            </form>

            <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Fixture</th>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Date</th>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Venue</th>
                            <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {matches.map((match) => (
                            <tr key={match._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                <td style={{ padding: '16px 24px' }}>
                                    <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {match.team1} <span style={{ color: 'var(--text-dim)', fontWeight: 'normal' }}>v</span> {match.team2}
                                    </div>
                                    {match.matchType && match.matchType !== 'League' && (
                                        <div style={{ fontSize: '0.7rem', color: 'var(--secondary)', marginTop: '4px', letterSpacing: '0.5px' }}>
                                            {match.matchType.toUpperCase()}
                                        </div>
                                    )}
                                </td>
                                <td style={{ padding: '16px 24px', fontSize: '0.9rem' }}>{new Date(match.date).toLocaleDateString()}</td>
                                <td style={{ padding: '16px 24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{match.venue}</td>
                                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                    <button
                                        onClick={() => handleDeleteMatch(match._id)}
                                        style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', padding: '4px' }}
                                    >
                                        <DeleteSweep fontSize="small" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MatchManagement;
