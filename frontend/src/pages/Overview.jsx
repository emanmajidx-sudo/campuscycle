import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const SEASONS = { 1: "Spring", 2: "Summer", 3: "Fall", 4: "Winter" };
const get = (path) => fetch(`${API_URL}${path}`).then((r) => {
  if (!r.ok) throw new Error();
  return r.json();
});

export default function Overview() {
  const [filters, setFilters] = useState({ years: [], seasons: [] });
  const [year, setYear] = useState("");
  const [season, setSeason] = useState("");
  const [kpis, setKpis] = useState(null);
  const [trends, setTrends] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    get("/filters").then(setFilters).catch(() => setError("Backend not reachable"));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (year) params.set("year", year);
    if (season) params.set("season", season);
    Promise.all([get(`/kpis?${params}`), get(`/trends?${params}`)])
      .then(([k, t]) => { setKpis(k); setTrends(t); setError(""); })
      .catch(() => setError("Backend not reachable"));
  }, [year, season]);

  const card = { border: "1px solid #888", borderRadius: 8, padding: 16, minWidth: 180 };

  return (
    <div>
      <h1>Overview</h1>
      <p>{error}</p>
      {!kpis && !error && <p>Loading... the first load can take a minute.</p>}
      <select value={year} onChange={(e) => setYear(e.target.value)}>
        <option value="">All years</option>
        {filters.years.map((y) => <option key={y} value={y}>{y}</option>)}
      </select>{" "}
      <select value={season} onChange={(e) => setSeason(e.target.value)}>
        <option value="">All seasons</option>
        {filters.seasons.map((s) => <option key={s} value={s}>{SEASONS[s]}</option>)}
      </select>

      {kpis && (
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "16px 0" }}>
          <div style={card}>Total rentals<h2>{kpis.total_rentals.toLocaleString()}</h2></div>
          <div style={card}>Average per hour<h2>{kpis.avg_hourly}</h2></div>
          <div style={card}>Peak hour<h2>{kpis.peak_hour}:00</h2></div>
        </div>
      )}

      <h3>Average rentals by hour</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={trends}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#646cff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}