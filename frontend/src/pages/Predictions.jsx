import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

export default function Predictions() {
  const [form, setForm] = useState({
    year: 2012, month: 7, dayofweek: 0, hour: 17, weather: 1, holiday: 0,
    temp: 28, humidity: 60, windspeed: 10,
  });
  const [result, setResult] = useState("");

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setResult("");
  };

  const select = (key, label, options) => (
    <label style={{ display: "block", marginBottom: 8 }}>
      {label}{" "}
      <select value={form[key]} onChange={set(key)}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );

  const number = (key, label, min, max) => (
    <label style={{ display: "block", marginBottom: 8 }}>
      {label} ({min} to {max}){" "}
      <input type="number" step="any" min={min} max={max} required value={form[key]} onChange={set(key)} />
    </label>
  );

  async function predict(e) {
    e.preventDefault();
    setResult("Predicting...");
    const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, Number(v)]));
    body.season = Math.ceil(body.month / 3);
    body.workingday = body.dayofweek < 5 && body.holiday === 0 ? 1 : 0;
    try {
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
        {select("year", "Year", [[2011, "2011"], [2012, "2012"]])}
        {select("month", "Month", MONTHS.map((m, i) => [i + 1, m]))}
        {select("dayofweek", "Day", DAYS.map((d, i) => [i, d]))}
        {select("hour", "Hour", Array.from({ length: 24 }, (_, h) => [h, `${h}:00`]))}
        {select("weather", "Weather", [[1, "Clear"], [2, "Mist"], [3, "Rain/Snow"]])}
        {select("holiday", "Holiday", [[0, "No"], [1, "Yes"]])}
        {number("temp", "Temperature C", 0, 41)}
        {number("humidity", "Humidity %", 1, 100)}
        {number("windspeed", "Wind speed", 0, 57)}
        <button>Predict</button>
      </form>
      <h2>{result}</h2>
    </div>
  );
}
