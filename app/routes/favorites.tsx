import type { Route } from "./+types/favorites";
import { useMovies } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Favoritos - Proyecto 2 DAM" },
    { name: "description", content: "Tu colección de películas favoritas" },
  ];
}

export default function Favorites() {
  const { favorites } = useMovies();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-24 pb-12">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          ❤️ Mis Películas Favoritas
        </h1>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-xl max-w-2xl mx-auto mt-8">
            <span className="text-9xl mb-6">💔</span>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">No tienes favoritos aún</h2>
            <p className="text-gray-600 text-center max-w-md text-lg">
              ¡Empieza a agregar películas a tus favoritos haciendo clic en el corazón de cualquier película!
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-10">
              <div className="inline-block bg-white rounded-full px-8 py-4 shadow-lg border-2 border-purple-200">
                <p className="text-gray-700 font-semibold text-lg">
                  🎬 Tienes <span className="text-purple-600 font-bold">{favorites.length}</span> {favorites.length === 1 ? "película favorita" : "películas favoritas"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
