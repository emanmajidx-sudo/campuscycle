import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const COLUMNS = ["datetime", "season", "weather", "temp", "humidity", "count"];

export default function Explore() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ total: 0, rows: [] });
  const [status, setStatus] = useState("Loading... the first load can take a minute.");


  useEffect(() => {
    const params = new URLSearchParams({ search: search.trim(), page });
    fetch(${API_URL}/records?${params})
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => { setData(d); setStatus(""); })
      .catch(() => setStatus("Could not load data. Please refresh."));
  }, [search, page]);

  return (
    <div>
      <h1>Explore Data</h1>
      <input placeholder="Search date, e.g. 2012-07" value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      <p>{status || `${data.total} records`}</p>
      <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%" }}>
        <thead><tr>{COLUMNS.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={row.datetime}>{COLUMNS.map((c) => <td key={c}>{row[c]}</td>)}</tr>
          ))}
        </tbody>
      </table>
      </div>
      <p>Season: 1 Spring, 2 Summer, 3 Fall, 4 Winter. Weather: 1 Clear, 2 Mist, 3 Light rain/snow, 4 Heavy rain.</p>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
      {" "}Page {page}{" "}
      <button disabled={page * 20 >= data.total} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}