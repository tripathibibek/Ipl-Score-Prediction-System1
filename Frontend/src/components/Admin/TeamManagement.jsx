// src/components/Admin/TeamManagement.jsx
import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../../services/api';
import {
    Add,
    DeleteOutline,
    Groups,
    ErrorOutline
} from '@mui/icons-material';

const TeamManagement = () => {
    const [teams, setTeams] = useState([]);
    const [newTeamName, setNewTeamName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchTeams = async () => {
        try {
            const response = await cricketAPI.getTeams();
            setTeams(response.data);
        } catch (err) {
            setError('Failed to fetch team registry.');
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    const handleAddTeam = async (e) => {
        e.preventDefault();
        if (!newTeamName.trim()) return;

        setIsLoading(true);
        try {
            await cricketAPI.addTeam({ name: newTeamName });
            setNewTeamName('');
            fetchTeams();
        } catch (err) {
            setError('Failed to register new franchise.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteTeam = async (id) => {
        if (!window.confirm('Terminate this franchise entry?')) return;
        try {
            await cricketAPI.deleteTeam(id);
            fetchTeams();
        } catch (err) {
            setError('Internal deletion error.');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '4px' }}>Team Registry</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Management of official IPL participating franchises.</p>
                </div>
                <div style={{ background: 'var(--primary-glow)', padding: '12px', borderRadius: '12px', display: 'flex' }}>
                    <Groups style={{ color: 'var(--primary)' }} />
                </div>
            </div>

            <form onSubmit={handleAddTeam} style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <input
                        type="text"
                        value={newTeamName}
                        onChange={(e) => setNewTeamName(e.target.value)}
                        placeholder="Franchise Name (e.g. Lucknow Super Giants)"
                        className="form-input"
                        style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn-primary" disabled={isLoading} style={{ width: '160px', justifyContent: 'center' }}>
                        {isLoading ? 'Processing...' : (
                            <>
                                <Add /> Add Team
                            </>
                        )}
                    </button>
                </div>
                {error && (
                    <div style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ErrorOutline fontSize="small" /> {error}
                    </div>
                )}
            </form>

            <div style={{ overflow: 'hidden', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Franchise Name</th>
                            <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>System ID</th>
                            <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Operations</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teams.map((team) => (
                            <tr key={team._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                <td style={{ padding: '16px 24px', fontWeight: '600' }}>{team.name}</td>
                                <td style={{ padding: '16px 24px', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
                                    {team._id.substring(0, 12)}...
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                    <button
                                        onClick={() => handleDeleteTeam(team._id)}
                                        style={{
                                            background: 'rgba(248, 113, 113, 0.1)',
                                            border: 'none',
                                            color: '#f87171',
                                            padding: '8px',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            display: 'inline-flex'
                                        }}
                                    >
                                        <DeleteOutline fontSize="small" />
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

export default TeamManagement;
