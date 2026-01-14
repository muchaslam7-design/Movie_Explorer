import React, { useEffect, useState } from "react";
import { getTrendingMovies } from "../../Api";
import { useNavigate } from "react-router";
import MovieCard from "../../Components/MovieCard/MovieCard";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  
  const moviesPerPage = 6; 

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setLoading(true);
        const res = await getTrendingMovies();
        setMovies(res.data.results || []);
      } catch (error) {
        console.error("Data Fetching Error:", error);
      } finally {
        setTimeout(() => setLoading(false), 600); 
      }
    };
    fetchTrendingMovies();
  }, []);

  const totalPages = Math.ceil(movies.length / moviesPerPage);
  const currentMovies = movies.slice((page - 1) * moviesPerPage, page * moviesPerPage);

  const paginate = (pageNumber) => {
    setPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-500">
      
      {/* --- Hero Section --- */}
      <div className="relative overflow-hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest uppercase bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-full">
            Trending Now
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            Cinematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Discoveries.</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Browse through the latest trending movies. Click on any title to explore detailed reviews, ratings, and backdrops.
          </p>
        </div>
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[...Array(6)].map((_, i) => <SkeletonLoader key={i} />)}
          </div>
        ) : (
          <>
            {/* --- Movies Grid --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {currentMovies.map((movie) => (
                <div 
                  key={movie.id} 
                  className="group bg-white dark:bg-slate-900 rounded-[2rem] p-4 shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2"
                >
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>

            {/* --- Pagination --- */}
            <div className="mt-20 flex flex-col items-center gap-6 pb-10">
              <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl shadow-emerald-500/5 border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => page > 1 && paginate(page - 1)}
                  disabled={page === 1}
                  className="px-6 py-2 text-sm font-bold rounded-xl disabled:opacity-20 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-600 transition-all"
                >
                  Prev
                </button>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => paginate(i + 1)}
                      className={`w-10 h-10 text-xs font-black rounded-xl transition-all ${
                        page === i + 1
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/40"
                          : "hover:bg-emerald-50 dark:hover:bg-slate-800 text-slate-400"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

                <button
                  onClick={() => page < totalPages && paginate(page + 1)}
                  disabled={page === totalPages}
                  className="px-6 py-2 text-sm font-bold rounded-xl disabled:opacity-20 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-600 transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

// --- Skeleton Loader ---
const SkeletonLoader = () => (
  <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-4 border border-slate-100 dark:border-slate-800">
    <div className="w-full h-72 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse mb-4"></div>
    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-2/3 animate-pulse mb-3"></div>
    <div className="h-10 bg-slate-50 dark:bg-slate-800/50 rounded-xl w-full animate-pulse"></div>
  </div>
);

export default Home;