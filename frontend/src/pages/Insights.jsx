import { useEffect, useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Chart({ title, data, finding }) {
  return (
    <section>
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" name="Average rentals per hour" fill="#646cff" />
        </BarChart>
      </ResponsiveContainer>
      <p>{finding}</p>
    </section>
  );
}

export default function Insights() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch(`${API_URL}/insights`)
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => { setData(d); setStatus(""); })
      .catch(() => setStatus("Could not load insights."));
  }, []);

  if (!data) return <div><h1>EDA &amp; Insights</h1><p>{status}</p></div>;

  return (
    <div>
      <h1>EDA &amp; Insights</h1>

      <h3>Working days vs non-working days</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data.hourly}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line dataKey="working" name="Working day" stroke="#646cff" dot={false} />
          <Line dataKey="off" name="Weekend/holiday" stroke="#ffaa33" dot={false} />
        </LineChart>
      </ResponsiveContainer>
      <p>Working days show sharp commuting peaks in the morning and evening. Weekends and holidays show one broad midday peak.</p>

      <Chart title="Demand by season" data={data.season}
        finding="Fall has the highest average demand and Spring the lowest, at about half of Fall." />
      <Chart title="Demand by weather" data={data.weather}
        finding="Demand falls as the weather gets worse." />
      <Chart title="Demand by year" data={data.year}
        finding="Average demand grew strongly from 2011 to 2012, so the year is a useful model input." />
    </div>
  );
}
