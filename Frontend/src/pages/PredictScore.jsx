import React, { useState, useEffect } from 'react';
import PredictionForm from '../components/Prediction/PredictionForm';
import ResultDisplay from '../components/Prediction/ResultDisplay';
import { cricketAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AutoGraph, InfoOutlined } from '@mui/icons-material';

const PredictScore = () => {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const [teams, setTeams] = useState([
    'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers Bangalore',
    'Kolkata Knight Riders', 'Delhi Capitals', 'Sunrisers Hyderabad',
    'Rajasthan Royals', 'Punjab Kings', 'Lucknow Super Giants',
    'Gujarat Titans'
  ]);

  const venues = [
    'Wankhede Stadium', 'M. Chinnaswamy Stadium', 'Eden Gardens',
    'Arun Jaitley Stadium', 'Rajiv Gandhi International Stadium',
    'Narendra Modi Stadium', 'MA Chidambaram Stadium'
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamsRes, matchesRes] = await Promise.all([
          cricketAPI.getTeams(),
          cricketAPI.getMatches()
        ]);

        if (teamsRes.data && teamsRes.data.length > 0) {
          setTeams(teamsRes.data.map(t => t.name));
        }

        if (matchesRes.data) {
          setMatches(matchesRes.data);
        }
      } catch (err) {
        console.error('Error fetching prediction data:', err);
      }
    };
    fetchData();
  }, []);

  const handlePredict = async (formData) => {
    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      const predictionData = {
        battingTeam: formData.homeTeam,
        bowlingTeam: formData.awayTeam,
        venue: formData.venue,
        currentScore: parseInt(formData.currentScore),
        overs: parseFloat(formData.overs),
        wickets: parseInt(formData.wickets),
        tossWinner: formData.tossWinner || formData.homeTeam,
        tossDecision: formData.tossDecision || 'bat',
        innings: 1,
        over: Math.floor(parseFloat(formData.overs)),
        day: new Date().getDate(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      };

      const response = await cricketAPI.predictScore(predictionData);

      if (response.data && response.data.total_predicted_score !== undefined) {
        const totalProjected = Math.round(response.data.total_predicted_score);
        const currentScore = parseInt(formData.currentScore);
        const currentOvers = parseFloat(formData.overs);

        // Calculate dynamic breakdown
        const remainingRuns = totalProjected - currentScore;
        const remainingOvers = 20 - currentOvers;

        const breakdown = { powerplay: 0, middle: 0, death: 0 };

        if (remainingOvers > 0) {
          const projectedRR = remainingRuns / remainingOvers;

          if (currentOvers <= 6) {
            breakdown.powerplay = currentScore + Math.round((6 - currentOvers) * projectedRR);
            breakdown.middle = Math.round(9 * projectedRR);
          } else if (currentOvers <= 15) {
            const ppShare = (6 / currentOvers) * currentScore;
            breakdown.powerplay = Math.round(ppShare);
            breakdown.middle = (currentScore - breakdown.powerplay) + Math.round((15 - currentOvers) * projectedRR);
          } else {
            const ppShare = (6 / currentOvers) * currentScore;
            const midShare = (9 / currentOvers) * currentScore;
            breakdown.powerplay = Math.round(ppShare);
            breakdown.middle = Math.round(midShare);
          }
        }

        // Ensure total consistency by adjusting the last phase
        breakdown.death = totalProjected - breakdown.powerplay - breakdown.middle;

        const newPrediction = {
          predictedScore: totalProjected,
          additionalRuns: totalProjected - currentScore,
          confidence: 88,
          breakdown: breakdown,
          currentOvers: currentOvers,
          factors: [
            { factor: 'Batting Team Form', impact: 'High' },
            { factor: 'Venue History', impact: 'Medium' },
            { factor: 'Wickets Lost', impact: 'High' }
          ]
        };

        setPrediction(newPrediction);

        if (user) {
          try {
            await cricketAPI.savePrediction({
              userId: user.id || user._id,
              match_teams: `${formData.homeTeam} vs ${formData.awayTeam}`,
              batting_team: formData.homeTeam,
              bowling_team: formData.awayTeam,
              predicted_score: totalProjected,
              date: new Date().toISOString()
            });
          } catch (saveErr) {
            console.error('Failed to save prediction:', saveErr);
          }
        }
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze match data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 className="section-title">AI Score Predictor</h1>
        <p style={{ color: 'var(--text-muted)' }}>Advanced machine learning analysis based on real-time match conditions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', gap: '32px' }}>
        <div className="glass-card" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ background: 'var(--primary-glow)', padding: '10px', borderRadius: '12px', display: 'flex' }}>
              <AutoGraph style={{ color: 'var(--primary)' }} />
            </div>
            <h2 style={{ fontSize: '1.4rem' }}>Match Configuration</h2>
          </div>
          <PredictionForm
            teams={teams}
            venues={venues}
            matches={matches}
            onSubmit={handlePredict}
            loading={loading}
          />
        </div>

        <div>
          {prediction ? (
            <div className="glass-card" style={{
              padding: '40px',
              border: '1px solid rgba(74, 222, 128, 0.2)',
              position: 'sticky',
              top: '40px'
            }}>
              <ResultDisplay prediction={prediction} />
            </div>
          ) : (
            <div className="glass-card" style={{
              padding: '40px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '400px',
              borderStyle: 'dashed',
              borderColor: 'rgba(255,255,255,0.1)'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <InfoOutlined style={{ fontSize: '40px', color: 'var(--text-dim)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Ready for Analysis</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Fill in the match parameters and click predict to generate AI-powered score insights.
              </p>
            </div>
          )}

          {error && (
            <div style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(248, 113, 113, 0.1)',
              border: '1px solid rgba(248, 113, 113, 0.2)',
              color: '#f87171',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <span style={{ fontSize: '1.2rem' }}>⚠️</span>
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictScore;