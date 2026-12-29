import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const COLUMNS = ["datetime", "season", "weather", "temp", "humidity", "count"];
const PAGE_SIZE = 20;

export default function Explore() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ total: 0, rows: [] });
  const [status, setStatus] = useState("Loading... the first load can take a minute.");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      search: search.trim(),
      page: String(page),
    });

    setStatus((prev) =>
      prev.startsWith("Loading") ? prev : "Loading..."
    );

    fetch(`${API_URL}/records?${params}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) => {
        setData({ total: d.total ?? 0, rows: d.rows ?? [] });
        setStatus("");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setData({ total: 0, rows: [] });
        setStatus("Could not load data. Please refresh.");
      });

    return () => controller.abort();
  }, [search, page]);

  return (
    <div>
      <h1>Explore Data</h1>

      <input
        type="text"
        placeholder="Search date, e.g. 2012-07"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <p>{status || `${data.total} records`}</p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              {COLUMNS.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, index) => (
              <tr key={`${row.datetime}-${index}`}>
                {COLUMNS.map((c) => (
                  <td key={c}>{row[c]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Season: 1 Spring, 2 Summer, 3 Fall, 4 Winter. Weather: 1 Clear, 2 Mist,
        3 Light rain/snow, 4 Heavy rain.
      </p>

      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Previous
      </button>{" "}
      Page {page}{" "}
      <button
        disabled={page * PAGE_SIZE >= data.total}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}
