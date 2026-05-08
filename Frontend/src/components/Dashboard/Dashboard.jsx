import React, { useState, useEffect } from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import MatchCard from '../components/Dashboard/MatchCard';
import PredictionChart from '../components/Dashboard/PredictionChart';
import { cricketAPI } from '../services/api';
import { 
  TrendingUp,
  Score,
  Timeline,
  Analytics 
} from '@mui/icons-material';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPredictions: 1250,
    accuracy: 92.5,
    avgScore: 168,
    recentAccuracy: 94.2
  });

  const [recentMatches, setRecentMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from API
    const fetchDashboardData = async () => {
      try {
        // Mock data for now - replace with actual API calls
        const mockMatches = [
          {
            id: 1,
            teams: 'MI vs CSK',
            date: '2024-04-10',
            predictedScore: 185,
            actualScore: 182,
            accuracy: 98.4
          },
          {
            id: 2,
            teams: 'RCB vs KKR',
            date: '2024-04-11',
            predictedScore: 172,
            actualScore: 175,
            accuracy: 96.8
          },
          {
            id: 3,
            teams: 'DC vs SRH',
            date: '2024-04-12',
            predictedScore: 165,
            actualScore: 168,
            accuracy: 97.1
          }
        ];
        
        setRecentMatches(mockMatches);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h2>IPL Dashboard</h2>
        <p className="subtitle">Real-time predictions and analytics</p>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <StatsCard
          title="Total Predictions"
          value={stats.totalPredictions}
          icon={<TrendingUp />}
          change="+12% this month"
          color="#4CAF50"
        />
        <StatsCard
          title="Average Accuracy"
          value={`${stats.accuracy}%`}
          icon={<Analytics />}
          change="+2.5% from last season"
          color="#2196F3"
        />
        <StatsCard
          title="Avg Score Predicted"
          value={stats.avgScore}
          icon={<Score />}
          change="Last match: 182"
          color="#FF9800"
        />
        <StatsCard
          title="Recent Accuracy"
          value={`${stats.recentAccuracy}%`}
          icon={<Timeline />}
          change="Trending upwards"
          color="#9C27B0"
        />
      </div>

      {/* Charts and Match List */}
      <div className="dashboard-content">
        <div className="chart-section">
          <h3>Prediction Accuracy Trend</h3>
          <PredictionChart />
        </div>
        
        <div className="matches-section">
          <h3>Recent Predictions</h3>
          {loading ? (
            <div className="loading">Loading matches...</div>
          ) : (
            <div className="matches-list">
              {recentMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn primary">
            New Prediction
          </button>
          <button className="action-btn secondary">
            View Analytics
          </button>
          <button className="action-btn outline">
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;