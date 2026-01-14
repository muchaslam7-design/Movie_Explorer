import React, { useState, useEffect } from "react";
import MovieCard from "../../Components/MovieCard/MovieCard";

const Faviorties = () => {
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([
    { id: 1, title: "The Dark Knight", poster_path: "images/images.jpg", vote_average: 9.0 },
    { id: 2, title: "Inception", poster_path: "images/images (1).jpg", vote_average: 8.8 },
    { id: 3, title: "Interstellar", poster_path: "images/images (2).jpg", vote_average: 8.6 },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id) => {
    setFavorites((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] transition-all duration-500">
      
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-16 px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tighter italic">
              MY <span className="text-emerald-600">FAVORITES</span>
            </h1>
          </div>

          {/* --- Note wapis add kar diya hai --- */}
          <div className="max-w-sm p-4 bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 rounded-r-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800 dark:text-emerald-400">Environment Note</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 italic">
              Operating on a <strong>Static Portfolio Dataset</strong>. Global API synchronization is disabled in this preview build.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-10 py-20">
        {/* GAP badha diya hai taaki hover space milay */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {favorites.map((movie) => (
            <div key={movie.id} className="group relative flex flex-col">
              
              {/* --- Yahan Hover Animation Logic hai --- */}
              <div className="transform transition-all duration-500 ease-out group-hover:-translate-y-6 group-hover:scale-[1.05] group-hover:shadow-2xl group-hover:shadow-emerald-500/20 rounded-[2.5rem] z-10 hover:z-20">
                <MovieCard movie={movie} />
              </div>

              {/* Remove Button */}
              <button
                onClick={() => handleDelete(movie.id)}
                className="mt-8 w-full py-4 flex items-center justify-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:border-rose-200 rounded-2xl transition-all duration-300 font-bold text-[10px] uppercase tracking-widest shadow-sm active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Remove Record
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Faviorties;