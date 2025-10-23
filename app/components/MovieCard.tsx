import { useState } from "react";
import { useMovies } from "../context/MovieContext";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
  vote_average: number;
  vote_count: number;
}

interface MovieCardProps {
  movie: Movie;
}

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }: MovieCardProps) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovies();
  const [showDetails, setShowDetails] = useState(false);
  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  const handleCardClick = () => {
    setShowDetails(!showDetails);
  };

  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";
  
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const ratingColor = movie.vote_average >= 7 ? "text-green-400" : movie.vote_average >= 5 ? "text-yellow-400" : "text-red-400";

  return (
    <>
      <div 
        onClick={handleCardClick}
        className="group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer border border-gray-200"
      >
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-[450px] object-cover"
        />
        
        {/* Puntuación en la esquina superior izquierda */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-2xl px-3 py-2 shadow-lg">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className={`font-bold text-lg ${ratingColor}`}>{rating}</span>
          </div>
        </div>

        {/* Indicador de favorito en la esquina superior derecha */}
        {favorite && (
          <div className="absolute top-3 right-3 bg-red-500 rounded-full p-2 shadow-lg">
            <span className="text-xl">❤️</span>
          </div>
        )}
        
        {/* Overlay con información y botón de favorito */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
          <h3 className="text-white font-bold text-xl mb-2">{movie.title}</h3>
          <p className="text-gray-200 text-sm mb-1">📅 Año: {year}</p>
          <p className="text-gray-200 text-sm mb-4">👥 {movie.vote_count} valoraciones</p>
          
          <button
            onClick={handleFavoriteClick}
            className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl font-semibold transition-all shadow-lg ${
              favorite
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-white hover:bg-gray-100 text-gray-800"
            }`}
          >
            <span className="text-xl">{favorite ? "❤️" : "🤍"}</span>
            <span>{favorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}</span>
          </button>
          
          <p className="text-gray-300 text-xs mt-3 text-center">Haz clic para ver más detalles</p>
        </div>
      </div>

      {/* Modal de detalles */}
      {showDetails && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowDetails(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col md:flex-row">
              {/* Columna de la imagen */}
              <div className="md:w-2/5 relative flex-shrink-0">
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover md:rounded-l-3xl rounded-t-3xl md:rounded-tr-none min-h-[500px]"
                />
                
                {/* Puntuación en el modal */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-500 text-2xl">⭐</span>
                    <span className={`font-bold text-2xl ${ratingColor}`}>{rating}</span>
                    <span className="text-gray-600 text-sm">/ 10</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowDetails(false)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all"
                >
                  <span className="text-2xl">✕</span>
                </button>
              </div>
              
              {/* Columna de la información */}
              <div className="md:w-3/5 p-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">{movie.title}</h2>
                
                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="bg-blue-50 rounded-2xl px-4 py-2">
                    <span className="text-blue-600 font-semibold">📅 {year}</span>
                  </div>
                  <div className="bg-purple-50 rounded-2xl px-4 py-2">
                    <span className="text-purple-600 font-semibold">👥 {movie.vote_count.toLocaleString()} votos</span>
                  </div>
                  <div className={`rounded-2xl px-4 py-2 ${
                    movie.vote_average >= 7 ? 'bg-green-50' : movie.vote_average >= 5 ? 'bg-yellow-50' : 'bg-red-50'
                  }`}>
                    <span className={`font-semibold ${
                      movie.vote_average >= 7 ? 'text-green-600' : movie.vote_average >= 5 ? 'text-yellow-600' : 'text-red-600'
                    }`}>⭐ {rating}/10</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-700 mb-3">📝 Sinopsis</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {movie.overview || "No hay descripción disponible para esta película."}
                </p>
                
                <button
                  onClick={handleFavoriteClick}
                  className={`w-full flex items-center justify-center space-x-3 py-4 px-6 rounded-2xl font-bold text-lg transition-all shadow-lg ${
                    favorite
                      ? "bg-red-500 hover:bg-red-600 text-white"
                      : "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                  }`}
                >
                  <span className="text-2xl">{favorite ? "❤️" : "🤍"}</span>
                  <span>{favorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
