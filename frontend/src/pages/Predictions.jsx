import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const start = {
  year: 2012, season: 3, month: 7, dayofweek: 0, hour: 17, weather: 1,
  holiday: 0, workingday: 1, temp: 28, humidity: 60, windspeed: 10,
};
const labels = {
  year: "Year (2011/2012)", season: "Season (1 Spring - 4 Winter)", month: "Month (1-12)",
  dayofweek: "Day (0 Mon - 6 Sun)", hour: "Hour (0-23)", weather: "Weather (1 Clear - 3 Rain)",
  holiday: "Holiday (0/1)", workingday: "Working day (0/1)", temp: "Temperature (C)",
  humidity: "Humidity (%)", windspeed: "Wind speed",
};

export default function Predictions() {
  const [form, setForm] = useState(start);
  const [result, setResult] = useState("");

  async function predict(e) {
    e.preventDefault();
    setResult("Predicting...");
    try {
      const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, Number(v)]));
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setResult(`Predicted rentals: ${data.predicted_rentals}`);
    } catch {
      setResult("Prediction failed.");
    }
  }

  return (
    <div>
      <h1>Predictions</h1>
      <form onSubmit={predict}>
        {Object.keys(start).map((key) => (
          <label key={key} style={{ display: "block", marginBottom: 8 }}>
            {labels[key]}{" "}
            <input type="number" step="any" required value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        <button>Predict</button>
      </form>
      <h2>{result}</h2>
    </div>
  );
}