import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Overview() {
  const [status, setStatus] = useState("loading...");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("backend not reachable"));
  }, []);

  return (
    <div>
      <h1>Overview</h1>
      <p>Backend status: <strong>{status}</strong></p>
    </div>
  );
}