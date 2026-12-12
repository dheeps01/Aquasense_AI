# AquaSense AI
### AI-based Smart Water Potability Assessment System

AquaSense AI is a full-stack, AI-powered dashboard that assesses water potability based on pH, Total Dissolved Solids (TDS), and Turbidity. It uses a custom-trained Scikit-learn Machine Learning classification model for the prediction and integrates the Google Gemini API to explain the classification in simple terms.

---

## Features
- **ML Classification:** Uses a Random Forest Classifier trained on water quality data.
- **AI Explanation:** Integrates Google Gemini API to dynamically explain why the water was classified as SAFE or UNSAFE.
- **Dynamic Probabilities:** Displays model confidence and probabilities.
- **Modern UI:** Premium, beautiful, responsive interface using Tailwind CSS and glassmorphism.
- **Data Visualization:** Interactive Recharts displaying water quality analytics.

---

## Architecture
**Frontend** (React + Vite + Tailwind + Recharts) → **Backend** (FastAPI) → **ML Model** (Scikit-learn / Joblib) → **AI Service** (Google Gemini)

---

## Technology Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React
- **Backend:** Python, FastAPI, Uvicorn, Pydantic
- **Machine Learning:** Pandas, NumPy, Scikit-learn, Joblib
- **Generative AI:** Google Gemini API (`google-generativeai`)

---

## Machine Learning Methodology
- **Dataset:** A synthetic dataset of 2000 samples (1200 SAFE, 800 UNSAFE) was generated for educational demonstration, applying established water quality ranges (e.g., safe pH 6.5-8.5).
- **Preprocessing:** Data is scaled using `StandardScaler` within a scikit-learn Pipeline to prevent data leakage and ensure consistency during inference.
- **Models:** Logistic Regression and Random Forest Classifiers were evaluated.
- **Evaluation:** Metrics evaluated included Accuracy, Precision, Recall, and F1 Score on a stratified 20% test split.
- **Final Model:** Random Forest Classifier was selected for its superior F1 score and saved via `joblib`.

---

## AI Integration
The Google Gemini API is integrated purely through the FastAPI backend to keep API keys secure. It receives the ML output and parameters and formulates a concise, non-technical explanation. If the API key is unavailable, a reliable fallback message is provided.

---

## Installation

### 1. Clone the repository
Ensure you are in the project root directory.

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt

# (Optional) Retrain the ML model and generate dataset
# cd ../data && python generate_dataset.py && cd ../backend
# python ml/train.py

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```
*The backend runs at `http://127.0.0.1:8000`. API documentation is at `http://127.0.0.1:8000/docs`.*

### 3. Environment Variables
Create a `.env` file in the `backend/` directory and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The React application will be available at `http://localhost:5173/`.*

---

## Limitations
- **Synthetic Data:** The model is currently trained on a synthetic dataset designed for educational demonstrations, not real-world laboratory samples.
- **Static Charts:** The data visualizations in the analytics section currently use sample/demo data to illustrate how the dashboard would look with historical records.

## Future Enhancements
- IoT sensor integration (e.g., ESP32) for real-time pH, TDS, and Turbidity monitoring.
- Database integration for historical water-quality records.
- User accounts and downloadable reports.
- Cloud deployment and real-time anomaly detection.

---

## ⚠️ Disclaimer
**This system provides an ML-based water potability assessment for educational and research purposes and does not replace certified laboratory testing or regulatory water-quality analysis.**
