from pathlib import Path
import joblib
import pandas as pd
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()
BASE = Path(__file__).parent
df = pd.read_csv(BASE / "data" / "bike.csv")
model = joblib.load(BASE / "model.joblib")

def filtered(year, season):
    data = df
    if year is not None:
        data = data[data["year"] == year]
    if season is not None:
        data = data[data["season"] == season]
    return data

@router.get("/filters")
def filters():
    return {"years": sorted(df["year"].unique().tolist()),
            "seasons": sorted(df["season"].unique().tolist())}

@router.get("/kpis")
def kpis(year: int | None = None, season: int | None = None):
    data = filtered(year, season)
    if data.empty:
        return {"total_rentals": 0, "avg_hourly": 0, "peak_hour": None}
    return {"total_rentals": int(data["count"].sum()),
            "avg_hourly": round(float(data["count"].mean()), 1),
            "peak_hour": int(data.groupby("hour")["count"].mean().idxmax())}

@router.get("/trends")
def trends(year: int | None = None, season: int | None = None):
    data = filtered(year, season)
    hourly = data.groupby("hour", as_index=False)["count"].mean().round(1)
    return hourly.to_dict("records")

class PredictInput(BaseModel):
    season: int
    weather: int
    hour: int
    month: int
    dayofweek: int
    holiday: int
    workingday: int
    temp: float
    humidity: float
    windspeed: float
    year: int

@router.post("/predict")
def predict(item: PredictInput):
    value = model.predict(pd.DataFrame([item.model_dump()]))[0]
    return {"predicted_rentals": max(0, round(float(value)))}