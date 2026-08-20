import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Helper to check active route
  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-300 px-4 sm:px-6 py-3.5 ${
        isScrolled || mobileMenuOpen
          ? "bg-white/90 dark:bg-[#020617]/90 backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-slate-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* --- Logo Section --- */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
              />
            </svg>
          </div>
          <h1 className="text-lg sm:text-xl font-black tracking-tighter uppercase italic dark:text-white">
            Movie<span className="text-emerald-500">Explorer</span>
          </h1>
        </Link>

        {/* --- Desktop Navigation Links --- */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all px-3 py-1.5 rounded-lg ${
                isActive("/")
                  ? "bg-emerald-500/10 text-emerald-500 shadow-sm"
                  : "text-slate-500 hover:text-emerald-400"
              }`}
            >
              Home
            </Link>
            <Link
              to="/search"
              className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all px-3 py-1.5 rounded-lg ${
                isActive("/search")
                  ? "bg-emerald-500/10 text-emerald-500 shadow-sm"
                  : "text-slate-500 hover:text-emerald-400"
              }`}
            >
              Search
            </Link>
            <Link
              to="/favorites"
              className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all px-3 py-1.5 rounded-lg ${
                isActive("/favorites")
                  ? "bg-rose-500/10 text-rose-500 shadow-sm"
                  : "text-slate-500 hover:text-rose-400"
              }`}
            >
              Favorites
            </Link>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

          {/* Dark Mode Component */}
          <div className="scale-90">
            <DarkModeToggle />
          </div>
        </div>

        {/* --- Mobile Right Actions (Toggle + Hamburger) --- */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="scale-75 sm:scale-90 flex items-center">
            <DarkModeToggle />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Drawer --- */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#020617] border-b border-slate-200 dark:border-slate-800 px-6 py-6 flex flex-col gap-3 shadow-2xl transition-all animate-in slide-in-from-top-2">
          <Link
            to="/"
            className={`text-xs font-black uppercase tracking-[0.2em] px-4 py-3 rounded-xl transition-all ${
              isActive("/")
                ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-500"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
            }`}
          >
            Home
          </Link>
          <Link
            to="/search"
            className={`text-xs font-black uppercase tracking-[0.2em] px-4 py-3 rounded-xl transition-all ${
              isActive("/search")
                ? "bg-emerald-500/10 text-emerald-500 border-l-4 border-emerald-500"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
            }`}
          >
            Search
          </Link>
          <Link
            to="/favorites"
            className={`text-xs font-black uppercase tracking-[0.2em] px-4 py-3 rounded-xl transition-all ${
              isActive("/favorites")
                ? "bg-rose-500/10 text-rose-500 border-l-4 border-rose-500"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
            }`}
          >
            Favorites
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
