// src/components/Prediction/PredictionForm.jsx
import React, { useState } from 'react';
import {
  Groups,
  LocationOn,
  Timer,
  WbSunny,
  Casino,
  Bolt,
  EventNote
} from '@mui/icons-material';

const PredictionForm = ({ teams, venues, matches, onSubmit, loading }) => {
  const [selectedMatch, setSelectedMatch] = useState('');
  const [formData, setFormData] = useState({
    homeTeam: '',
    awayTeam: '',
    venue: '',
    overs: '',
    wickets: '',
    currentScore: '',
    tossWinner: '',
    tossDecision: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError('');

    if (name === 'selectedMatch') {
      setSelectedMatch(value);
      if (value) {
        const match = matches.find(m => m._id === value);
        if (match) {
          setFormData(prev => ({
            ...prev,
            homeTeam: match.team1,
            awayTeam: match.team2,
            venue: match.venue
          }));
        }
      } else {
        setFormData(prev => ({
          ...prev,
          homeTeam: '',
          awayTeam: '',
          venue: ''
        }));
      }
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (formData.homeTeam === formData.awayTeam) {
      setError('Home and Away teams must be different.');
      return;
    }

    if (parseFloat(formData.overs) > 20) {
      setError('Overs cannot exceed 20.');
      return;
    }

    if (parseInt(formData.wickets) > 10) {
      setError('Wickets cannot exceed 10.');
      return;
    }

    if (formData.tossWinner !== formData.homeTeam && formData.tossWinner !== formData.awayTeam) {
      setError('Toss winner must be one of the playing teams.');
      return;
    }

    onSubmit(formData);
  };

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const labelStyle = {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-muted)',
    marginLeft: '4px'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {error && (
        <div style={{
          padding: '12px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '8px',
          color: '#ef4444',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Bolt style={{ transform: 'rotate(180deg)', fontSize: '1rem' }} /> {error}
        </div>
      )}

      {/* Match Selector */}
      <div style={inputGroupStyle}>
        <label style={labelStyle}>Select Scheduled Match</label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <EventNote style={{ position: 'absolute', left: '16px', color: 'var(--primary)', fontSize: '1.2rem' }} />
          <select
            name="selectedMatch"
            value={selectedMatch}
            onChange={handleChange}
            className="form-input"
            style={{ width: '100%', paddingLeft: '48px', appearance: 'none', borderColor: selectedMatch ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          >
            <option value="" style={{ background: '#1e293b' }}>-- Select an upcoming match --</option>
            {matches && matches.map((match) => (
              <option key={match._id} value={match._id} style={{ background: '#1e293b' }}>
                {match.team1} vs {match.team2} ({match.venue}) - {new Date(match.date).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>
        {!selectedMatch && <p style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '4px' }}>Please select a match to start analysis</p>}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        opacity: selectedMatch ? 1 : 0.5,
        pointerEvents: selectedMatch ? 'auto' : 'none',
        transition: 'all 0.3s'
      }}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Home Team</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Groups style={{ position: 'absolute', left: '16px', color: 'var(--primary)', fontSize: '1.2rem' }} />
            <input
              name="homeTeam"
              value={formData.homeTeam}
              readOnly
              className="form-input"
              style={{ width: '100%', paddingLeft: '48px', background: 'rgba(255,255,255,0.02)', cursor: 'not-allowed' }}
              placeholder="Home team"
            />
          </div>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Away Team</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Groups style={{ position: 'absolute', left: '16px', color: 'var(--secondary)', fontSize: '1.2rem' }} />
            <input
              name="awayTeam"
              value={formData.awayTeam}
              readOnly
              className="form-input"
              style={{ width: '100%', paddingLeft: '48px', background: 'rgba(255,255,255,0.02)', cursor: 'not-allowed' }}
              placeholder="Away team"
            />
          </div>
        </div>
      </div>

      <div style={{
        opacity: selectedMatch ? 1 : 0.5,
        pointerEvents: selectedMatch ? 'auto' : 'none',
        transition: 'all 0.3s'
      }}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Match Venue</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <LocationOn style={{ position: 'absolute', left: '16px', color: 'var(--accent)', fontSize: '1.2rem' }} />
            <input
              name="venue"
              value={formData.venue}
              readOnly
              className="form-input"
              style={{ width: '100%', paddingLeft: '48px', background: 'rgba(255,255,255,0.02)', cursor: 'not-allowed' }}
              placeholder="Stadium auto-filled from schedule"
            />
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '20px',
        opacity: selectedMatch ? 1 : 0.5,
        pointerEvents: selectedMatch ? 'auto' : 'none',
        transition: 'all 0.3s'
      }}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Overs Done</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Timer style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)', fontSize: '1rem' }} />
            <input
              type="number"
              name="overs"
              value={formData.overs}
              onChange={handleChange}
              min="1"
              max="20"
              step="0.1"
              placeholder="10.2"
              required
              className="form-input"
              style={{ width: '100%', paddingLeft: '44px' }}
            />
          </div>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Wickets Lost</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <WbSunny style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)', fontSize: '1rem' }} />
            <input
              type="number"
              name="wickets"
              value={formData.wickets}
              onChange={handleChange}
              min="0"
              max="10"
              placeholder="0-10"
              required
              className="form-input"
              style={{ width: '100%', paddingLeft: '44px' }}
            />
          </div>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Current Runs</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Bolt style={{ position: 'absolute', left: '16px', color: 'var(--accent)', fontSize: '1rem' }} />
            <input
              type="number"
              name="currentScore"
              value={formData.currentScore}
              onChange={handleChange}
              min="0"
              placeholder="85"
              required
              className="form-input"
              style={{ width: '100%', paddingLeft: '44px' }}
            />
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        opacity: selectedMatch ? 1 : 0.5,
        pointerEvents: selectedMatch ? 'auto' : 'none',
        transition: 'all 0.3s'
      }}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Toss Winner</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Casino style={{ position: 'absolute', left: '16px', color: 'var(--primary)', fontSize: '1rem' }} />
            <select
              name="tossWinner"
              value={formData.tossWinner}
              onChange={handleChange}
              required
              className="form-input"
              style={{ width: '100%', paddingLeft: '44px', appearance: 'none' }}
            >
              <option value="" style={{ background: '#1e293b' }}>Select Team</option>
              {formData.homeTeam && <option value={formData.homeTeam} style={{ background: '#1e293b' }}>{formData.homeTeam}</option>}
              {formData.awayTeam && formData.awayTeam !== formData.homeTeam && (
                <option value={formData.awayTeam} style={{ background: '#1e293b' }}>{formData.awayTeam}</option>
              )}
            </select>
          </div>
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Toss Decision</label>
          <select
            name="tossDecision"
            value={formData.tossDecision}
            onChange={handleChange}
            required
            className="form-input"
            style={{ width: '100%', appearance: 'none' }}
          >
            <option value="" style={{ background: '#1e293b' }}>Choice</option>
            <option value="bat" style={{ background: '#1e293b' }}>Bat First</option>
            <option value="field" style={{ background: '#1e293b' }}>Field First</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="btn-primary"
        disabled={loading}
        style={{ width: '100%', justifyContent: 'center', marginTop: '10px', height: '54px' }}
      >
        {loading ? (
          <>
            <div className="spinner-small"></div>
            Analyzing Match...
          </>
        ) : (
          <>
            <Bolt />
            Predict Final Score
          </>
        )}
      </button>
    </form>
  );
};

export default PredictionForm;