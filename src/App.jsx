import { useState, useEffect } from "react";
import "./App.css";

export default function App() {

  // 1. Timer
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setCount(c => c + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);


  // 2. Window width
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);


  // 3. Users API
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(r => r.json())
      .then(d => {
        setUsers(d);
        setLoading(false);
      });
  }, []);


  // 4. Theme Mode
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.style.background = theme === "light" ? "white" : "#111";
    document.body.style.color = theme === "light" ? "#111" : "black";
  }, [theme]);


  // 5. Debounce
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setResult(text), 800);
    return () => clearTimeout(t);
  }, [text]);


  return (
    <div className="wrapper">

      {/* TIMER */}
      <div className="card">
        <h2>⏳ Timer</h2>
        <h1 className="number">{count}</h1>
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>
      </div>

      {/* WINDOW WIDTH */}
      <div className="card">
        <h2>📏 Window Width</h2>
        <h1 className="number">{width}px</h1>
      </div>

      {/* API USERS */}
      <div className="card">
        <h2>👤 Users API</h2>
        {loading ? <p>Loading...</p> :
          users.map(u => (
            <div className="user" key={u.id}>{u.name}</div>
          ))
        }
      </div>

      {/* THEME MODE */}
      <div className="card">
        <h2>🌗 Theme Mode</h2>
        <button
          className={`theme-btn ${theme}`}
          onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
        >
          Switch: {theme}
        </button>
      </div>

      {/* DEBOUNCE */}
      <div className="card">
        <h2>⌨️ Debounce Input</h2>
        <input
          type="text"
          placeholder="Type..."
          onChange={e => setText(e.target.value)}
        />
        <h3>Result: {result}</h3>
      </div>
    </div>
  );
}
