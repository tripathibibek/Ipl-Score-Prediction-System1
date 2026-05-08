import pickle
import pandas as pd
import os

FEATURES_PATH = "model_features.pkl"
MODEL_PATH = "ipl_score_model.pkl"

def check_model():
    if not os.path.exists(FEATURES_PATH) or not os.path.exists(MODEL_PATH):
        print("Model files not found")
        return

    with open(FEATURES_PATH, 'rb') as f:
        features = pickle.load(f)
    
    with open(MODEL_PATH, 'rb') as f:
        model = pickle.load(f)

    print(f"Number of features: {len(features)}")
    print("Sample features:", features[:20])
    
    # Check for team-related features
    team_features = [f for f in features if 'team' in f.lower()]
    print(f"Team features found: {len(team_features)}")
    print("Sample team features:", team_features[:10])

    # Try a dummy prediction similar to MI vs CSK
    # battingTeam: 'Mumbai Indians', bowlingTeam: 'Chennai Super Kings', venue: 'Wankhede Stadium', currentScore: 5, overs: 1, wickets: 0
    
    default_data = {
        'innings': 1, 'over': 1, 'bat_pos': 1, 'runs_batter': 0, 'balls_faced': 0,
        'valid_ball': 1, 'runs_extras': 0, 'runs_total': 5, 'runs_bowler': 0,
        'runs_not_boundary': 0, 'non_striker_pos': 2, 'runs_target': 0,
        'day': 1, 'month': 1, 'year': 2024, 'balls_per_over': 6, 'overs': 1,
        'team_balls': 6, 'team_wicket': 0, 'batter_runs': 0, 'batter_balls': 0,
        'bowler_wicket': 0, 'striker_out': 0, 'Unnamed: 0': 0,
        'batting_team': 'Mumbai Indians', 'bowling_team': 'Chennai Super Kings',
        'venue': 'Wankhede Stadium'
    }
    
    df = pd.DataFrame([default_data])
    df_encoded = pd.get_dummies(df)
    final_input = df_encoded.reindex(columns=features, fill_value=0)
    
    prediction = model.predict(final_input)[0]
    print(f"Prediction for MI vs CSK (5/0 in 1 over): {prediction}")

if __name__ == "__main__":
    check_model()
