import pandas as pd
import pickle
import os
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, r2_score
import matplotlib.pyplot as plt

# Set paths
DATASET_DIR = "../dataset"
FEATURES_PATH = "model_features.pkl"

def train_model():
    print("--- IPL SCORE PREDICTION: MULTI-MODEL TRAINING ---")
    
    # 1. Load Data
    print("Loading data...")
    try:
        X_train = pd.read_csv(os.path.join(DATASET_DIR, "X_train.csv"))
        X_test = pd.read_csv(os.path.join(DATASET_DIR, "X_test.csv"))
        y_train = pd.read_csv(os.path.join(DATASET_DIR, "y_train.csv")).values.ravel()
        y_test = pd.read_csv(os.path.join(DATASET_DIR, "y_test.csv")).values.ravel()
    except FileNotFoundError as e:
        print(f"Error: Dataset files not found. Please run split_dataset.py first. Details: {e}")
        return

    print(f"Training set size: {X_train.shape}")
    print(f"Test set size: {X_test.shape}")

    # 2. Initialize Models
    models = {
        "Linear Regression": LinearRegression(),
        "XGBoost": XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42),
        "Random Forest": RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
    }

    results = []
    
    # Save feature names to ensure server uses correct order
    print(f"Saving features to {FEATURES_PATH}...")
    with open(FEATURES_PATH, 'wb') as f:
        pickle.dump(X_train.columns.tolist(), f)

    for name, model in models.items():
        print(f"\nTraining {name}...")
        model.fit(X_train, y_train)
        
        y_pred = model.predict(X_test)
        mae = mean_absolute_error(y_test, y_pred)
        r2 = r2_score(y_test, y_pred)
        
        results.append({"Model": name, "MAE": mae, "R2": r2})
        print(f"{name} Results:")
        print(f"  MAE: {mae:.2f}")
        print(f"  R2:  {r2:.4f}")
        
        # Save model with user-specified filenames
        if name == "Random Forest":
            filename = "ipl_score_model.pkl"
            print(f"Saving {name} as main model to {filename}...")
            with open(filename, 'wb') as f:
                pickle.dump(model, f)
        
        if name == "Linear Regression":
            filename = "lr_model.pkl"
        elif name == "XGBoost":
            filename = "xgb_model.pkl"
        else: # Random Forest
            filename = "rf_model.pkl"

    # 3. Visualization
    print("\nGenerating comparison plot...")
    res_df = pd.DataFrame(results)
    
    fig, ax1 = plt.subplots(figsize=(10, 6))

    color = 'tab:blue'
    ax1.set_xlabel('Model')
    ax1.set_ylabel('MAE (Lower is better)', color=color)
    ax1.bar(res_df['Model'], res_df['MAE'], color=color, alpha=0.6, label='MAE')
    ax1.tick_params(axis='y', labelcolor=color)

    ax2 = ax1.twinx()
    color = 'tab:red'
    ax2.set_ylabel('R2 Score (Higher is better)', color=color)
    ax2.plot(res_df['Model'], res_df['R2'], color=color, marker='o', linewidth=2, label='R2 Score')
    ax2.tick_params(axis='y', labelcolor=color)

    plt.title('IPL Score Prediction: Model Performance Comparison')
    fig.tight_layout()
    plt.savefig('model_comparison.png')
    print("Comparison plot saved as model_comparison.png")

    print("\nMulti-model training and evaluation completed successfully! 🚀")

if __name__ == "__main__":
    train_model()
