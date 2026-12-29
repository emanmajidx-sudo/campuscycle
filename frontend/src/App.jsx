import { NavLink, Route, Routes } from "react-router-dom";
import Overview from "./pages/Overview.jsx";
import Explore from "./pages/Explore.jsx";
import Insights from "./pages/Insights.jsx";
import Predictions from "./pages/Predictions.jsx";
import Assistant from "./pages/Assistant.jsx";
import Robot from "./Robot.jsx";
import About from "./pages/About.jsx";
import "./App.css";

const links = [
  { to: "/", label: "Overview" },
  { to: "/explore", label: "Explore Data" },
  { to: "/insights", label: "EDA & Insights" },
  { to: "/predictions", label: "Predictions" },
  { to: "/assistant", label: "AI Assistant" },
  { to: "/about", label: "About" },
];

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <span className="brand">CampusCycle</span>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <main className="content">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
      <Robot />
    </div>
  );
}