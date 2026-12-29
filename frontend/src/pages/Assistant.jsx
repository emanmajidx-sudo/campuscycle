import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Assistant() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("");

  async function ask(e) {
    e.preventDefault();
    if (!question.trim()) return;
    setStatus("Searching...");
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error();
      setResult(await res.json());
      setStatus("");
    } catch {
      setStatus("Could not reach the assistant.");
    }
  }

  return (
    <div>
      <h1>AI Knowledge Assistant</h1>
      <form onSubmit={ask}>
        <input
          value={question}
          maxLength={300}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What affects bike demand?"
          style={{ width: "70%", padding: 8, marginRight: 8 }}
        />
        <button disabled={status === "Searching..."}>Ask</button>
      </form>
      <p>{status}</p>
      {result && (
        <>
          <p style={{ whiteSpace: "pre-wrap" }}>{result.answer}</p>
          {result.sources.length > 0 && <h3>Sources</h3>}
          <ul>
            {result.sources.map((s, i) => (
              <li key={i}><a href={s.url} target="_blank" rel="noreferrer">{s.source}</a></li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}