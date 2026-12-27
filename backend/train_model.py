from pathlib import Path
import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

BASE = Path(__file__).parent
df = pd.read_csv(BASE.parent / "data" / "raw" / "train.csv", parse_dates=["datetime"])
df = df.sort_values("datetime").reset_index(drop=True)
df["hour"] = df["datetime"].dt.hour
df["month"] = df["datetime"].dt.month
df["year"] = df["datetime"].dt.year
df["dayofweek"] = df["datetime"].dt.dayofweek
df["weather"] = df["weather"].replace(4, 3)

split = int(len(df) * 0.8)  # purana data train, naya test
df["humidity"] = df["humidity"].replace(0, np.nan)
df["humidity"] = df["humidity"].fillna(df["humidity"].iloc[:split].median())

categorical = ["season", "weather", "hour", "month", "dayofweek"]
numeric = ["holiday", "workingday", "temp", "humidity", "windspeed", "year"]
X, y = df[categorical + numeric], df["count"]

model = Pipeline([
    ("prep", ColumnTransformer(
        [("cat", OneHotEncoder(handle_unknown="ignore"), categorical)],
        remainder="passthrough")),
    ("reg", LinearRegression()),
])
model.fit(X.iloc[:split], y.iloc[:split])
pred = np.clip(model.predict(X.iloc[split:]), 0, None)
test = y.iloc[split:]
print("MAE", mean_absolute_error(test, pred))
print("RMSE", mean_squared_error(test, pred) ** 0.5)
print("R2", r2_score(test, pred))

joblib.dump(model, BASE / "model.joblib")
(BASE / "data").mkdir(exist_ok=True)
df.to_csv(BASE / "data" / "bike.csv", index=False)