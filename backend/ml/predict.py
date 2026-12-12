import joblib
import os
import numpy as np
import pandas as pd

models_dir = os.path.join(os.path.dirname(__file__), '../models')
model_path = os.path.join(models_dir, 'water_potability_model.joblib')

# Global variable to hold the loaded model
_model = None

def load_model():
    global _model
    if _model is None:
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model not found at {model_path}. Please train the model first.")
        _model = joblib.load(model_path)
    return _model

def predict_potability(ph: float, tds: float, turbidity: float):
    model = load_model()
    
    # Create input dataframe to match training feature names
    input_data = pd.DataFrame([[ph, tds, turbidity]], columns=['ph', 'tds', 'turbidity'])
    
    # Predict
    prediction_idx = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]
    
    # 0 = UNSAFE, 1 = SAFE
    prediction = "SAFE" if prediction_idx == 1 else "UNSAFE"
    prob_unsafe = float(probabilities[0])
    prob_safe = float(probabilities[1])
    
    # Confidence is the probability of the predicted class
    confidence = prob_safe if prediction_idx == 1 else prob_unsafe
    
    return {
        "prediction": prediction,
        "probability_safe": prob_safe,
        "probability_unsafe": prob_unsafe,
        "confidence": confidence
    }
