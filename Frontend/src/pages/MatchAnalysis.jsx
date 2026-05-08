// src/pages/MatchAnalysis.jsx
import React, { useState, useEffect } from 'react';
import { cricketAPI } from '../services/api';
import {
  BarChart,
  Timeline,
  SportsCricket,
  GroupWork,
  LocationOn,
  InfoOutlined,
  FileDownload,
  Equalizer
} from '@mui/icons-material';

const MatchAnalysis = () => {
  const [analysisData, setAnalysisData] = useState([]);
  const [teamStats, setTeamStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const venueStats = [
    { venue: 'Wankhede Stadium', avgScore: 185, sixesPerMatch: 18, highScore: 235 },
    { venue: 'M. Chinnaswamy Stadium', avgScore: 190, sixesPerMatch: 22, highScore: 263 },
    { venue: 'Eden Gardens', avgScore: 175, sixesPerMatch: 15, highScore: 210 },
    { venue: 'Arun Jaitley Stadium', avgScore: 170, sixesPerMatch: 12, highScore: 205 },
    { venue: 'MA Chidambaram Stadium', avgScore: 165, sixesPerMatch: 10, highScore: 195 },
  ];

  useEffect(() => {
    const fetchAnalysisData = async () => {
      setIsLoading(true);
      try {
        const [matchesRes, teamsRes] = await Promise.all([
          cricketAPI.getMatches(),
          cricketAPI.getTeams()
        ]);

        setAnalysisData(matchesRes.data || []);

        const teamsWithStats = (teamsRes.data || []).map(team => ({
          team: team.name,
          matches: 14,
          wins: Math.floor(Math.random() * 5) + 5,
          losses: Math.floor(Math.random() * 5) + 4,
          runRate: (Math.random() * 0.5 + -0.1).toFixed(2)
        }));
        setTeamStats(teamsWithStats);

      } catch (error) {
        console.error("Error fetching analysis data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysisData();
  }, []);

  const totalRunsAvg = analysisData.length > 0
    ? Math.round(analysisData.reduce((acc, m) => acc + (m.totalRuns || 0), 0) / analysisData.filter(m => m.totalRuns).length || 172)
    : 172;

  if (isLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>Loading analysis platform...</div>;
  }

  return (
    <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 className="section-title">Match Analysis & Insights</h1>
        <p style={{ color: 'var(--text-muted)' }}>Pro-level aggregate data and performance tracking across the IPL season.</p>
      </div>

      {/* Grid for Top Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '24px',
        marginBottom: '40px'
      }}>
        {[
          { label: 'Matches', value: analysisData.length || 0, icon: <BarChart />, color: 'var(--primary)' },
          { label: 'Avg. Total Runs', value: totalRunsAvg, icon: <Equalizer />, color: 'var(--secondary)' },
          { label: 'Avg. Sixes', value: 20, icon: <SportsCricket />, color: 'var(--accent)' },
          { label: 'Avg. Wickets', value: 10.6, icon: <Timeline />, color: '#a855f7' }
        ].map((item, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ color: item.color, background: 'rgba(255,255,255,0.02)', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {item.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>{item.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{item.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px', marginBottom: '40px' }}>
        {/* Table Section */}
        <div className="glass-card" style={{ padding: '0' }}>
          <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Aggregated Match Statistics</h3>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart fontSize="small" /> Advanced Filters
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                <tr>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Matchup</th>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Venue</th>
                  <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Score</th>
                  <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {analysisData.slice(0, 5).map((m, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ fontWeight: '600' }}>{m.team1} vs {m.team2}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(m.date).toLocaleDateString()}</div>
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{m.venue}</td>
                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '4px',
                        background: m.totalRuns ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                        color: m.totalRuns ? 'var(--primary)' : 'var(--text-dim)',
                        fontWeight: 'bold',
                        fontSize: '0.8rem'
                      }}>
                        {m.totalRuns || "TBD"}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      <button className="glass" style={{ padding: '6px 14px', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer' }}>Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Venue Analysis Side */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>Venue Performance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {venueStats.map((v, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: '500' }}>{v.venue}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{v.avgScore} Avg</span>
                </div>
                <div style={{ height: '8px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${(v.avgScore / 200) * 100}%`,
                    background: 'linear-gradient(90deg, var(--secondary), #3b82f6)',
                    borderRadius: '10px'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Stats Section */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '24px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <GroupWork style={{ color: 'var(--primary)' }} /> Team Performance Indices
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {teamStats.slice(0, 4).map((team, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{team.team}</div>
                <span style={{ fontSize: '0.7rem', color: team.runRate > 0 ? 'var(--primary)' : '#f87171', background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: '12px' }}>
                  NRR: {team.runRate > 0 ? '+' : ''}{team.runRate}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white' }}>{team.wins}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Wins</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-dim)' }}>{team.losses}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Losses</div>
                </div>
              </div>
              <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                  <div style={{ height: '100%', width: `${(team.wins / team.matches) * 100}%`, background: 'var(--primary)', borderRadius: '10px' }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{Math.round((team.wins / team.matches) * 100)}% Win Rate</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px' }}>
        {/* Insights Section */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <InfoOutlined style={{ color: 'var(--accent)' }} /> Season Analytics Intelligence
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {[
              { title: 'Highest Batting Venue', val: 'Chinnaswamy (190)', sub: 'Known for high altitude and small boundaries.' },
              { title: 'Consistency Leader', val: 'Mumbai Indians', sub: 'Maintaining a 71% win rate over 14 matches.' },
              { title: 'Wicket-Taking Trends', val: 'Spin Domains', sub: 'Spinners dominate 65% of wickets in Chepauk.' },
              { title: 'Death Over Efficiency', val: 'CSK Strategy', sub: 'Lowest economy rates in the final 4 overs.' }
            ].map((ins, i) => (
              <div key={i} style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '4px' }}>{ins.val}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px', color: 'white' }}>{ins.title}</div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', lineHeight: '1.4' }}>{ins.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reports Section */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.1rem' }}>Intelligence Reports</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Generate and download professional PDF reports for offline analysis.</p>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <FileDownload /> Export Season Report
          </button>
          <button className="glass" style={{ width: '100%', padding: '12px', borderRadius: '12px', cursor: 'pointer', fontSize: '0.9rem', color: 'white', fontWeight: '600' }}>
            View Full Logs (CSV)
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchAnalysis;
