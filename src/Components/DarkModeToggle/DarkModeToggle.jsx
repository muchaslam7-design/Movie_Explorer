import React, { useState, useEffect } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`group flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-500 border font-bold text-[11px] uppercase tracking-widest ${
        darkMode
          ? "bg-slate-800 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
          : "bg-emerald-50 text-emerald-600 border-emerald-500/10 shadow-sm hover:bg-emerald-100"
      }`}
    >
      {/* Icon Wrapper with Animation */}
      <div className={`transition-transform duration-500 group-hover:rotate-[360deg]`}>
        {darkMode ? (
          <MdLightMode className="w-4 h-4" /> 
        ) : (
          <MdDarkMode className="w-4 h-4" /> 
        )}
      </div>

      {/* Button Text */}
      <span>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </span>
    </button>
  );
};

export default DarkModeToggle;