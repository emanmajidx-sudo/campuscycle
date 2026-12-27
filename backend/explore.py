from pathlib import Path
import pandas as pd
from fastapi import APIRouter

router = APIRouter()
df = pd.read_csv(Path(__file__).parent / "data" / "bike.csv")
COLUMNS = ["datetime", "season", "weather", "temp", "humidity", "count"]

@router.get("/records")
def records(search: str = "", page: int = 1):
    data = df[df["datetime"].str.contains(search, regex=False)]
    start = (max(page, 1) - 1) * 20
    return {"total": len(data), "rows": data[COLUMNS].iloc[start:start + 20].to_dict("records")}