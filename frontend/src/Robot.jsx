import { Link } from "react-router-dom";

export default function Robot() {
  return (
    <Link to="/assistant" title="Ask the AI Assistant"
      style={{ position: "fixed", right: 24, bottom: 24, zIndex: 10 }}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <line x1="32" y1="6" x2="32" y2="16" stroke="#646cff" strokeWidth="3" />
        <circle cx="32" cy="6" r="4" fill="#ffcc4d" />
        <rect x="10" y="16" width="44" height="36" rx="12" fill="#646cff" />
        <circle cx="23" cy="31" r="6" fill="white" />
        <circle cx="41" cy="31" r="6" fill="white" />
        <circle cx="23" cy="31" r="2.5" fill="#222" />
        <circle cx="41" cy="31" r="2.5" fill="#222" />
        <path d="M24 42 Q32 48 40 42" stroke="white" strokeWidth="3"
          fill="none" strokeLinecap="round" />
      </svg>
    </Link>
  );
}