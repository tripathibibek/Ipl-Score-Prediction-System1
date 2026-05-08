import pandas as pd
import os
from collections import defaultdict

class WinnerPredictor:
    def __init__(self, dataset_path='../dataset/IPL.csv'):
        self.dataset_path = dataset_path
        self.df = None
        self.load_data()
    
    def load_data(self):
        """Load the IPL dataset"""
        if os.path.exists(self.dataset_path):
            # Load necessary columns including date for time-based analysis
            cols = ['match_id', 'batting_team', 'bowling_team', 'match_won_by', 
                    'venue', 'toss_winner', 'toss_decision', 'date', 'season']
            self.df = pd.read_csv(self.dataset_path, usecols=cols)
            # Get unique matches only (dataset has ball-by-ball data)
            self.df = self.df.drop_duplicates(subset=['match_id'])
            
            # Normalize dataset team names in memory to ensure consistent matching
            for col in ['batting_team', 'bowling_team', 'match_won_by', 'toss_winner']:
                self.df[col] = self.df[col].apply(self.normalize_team_name)
                
            # Convert date to datetime for time-based filtering
            self.df['date'] = pd.to_datetime(self.df['date'], errors='coerce')
            # Sort by date for recent form analysis
            self.df = self.df.sort_values('date')
            print(f"✅ Loaded {len(self.df)} unique matches for winner prediction")
        else:
            print(f"❌ Dataset not found at {self.dataset_path}")
    
    def normalize_team_name(self, team_name):
        """
        Normalize team names to handle rebranding and UI typos
        Maps new names to historical names in the dataset consistently
        """
        if not isinstance(team_name, str):
            return team_name
            
        team_aliases = {
            'Royal Challengers Bengaluru': 'Royal Challengers Bangalore',
            'Rajistan Royals': 'Rajasthan Royals',
            'Kings XI Punjab': 'Punjab Kings',
            'Delhi Daredevils': 'Delhi Capitals',
            'Rising Pune Supergiant': 'Rising Pune Supergiants',
            'Sunriser Hydrabad': 'Sunrisers Hyderabad',
            'Sunrisers Hydrabad': 'Sunrisers Hyderabad',
            'Sunriser Hyderabad': 'Sunrisers Hyderabad',
            'Gujrat Titans': 'Gujarat Titans',
            'Gujarat Titan': 'Gujarat Titans',
            'Gujrat Titan': 'Gujarat Titans'
        }
        return team_aliases.get(team_name, team_name).strip()
    
    def get_head_to_head(self, team1, team2):
        """Get head-to-head statistics between two teams"""
        if self.df is None:
            return None
        
        # Normalize team names to handle rebranding
        team1_normalized = self.normalize_team_name(team1)
        team2_normalized = self.normalize_team_name(team2)
        
        # Filter matches between these two teams
        h2h = self.df[
            ((self.df['batting_team'] == team1_normalized) & (self.df['bowling_team'] == team2_normalized)) |
            ((self.df['batting_team'] == team2_normalized) & (self.df['bowling_team'] == team1_normalized))
        ]
        
        team1_wins = len(h2h[h2h['match_won_by'] == team1_normalized])
        team2_wins = len(h2h[h2h['match_won_by'] == team2_normalized])
        total_matches = len(h2h)
        
        return {
            'total_matches': total_matches,
            'team1_wins': team1_wins,
            'team2_wins': team2_wins,
            'team1_win_rate': round((team1_wins / total_matches * 100), 1) if total_matches > 0 else 50.0,
            'team2_win_rate': round((team2_wins / total_matches * 100), 1) if total_matches > 0 else 50.0
        }
    
    def get_venue_performance(self, team, venue):
        """Get team's win rate at a specific venue"""
        if self.df is None:
            return 50.0
        
        # Normalize team name
        team_normalized = self.normalize_team_name(team)
        
        venue_matches = self.df[
            (self.df['venue'] == venue) & 
            ((self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized))
        ]
        
        if len(venue_matches) == 0:
            return 50.0
        
        wins = len(venue_matches[venue_matches['match_won_by'] == team_normalized])
        return round((wins / len(venue_matches) * 100), 1)
    
    def get_toss_impact(self, team, toss_winner):
        """Calculate impact of toss on win probability"""
        if self.df is None or not toss_winner:
            return 0
        
        # Normalize team name
        team_normalized = self.normalize_team_name(team)
        
        # Check if team wins more when winning toss
        toss_matches = self.df[
            (self.df['toss_winner'] == team_normalized) &
            ((self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized))
        ]
        
        if len(toss_matches) == 0:
            return 0
        
        wins_with_toss = len(toss_matches[toss_matches['match_won_by'] == team_normalized])
        toss_win_rate = (wins_with_toss / len(toss_matches) * 100)
        
        # Compare with overall win rate
        all_matches = self.df[
            (self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized)
        ]
        overall_win_rate = len(all_matches[all_matches['match_won_by'] == team_normalized]) / len(all_matches) * 100
        
        # Return the boost percentage
        return round(toss_win_rate - overall_win_rate, 1)
    
    def get_recent_form(self, team, num_matches=10):
        """Get team's win rate in last N matches with time weighting"""
        if self.df is None:
            return 50.0
        
        # Normalize team name
        team_normalized = self.normalize_team_name(team)
        
        # Get team's matches sorted by date (most recent first)
        team_matches = self.df[
            ((self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized))
        ].sort_values('date', ascending=False).head(num_matches)
        
        if len(team_matches) == 0:
            return 50.0
        
        # Calculate weighted win rate (more recent = more weight)
        total_weight = 0
        weighted_wins = 0
        
        for idx, match in enumerate(team_matches.iterrows()):
            match_data = match[1]
            # Exponential decay: most recent match has weight 1.0, oldest has weight 0.5
            weight = 1.0 - (idx / (num_matches * 2))
            total_weight += weight
            
            if match_data['match_won_by'] == team_normalized:
                weighted_wins += weight
        
        win_rate = (weighted_wins / total_weight * 100) if total_weight > 0 else 50.0
        return round(win_rate, 1)
    
    def get_season_performance(self, team, recent_seasons=3):
        """Analyze team performance in recent seasons"""
        if self.df is None:
            return 50.0
        
        # Get recent seasons and convert to int for proper sorting
        all_seasons = self.df['season'].dropna().unique()
        if len(all_seasons) == 0:
            return 50.0
        
        # Convert seasons to int, filter out non-numeric values
        try:
            numeric_seasons = []
            for s in all_seasons:
                try:
                    numeric_seasons.append(int(s))
                except (ValueError, TypeError):
                    continue
            
            if len(numeric_seasons) == 0:
                return 50.0
            
            recent_season_list = sorted(numeric_seasons, reverse=True)[:recent_seasons]
        except Exception:
            return 50.0
        
        # Normalize team name
        team_normalized = self.normalize_team_name(team)
        
        # Filter matches from recent seasons
        recent_matches = self.df[
            (self.df['season'].isin(recent_season_list)) &
            ((self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized))
        ]
        
        if len(recent_matches) == 0:
            return 50.0
        
        wins = len(recent_matches[recent_matches['match_won_by'] == team_normalized])
        return round((wins / len(recent_matches) * 100), 1)
    
    def get_advanced_venue_stats(self, team, venue):
        """Get detailed venue performance with recent emphasis"""
        if self.df is None:
            return 50.0
        
        # Normalize team name
        team_normalized = self.normalize_team_name(team)
        
        # Get venue matches for the team
        venue_matches = self.df[
            (self.df['venue'] == venue) & 
            ((self.df['batting_team'] == team_normalized) | (self.df['bowling_team'] == team_normalized))
        ].sort_values('date', ascending=False)
        
        if len(venue_matches) == 0:
            return 50.0
        
        # Weight recent venue matches more heavily
        total_weight = 0
        weighted_wins = 0
        
        for idx, match in enumerate(venue_matches.head(10).iterrows()):
            match_data = match[1]
            # Recent venue performance weighted more
            weight = 1.0 - (idx / 20)
            total_weight += weight
            
            if match_data['match_won_by'] == team_normalized:
                weighted_wins += weight
        
        win_rate = (weighted_wins / total_weight * 100) if total_weight > 0 else 50.0
        return round(win_rate, 1)
    
    def calculate_weighted_probability(self, h2h_rate, form_rate, venue_rate, season_rate):
        """
        Combine multiple factors with optimized weights
        Weights: H2H 35%, Form 30%, Venue 20%, Season 15%
        """
        weights = {
            'h2h': 0.35,
            'form': 0.30,
            'venue': 0.20,
            'season': 0.15
        }
        
        weighted_prob = (
            h2h_rate * weights['h2h'] +
            form_rate * weights['form'] +
            venue_rate * weights['venue'] +
            season_rate * weights['season']
        )
        
        return round(weighted_prob, 1)
    
    def predict_winner(self, team1, team2, venue=None, toss_winner=None):
        """
        Predict match winner using enhanced multi-factor analysis
        Returns probabilities and supporting statistics
        """
        if self.df is None:
            return {
                'error': 'Dataset not loaded',
                'team1_probability': 50.0,
                'team2_probability': 50.0
            }
        
        # 1. Get head-to-head stats (35% weight)
        h2h = self.get_head_to_head(team1, team2)
        team1_h2h = h2h['team1_win_rate']
        team2_h2h = h2h['team2_win_rate']
        
        # 2. Get recent form (30% weight)
        team1_form = self.get_recent_form(team1, num_matches=10)
        team2_form = self.get_recent_form(team2, num_matches=10)
        
        # 3. Get venue performance (20% weight)
        if venue:
            team1_venue = self.get_advanced_venue_stats(team1, venue)
            team2_venue = self.get_advanced_venue_stats(team2, venue)
        else:
            team1_venue = 50.0
            team2_venue = 50.0
        
        # 4. Get season performance (15% weight)
        team1_season = self.get_season_performance(team1, recent_seasons=3)
        team2_season = self.get_season_performance(team2, recent_seasons=3)
        
        # Calculate weighted probabilities
        team1_prob = self.calculate_weighted_probability(
            team1_h2h, team1_form, team1_venue, team1_season
        )
        team2_prob = self.calculate_weighted_probability(
            team2_h2h, team2_form, team2_venue, team2_season
        )
        
        # 5. Adjust for toss if provided (dynamic boost based on venue)
        if toss_winner:
            # Calculate venue-specific toss advantage
            toss_boost = self._calculate_toss_boost(venue) if venue else 3
            
            if toss_winner == team1:
                team1_prob += toss_boost
                team2_prob -= toss_boost
            elif toss_winner == team2:
                team2_prob += toss_boost
                team1_prob -= toss_boost
        
        # Normalize to ensure sum is 100
        total = team1_prob + team2_prob
        team1_prob = round((team1_prob / total) * 100, 1)
        team2_prob = round((team2_prob / total) * 100, 1)
        
        # Ensure they sum to exactly 100
        if team1_prob + team2_prob != 100:
            team2_prob = round(100 - team1_prob, 1)
        
        # Calculate enhanced confidence score
        confidence = self._calculate_confidence(h2h, team1, team2, venue)
        
        return {
            'team1': team1,
            'team2': team2,
            'team1_probability': team1_prob,
            'team2_probability': team2_prob,
            'confidence': confidence,
            'head_to_head': h2h,
            'factors': self._get_key_factors(team1, team2, venue, toss_winner, h2h, 
                                            team1_form, team2_form, team1_venue, team2_venue)
        }
    
    def _calculate_toss_boost(self, venue):
        """Calculate venue-specific toss advantage"""
        if self.df is None or not venue:
            return 3
        
        venue_matches = self.df[self.df['venue'] == venue]
        if len(venue_matches) < 5:
            return 3
        
        # Calculate how often toss winner wins the match
        toss_wins = 0
        for _, match in venue_matches.iterrows():
            if match['toss_winner'] == match['match_won_by']:
                toss_wins += 1
        
        toss_win_rate = (toss_wins / len(venue_matches)) * 100
        
        # Convert to boost (50% = no advantage, >50% = advantage)
        boost = (toss_win_rate - 50) / 5  # Scale to reasonable boost
        return max(2, min(8, round(boost, 1)))  # Clamp between 2-8%
    
    def _calculate_confidence(self, h2h, team1, team2, venue):
        """Calculate confidence score based on data quality and consistency"""
        confidence = 60  # Base confidence
        
        # Boost for head-to-head matches
        if h2h['total_matches'] > 0:
            confidence += min(20, h2h['total_matches'] * 1.5)
        
        # Boost for venue data
        if venue and self.df is not None:
            venue_matches = self.df[
                (self.df['venue'] == venue) &
                ((self.df['batting_team'] == team1) | (self.df['batting_team'] == team2))
            ]
            if len(venue_matches) > 5:
                confidence += 5
        
        # Reduce confidence if teams are evenly matched
        if h2h['total_matches'] > 0:
            win_diff = abs(h2h['team1_wins'] - h2h['team2_wins'])
            if win_diff < 2:
                confidence -= 5
        
        return min(95, max(60, round(confidence, 1)))
    
    def _get_key_factors(self, team1, team2, venue, toss_winner, h2h, 
                         team1_form=None, team2_form=None, team1_venue=None, team2_venue=None):
        """Generate key factors influencing the prediction"""
        factors = []
        
        # Head-to-head dominance
        if h2h['total_matches'] > 0:
            if h2h['team1_wins'] > h2h['team2_wins']:
                factors.append(f"{team1} leads head-to-head with {h2h['team1_wins']} wins")
            elif h2h['team2_wins'] > h2h['team1_wins']:
                factors.append(f"{team2} leads head-to-head with {h2h['team2_wins']} wins")
            else:
                factors.append(f"Teams are evenly matched with {h2h['team1_wins']} wins each")
        
        # Recent form analysis
        if team1_form is not None and team2_form is not None:
            if team1_form > team2_form + 15:
                factors.append(f"{team1} has superior recent form ({team1_form}% win rate)")
            elif team2_form > team1_form + 15:
                factors.append(f"{team2} has superior recent form ({team2_form}% win rate)")
        
        # Venue advantage
        if venue and team1_venue is not None and team2_venue is not None:
            if team1_venue > team2_venue + 10:
                factors.append(f"{team1} has strong venue advantage ({team1_venue}% win rate)")
            elif team2_venue > team1_venue + 10:
                factors.append(f"{team2} has strong venue advantage ({team2_venue}% win rate)")
        
        # Toss impact
        if toss_winner:
            factors.append(f"{toss_winner} won the toss, gaining strategic advantage")
        
        return factors

if __name__ == "__main__":
    # Test the predictor
    predictor = WinnerPredictor()
    result = predictor.predict_winner(
        "Mumbai Indians", 
        "Chennai Super Kings", 
        venue="Wankhede Stadium, Mumbai"
    )
    print("\nPrediction Result:")
    print(f"{result['team1']}: {result['team1_probability']}%")
    print(f"{result['team2']}: {result['team2_probability']}%")
    print(f"Confidence: {result['confidence']}%")
    print(f"\nHead-to-Head: {result['head_to_head']}")
    print(f"\nKey Factors:")
    for factor in result['factors']:
        print(f"  - {factor}")
