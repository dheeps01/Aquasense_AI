import pandas as pd
import numpy as np
import joblib
import json
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.pipeline import Pipeline

def main():
    # Set paths
    data_path = os.path.join(os.path.dirname(__file__), '../../data/water_quality.csv')
    models_dir = os.path.join(os.path.dirname(__file__), '../models')
    os.makedirs(models_dir, exist_ok=True)
    
    # Load dataset
    print(f"Loading dataset from {data_path}...")
    df = pd.read_csv(data_path)
    
    X = df[['ph', 'tds', 'turbidity']]
    y = df['potability']
    
    # Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    print(f"Training set: {len(X_train)} samples")
    print(f"Test set: {len(X_test)} samples")
    
    # Define Pipelines
    lr_pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('classifier', LogisticRegression(random_state=42))
    ])
    
    rf_pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('classifier', RandomForestClassifier(n_estimators=100, random_state=42))
    ])
    
    models = {
        'Logistic Regression': lr_pipeline,
        'Random Forest Classifier': rf_pipeline
    }
    
    results = {}
    best_f1 = -1
    best_model_name = ""
    best_model = None
    
    # Train and Evaluate
    for name, model in models.items():
        print(f"\nTraining {name}...")
        model.fit(X_train, y_train)
        
        y_pred = model.predict(X_test)
        
        acc = accuracy_score(y_test, y_pred)
        prec = precision_score(y_test, y_pred)
        rec = recall_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred)
        
        results[name] = {
            'accuracy': acc,
            'precision': prec,
            'recall': rec,
            'f1_score': f1
        }
        
        print(f"Accuracy: {acc:.4f}, Precision: {prec:.4f}, Recall: {rec:.4f}, F1: {f1:.4f}")
        
        if f1 > best_f1:
            best_f1 = f1
            best_model_name = name
            best_model = model

    print(f"\nBest Model Selected: {best_model_name} (F1 = {best_f1:.4f})")
    
    # Save the best model
    model_path = os.path.join(models_dir, 'water_potability_model.joblib')
    joblib.dump(best_model, model_path)
    print(f"Model saved to {model_path}")
    
    # Save metadata
    metadata = {
        'model_name': best_model_name,
        'features': ['ph', 'tds', 'turbidity'],
        'task': 'Binary Classification',
        'metrics': results[best_model_name]
    }
    
    metadata_path = os.path.join(models_dir, 'model_metadata.json')
    with open(metadata_path, 'w') as f:
        json.dump(metadata, f, indent=4)
    print(f"Metadata saved to {metadata_path}")

if __name__ == "__main__":
    main()
