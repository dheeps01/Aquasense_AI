from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas.water_quality import WaterQualityRequest, WaterQualityResponse
from ml.predict import predict_potability
from services.ai_explanation import generate_explanation
import json
import os

app = FastAPI(
    title="AquaSense AI Backend",
    description="API for the Smart Water Potability Assessment System",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development, allow all. In prod, specify the frontend domain.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze", response_model=WaterQualityResponse)
async def analyze_water(request: WaterQualityRequest):
    try:
        # 1. Get ML Prediction
        ml_result = predict_potability(request.ph, request.tds, request.turbidity)
        
        # 2. Get AI Explanation
        explanation = generate_explanation(
            ph=request.ph,
            tds=request.tds,
            turbidity=request.turbidity,
            prediction=ml_result['prediction'],
            confidence=ml_result['confidence']
        )
        
        # 3. Construct Response
        return WaterQualityResponse(
            prediction=ml_result['prediction'],
            confidence=ml_result['confidence'],
            probability_safe=ml_result['probability_safe'],
            probability_unsafe=ml_result['probability_unsafe'],
            input=request,
            ai_explanation=explanation
        )
    except FileNotFoundError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred during analysis: {str(e)}")

@app.get("/api/model-metadata")
async def get_model_metadata():
    metadata_path = os.path.join(os.path.dirname(__file__), 'models/model_metadata.json')
    if os.path.exists(metadata_path):
        with open(metadata_path, 'r') as f:
            return json.load(f)
    return {"error": "Metadata not found"}
