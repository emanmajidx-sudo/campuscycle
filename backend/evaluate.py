from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

ROOT = Path(__file__).parent.parent
df = pd.read_csv(ROOT / "backend" / "data" / "bike.csv")  # train_model.py ka saaf data
categorical = ["season", "weather", "hour", "month", "dayofweek"]
numeric = ["holiday", "workingday", "temp", "humidity", "windspeed", "year"]
split = int(len(df) * 0.8)
train, test = df.iloc[:split], df.iloc[split:]

model = Pipeline([
    ("prep", ColumnTransformer(
        [("cat", OneHotEncoder(handle_unknown="ignore"), categorical)],
        remainder="passthrough")),
    ("reg", LinearRegression()),
])
model.fit(train[categorical + numeric], train["count"])
pred = np.clip(model.predict(test[categorical + numeric]), 0, None)

results = {
    "Naive (train mean)": np.full(len(test), train["count"].mean()),
    "Linear Regression": pred,
}
for name, p in results.items():
    print(f"{name}: MAE={mean_absolute_error(test['count'], p):.2f} "
          f"RMSE={mean_squared_error(test['count'], p) ** 0.5:.2f} "
          f"R2={r2_score(test['count'], p):.3f}")

error = (test["count"] - pred).abs().groupby(test["hour"]).mean()
print("Sabse zyada error wale hours:")
print(error.sort_values(ascending=False).head(3).round(1))
error.plot(kind="bar", title="Mean absolute error by hour", ylabel="MAE", figsize=(9, 4))
plt.tight_layout()
plt.savefig(ROOT / "docs" / "plot_error_by_hour.png")
