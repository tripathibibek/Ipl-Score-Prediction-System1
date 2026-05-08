# ================================
# IPL SCORE PREDICTION - DATA SPLIT
# ================================

import pandas as pd
from sklearn.model_selection import train_test_split

# -------- STEP 1: Load Dataset --------
df = pd.read_csv("../dataset/IPL.csv")


print("Original dataset shape:", df.shape)

# -------- STEP 2: Feature Engineering --------
print("Engineering features...")
# 1. Sort to ensure cumulative calculations are correct
df = df.sort_values(['match_id', 'innings', 'over', 'ball'])

# 2. Calculate current cumulative score
df['current_score'] = df.groupby(['match_id', 'innings'])['runs_total'].cumsum()

# 3. Calculate final score (Target)
innings_totals = df.groupby(['match_id', 'innings'])['runs_total'].sum().reset_index()
innings_totals.columns = ['match_id', 'innings', 'final_score']
df = df.merge(innings_totals, on=['match_id', 'innings'])

target_col = "final_score"
# 4. Select features that will be available during real-time prediction
X_features = ['innings', 'over', 'ball', 'current_score', 'team_wicket', 'venue', 'batting_team', 'bowling_team']

# Filter data to only include these features + target
df = df[X_features + [target_col]]

# -------- STEP 6: Identify Categorical Columns --------
# Automatically find object/category type columns that were NOT dropped
remaining_categorical = df.select_dtypes(include=['object', 'category']).columns.tolist()
if target_col in remaining_categorical:
    remaining_categorical.remove(target_col)

# Also find boolean columns and convert them to int (0/1)
bool_cols = df.select_dtypes(include=['bool']).columns.tolist()
for col in bool_cols:
    df[col] = df[col].astype(int)

print(f"Automatically identified categorical columns: {remaining_categorical}")

# -------- STEP 7: Separate Features & Target --------
X = df.drop(target_col, axis=1)
y = df[target_col]

# -------- STEP 8: Encode Categorical Columns --------
X = pd.get_dummies(X, columns=remaining_categorical, drop_first=True, dtype=int)

# Ensure ALL columns in X are numeric (float or int)
X = X.apply(pd.to_numeric, errors='coerce').fillna(0)

# -------- STEP 9: Train-Test Split --------
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)

# -------- STEP 9: Print Results --------
X_train.to_csv("../dataset/X_train.csv", index=False)
X_test.to_csv("../dataset/X_test.csv", index=False)
y_train.to_csv("../dataset/y_train.csv", index=False)
y_test.to_csv("../dataset/y_test.csv", index=False)


print("\nDataset successfully split and ready for model training 🚀")
