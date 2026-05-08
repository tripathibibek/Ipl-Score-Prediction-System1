import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
import os

# Set paths
DATASET_DIR = "../dataset"
os.chdir(os.path.dirname(os.path.abspath(__file__)))

def generate_curves():
    print("Loading data...")
    try:
        X_train = pd.read_csv(os.path.join(DATASET_DIR, "X_train.csv"))
        X_test = pd.read_csv(os.path.join(DATASET_DIR, "X_test.csv"))
        y_train = pd.read_csv(os.path.join(DATASET_DIR, "y_train.csv")).values.ravel()
        y_test = pd.read_csv(os.path.join(DATASET_DIR, "y_test.csv")).values.ravel()
    except FileNotFoundError as e:
        print(f"Error: Dataset files not found. Details: {e}")
        return

    n_estimators_list = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    
    train_r2 = []
    test_r2 = []
    train_loss = []
    test_loss = []

    print("Training Random Forest models to generate learning curves with warm start...")
    model = RandomForestRegressor(n_estimators=0, random_state=42, n_jobs=-1, warm_start=True)
    
    for n in n_estimators_list:
        model.n_estimators = n
        model.fit(X_train, y_train)
        
        # Predictions
        y_train_pred = model.predict(X_train)
        y_test_pred = model.predict(X_test)
        
        # R2 (Accuracy equivalent for regression)
        train_r2.append(r2_score(y_train, y_train_pred))
        test_r2.append(r2_score(y_test, y_test_pred))
        
        # MAE (Loss equivalent for regression)
        train_loss.append(mean_absolute_error(y_train, y_train_pred))
        test_loss.append(mean_absolute_error(y_test, y_test_pred))
        
        print(f"Trees: {n} | Test R2: {test_r2[-1]:.4f} | Test MAE: {test_loss[-1]:.2f}")

    # Plot Accuracy Graph (R2 Score)
    plt.figure(figsize=(8, 6))
    plt.plot(n_estimators_list, train_r2, marker='o', label='Training Accuracy (R²)', color='blue')
    plt.plot(n_estimators_list, test_r2, marker='s', label='Testing Accuracy (R²)', color='green')
    plt.title('Random Forest Accuracy Curve (R² Score) vs Number of Trees', fontsize=14)
    plt.xlabel('Number of Trees / Estimators', fontsize=12)
    plt.ylabel('Accuracy Score (R²)', fontsize=12)
    plt.grid(True, linestyle='--', alpha=0.7)
    plt.legend()
    plt.tight_layout()
    plt.savefig('../accuracy_graph.png', dpi=300)
    print("Saved accuracy_graph.png to project root.")

    # Plot Loss Graph (MAE)
    plt.figure(figsize=(8, 6))
    plt.plot(n_estimators_list, train_loss, marker='o', label='Training Loss (MAE)', color='blue')
    plt.plot(n_estimators_list, test_loss, marker='s', label='Testing Loss (MAE)', color='red')
    plt.title('Random Forest Loss Curve (Mean Absolute Error) vs Number of Trees', fontsize=14)
    plt.xlabel('Number of Trees / Estimators', fontsize=12)
    plt.ylabel('Loss (Mean Absolute Error)', fontsize=12)
    plt.grid(True, linestyle='--', alpha=0.7)
    plt.legend()
    plt.tight_layout()
    plt.savefig('../loss_graph.png', dpi=300)
    print("Saved loss_graph.png to project root.")

if __name__ == '__main__':
    generate_curves()
