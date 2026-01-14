import React, { useState } from "react";
import { searchMovies } from "../../Api"; 
import MovieCard from "../../Components/MovieCard/MovieCard";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Suggestions for the user
  const suggestions = ["Batman", "Avenger", "Matrix", "Spiderman"];

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const res = await searchMovies(query);
      // Checking both common API response structures
      const movieData = res.data.results || res.data;
      setResults(Array.isArray(movieData) ? movieData : []);
    } catch (error) {
      console.error("Search Fetch Error:", error);
      setResults([]);
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-all duration-500">
      
      {/* --- Search Header --- */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-12 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
            Search <span className="text-emerald-600">Archive</span>
          </h1>
          
          {/* --- Professional Note Box --- */}
          <div className="max-w-2xl mx-auto mb-10 overflow-hidden rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-900/10 shadow-sm">
            <div className="flex items-start gap-4 p-5">
              {/* Note Icon */}
              <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              
              {/* Note Content */}
              <div className="text-left">
                <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-300">
                  Important Note
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  This system is operating in <strong>Sandbox Mode</strong>. Due to static API limitations, global live searches are currently unavailable. Please utilize the suggested keywords provided below for a successful search query.
                </p>
              </div>
            </div>
          </div>

          {/* --- Search Input --- */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-6">
            <input
              type="text"
              placeholder="Type a movie name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-6 py-4 bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 rounded-2xl outline-none transition-all shadow-sm"
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/30"
            >
              Search
            </button>
          </form>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap justify-center gap-3">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setQuery(item);
                  // Manually calling search logic for better UX
                }}
                className="px-4 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- Results Section --- */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-slate-200 dark:bg-slate-800 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="animate-fadeIn grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : hasSearched ? (
          <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-[40px] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold">No results for "{query}"</h3>
            <p className="text-slate-500 mt-2">Try one of the suggested keywords above.</p>
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400 dark:text-slate-600 font-medium italic">
            Waiting for search input...
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchPage;