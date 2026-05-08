import pandas as pd
import joblib

df = pd.read_csv('../dataset/IPL.csv')
drop_cols = [
    "match_id", "date", "ball", "ball_no",
    "event_match_no", "match_number",
    "review_batter", "team_reviewed",
    "review_decision", "umpires_call",
    "batter", "bowler", "non_striker", "fielders", "player_out", # High cardinality
    "partners", "next_batter", "batting_partners" 
]
df = df.drop(columns=drop_cols, errors="ignore")
remaining_categorical = df.select_dtypes(include=['object', 'category']).columns.tolist()
print('Categorical columns:', remaining_categorical)

numerical_cols = df.select_dtypes(exclude=['object', 'category']).columns.tolist()
print('Numerical columns:', numerical_cols)

# Load saved features to verify
X_features = joblib.load('model_features.joblib')
print(f'Total features in model: {len(X_features)}')

# Get unique values for dropdowns
for col in remaining_categorical:
    if col != 'team_runs':
        print(f'{col}_values = {list(df[col].unique())}')
