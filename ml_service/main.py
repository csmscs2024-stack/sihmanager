from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import random
from datetime import datetime, timedelta

app = FastAPI(title="Hydrogen Plant ML Service")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    horizonDays: int = 7
    model: str = "production_forecast_v1"

class ForecastPoint(BaseModel):
    timestamp: str
    predictedKg: float
    p10: float
    p90: float

class PredictResponse(BaseModel):
    model: str
    generatedAt: str
    forecasts: List[ForecastPoint]
    metrics: dict
    explanations: List[dict]

@app.get("/")
def read_root():
    return {"status": "ML Service Online"}

@app.post("/api/ml/predict", response_model=PredictResponse)
def predict(request: PredictRequest):
    # Mock prediction logic (replace with real model inference later)
    forecasts = []
    today = datetime.now()
    
    base_production = 350.0
    
    for i in range(1, request.horizonDays + 1):
        date = today + timedelta(days=i)
        
        # Add some seasonality and random noise
        seasonality = 50 * (i % 7) / 7
        noise = random.uniform(-20, 20)
        
        val = base_production + seasonality + noise
        
        forecasts.append({
            "timestamp": date.strftime("%Y-%m-%d"),
            "predictedKg": round(val, 2),
            "p10": round(val * 0.9, 2),
            "p90": round(val * 1.1, 2)
        })
        
    return {
        "model": request.model,
        "generatedAt": datetime.now().isoformat(),
        "forecasts": forecasts,
        "metrics": {"mape": 0.072, "rmse": 12.3},
        "explanations": [
            {"feature": "solarKW", "impact": 0.62},
            {"feature": "windKW", "impact": 0.28},
            {"feature": "efficiency", "impact": 0.10}
        ]
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
