from pydantic import BaseModel, Field

class WaterQualityRequest(BaseModel):
    ph: float = Field(..., ge=0, le=14, description="pH level (0-14)")
    tds: float = Field(..., ge=0, description="Total Dissolved Solids in ppm")
    turbidity: float = Field(..., ge=0, description="Turbidity in NTU")

class WaterQualityResponse(BaseModel):
    prediction: str
    confidence: float
    probability_safe: float
    probability_unsafe: float
    input: WaterQualityRequest
    ai_explanation: str
