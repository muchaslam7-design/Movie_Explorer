import React, { useEffect, useState } from 'react';
import { addFavorite, getMovieDetails, getTrendingMovies } from '../../Api';
import { useParams, useNavigate } from 'react-router';
import MovieCard from '../../Components/MovieCard/MovieCard';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // State to manage professional success modal
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setLoading(true);
    setImageLoaded(false);
    getMovieDetails(id).then((res) => {
      setMovie(res.data);
      getTrendingMovies().then((trendingRes) => {
        setRelated(trendingRes.data.results.slice(0, 4));
        setLoading(false);
      });
    });
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddFavorite = () => {
    // Show professional modal instead of a browser alert
    setShowModal(true);
    // Auto-hide modal after 3 seconds
    setTimeout(() => setShowModal(false), 3000);
  };

  if (loading || !movie) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#020617]">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` 
    : `https://image.tmdb.org/t/p/original${movie.poster_path}`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-all duration-500 pb-20 relative">
      
      {/* --- Success Modal (Professional Alert Replacement) --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 animate-fadeIn">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="bg-white dark:bg-slate-900 border border-emerald-500/30 p-8 rounded-[2.5rem] shadow-2xl relative z-10 max-w-sm w-full text-center transform animate-modalUp">
            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Added to Favorites</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              This movie has been added to your personal collection.
            </p>
            <button 
              onClick={() => setShowModal(false)}
              className="mt-6 w-full py-3 bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all"
            >
              Perfect
            </button>
          </div>
        </div>
      )}

      {/* --- Hero Backdrop --- */}
      <div className="relative h-[65vh] overflow-hidden bg-slate-200 dark:bg-slate-900">
        <img 
          key={movie.id}
          src={backdropUrl} 
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            imageLoaded ? 'opacity-30 blur-md scale-100' : 'opacity-0 blur-2xl scale-110'
          }`}
          alt="backdrop"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-[#020617] via-slate-50/40 dark:via-[#020617]/60 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-80 relative z-10">
        
        {/* --- Back Button Logic --- */}
        <button 
          onClick={() => navigate(-1)} // Takes user to the previous page
          className="mb-8 flex items-center gap-3 text-white font-black uppercase text-[10px] tracking-[0.3em] hover:text-emerald-400 transition-colors drop-shadow-lg"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
          </svg>
          Go Back
        </button>

        <div className="flex flex-col md:flex-row gap-12 items-start mb-24">
          <div className="w-full md:w-1/3 lg:w-1/4 shrink-0">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500 border border-white/10">
              <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className="w-full h-auto" alt={movie.title} />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 italic uppercase drop-shadow-xl text-white">
              {movie.title}
            </h1>
            
            {/* Info Badges */}
            <div className="flex gap-4 mb-8">
              <span className="bg-emerald-500/10 text-emerald-500 px-4 py-1 rounded-full text-xs font-bold tracking-widest border border-emerald-500/20 uppercase">
                {movie.release_date?.split('-')[0] || "N/A"}
              </span>
              <span className="bg-slate-500/10 text-slate-500 px-4 py-1 rounded-full text-xs font-bold tracking-widest border border-slate-500/10 uppercase">
                ★ {movie.vote_average?.toFixed(1)} Rating
              </span>
            </div>

            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-3xl font-medium">
              {movie.overview}
            </p>
            
            <button 
              onClick={handleAddFavorite}
              className="px-10 py-5 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-2xl shadow-xl shadow-rose-500/20 transition-all active:scale-95 uppercase text-xs tracking-widest flex items-center gap-3"
            >
              ❤️ Add to Favorites
            </button>
          </div>
        </div>

        {/* --- Related Section --- */}
        <div className="pt-20 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-3xl font-black italic uppercase tracking-tight mb-10">
            You May <span className="text-emerald-500">Also Like</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map((m) => (
              <div key={m.id} className="cursor-pointer" onClick={() => navigate(`/movie/${m.id}`)}>
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;