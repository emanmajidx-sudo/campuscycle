from pathlib import Path
import joblib
import pandas as pd
from fastapi import APIRouter
from pydantic import BaseModel, Field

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
    season: int = Field(ge=1, le=4)
    weather: int = Field(ge=1, le=3)
    hour: int = Field(ge=0, le=23)
    month: int = Field(ge=1, le=12)
    dayofweek: int = Field(ge=0, le=6)
    holiday: int = Field(ge=0, le=1)
    workingday: int = Field(ge=0, le=1)
    temp: float = Field(ge=0.82, le=41.0)
    humidity: float = Field(ge=0, le=100)
    windspeed: float = Field(ge=0, le=56.997)
    year: int = Field(ge=2011, le=2012)

@router.post("/predict")
def predict(item: PredictInput):
    value = model.predict(pd.DataFrame([item.model_dump()]))[0]
    return {"predicted_rentals": max(0, round(float(value)))}

@router.get("/insights")
def insights():
    def average(column, names):
        means = df.groupby(column)["count"].mean().round(1)
        return [{"name": names[key], "count": float(value)} for key, value in means.items()]

    hourly = df.pivot_table(index="hour", columns="workingday", values="count", aggfunc="mean").round(1)
    return {
        "hourly": [{"hour": int(h), "working": float(r[1]), "off": float(r[0])} for h, r in hourly.iterrows()],
        "season": average("season", {1: "Spring", 2: "Summer", 3: "Fall", 4: "Winter"}),
        "weather": average("weather", {1: "Clear", 2: "Mist", 3: "Rain/Snow"}),
        "year": average("year", {2011: "2011", 2012: "2012"}),
    }
