import { useState } from "react";
import "./ThemeWrapper.css";

function ThemeWrapper({ children }) {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : "light"}>
      <button className="theme-btn" onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
      {children}
    </div>
  );
}

export default ThemeWrapper;
