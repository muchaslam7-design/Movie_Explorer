import { Link } from 'react-router-dom';
import { addFavorite } from '../../Api';

const MovieCard = ({ movie, setFavorites }) => {

  const handleAddFavorite = async () => {
    try {
      const res = await addFavorite(movie); // POST request to backend

      // 🔹 Backend response check
      const addedMovie = res.data ? res.data : movie;

      alert(`${addedMovie.title || 'Movie'} added to favorites!`);

      // 🔹 Immediately update parent state
      if (setFavorites) {
        setFavorites(prev => {
          // avoid duplicates
          const exists = prev.find(m => m.id === addedMovie.id || m._id === addedMovie._id);
          if (exists) return prev;
          return [...prev, addedMovie];
        });
      }
    } catch (error) {
      console.error("Error adding favorite:", error);
      alert("Error adding favorite. Check console.");
    }
  };

  // --- 🔹 MERGED IMAGE LOGIC START 🔹 ---
  const getMovieImage = () => {
    if (!movie.poster_path) return 'https://via.placeholder.com/500';
    
    // Agar path "images/" se shuru ho raha hai to local (public folder) se uthao
    if (movie.poster_path.startsWith("images/")) {
      return `/${movie.poster_path}`; 
    }
    
    // Warna TMDB ka link lagao
    return `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
  };
  // --- 🔹 MERGED IMAGE LOGIC END 🔹 ---

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
      <Link to={`/movie/${movie.id || movie._id}`}>
        <img 
          src={getMovieImage()} // Merged function call
          alt={movie.title || 'No Title'} 
          className="w-full h-72 object-cover"
        />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-bold">{movie.title || 'No Title'}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          ⭐ {movie.vote_average || 'N/A'}
        </p>
      </div>
      {/* View Details Action Button */}
                  <Link to={`/movie/${movie.id || movie._id}`} className="w-full">
                  <button 
                    className="w-full mt-4 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all hover:bg-emerald-600 hover:text-white active:scale-95 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Details
                  </button>
                  </Link>
    </div>
  )
}

export default MovieCard;