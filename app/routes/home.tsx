import { useState, useEffect } from "react";
import type { Route } from "./+types/home";
import MovieCard from "../components/MovieCard";

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Proyecto 2 - Desarrollo Multiplataforma" },
    { name: "description", content: "Descubre y busca tus películas favoritas" },
  ];
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  // Cargar películas populares al montar el componente
  useEffect(() => {
    fetchPopularMovies();
  }, []);

  const fetchPopularMovies = async () => {
    setLoading(true);
    setError("");
    try {
      let url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=es-ES&page=1`;
      
      // Aplicar filtros si están seleccionados
      if (selectedYear) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=1&primary_release_year=${selectedYear}`;
      } else if (selectedGenre) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=1&with_genres=${selectedGenre}`;
      } else if (sortBy !== "popularity.desc") {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=1`;
      }
      
      if (selectedYear && selectedGenre) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=1&primary_release_year=${selectedYear}&with_genres=${selectedGenre}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error al cargar películas populares");
      const data = await response.json();
      setMovies(data.results);
    } catch (err) {
      setError("Error al cargar las películas. Por favor, verifica tu API key.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Recargar películas cuando cambien los filtros
  useEffect(() => {
    if (!searchQuery) {
      fetchPopularMovies();
    }
  }, [selectedYear, selectedGenre, sortBy]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchPopularMovies();
      return;
    }

    setLoading(true);
    setError("");
    try {
      let url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=es-ES&query=${encodeURIComponent(
        searchQuery
      )}&page=1`;
      
      // Agregar año a la búsqueda si está seleccionado
      if (selectedYear) {
        url += `&primary_release_year=${selectedYear}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error en la búsqueda");
      const data = await response.json();
      
      // Filtrar por género si está seleccionado
      let filteredResults = data.results;
      if (selectedGenre) {
        filteredResults = data.results.filter((movie: Movie) => 
          movie.genre_ids && movie.genre_ids.includes(parseInt(selectedGenre))
        );
      }
      
      setMovies(filteredResults);
      if (filteredResults.length === 0) {
        setError("No se encontraron películas con esos criterios.");
      }
    } catch (err) {
      setError("Error al buscar películas.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedYear("");
    setSelectedGenre("");
    setSortBy("popularity.desc");
    fetchPopularMovies();
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Barra de búsqueda */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="🔍 Buscar películas por título..."
                className="flex-1 px-6 py-4 rounded-full bg-white text-gray-800 border-2 border-gray-200 focus:border-purple-400 focus:outline-none shadow-lg transition-all"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Buscar
              </button>
            </div>
            
            {/* Filtros avanzados */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">🎯 Filtros Avanzados</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Filtro por año */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">📅 Año</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all"
                  >
                    <option value="">Todos los años</option>
                    {years.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                
                {/* Filtro por género */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">🎬 Género</label>
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all"
                  >
                    <option value="">Todos los géneros</option>
                    <option value="28">Acción</option>
                    <option value="12">Aventura</option>
                    <option value="16">Animación</option>
                    <option value="35">Comedia</option>
                    <option value="80">Crimen</option>
                    <option value="99">Documental</option>
                    <option value="18">Drama</option>
                    <option value="10751">Familiar</option>
                    <option value="14">Fantasía</option>
                    <option value="36">Historia</option>
                    <option value="27">Terror</option>
                    <option value="10402">Música</option>
                    <option value="9648">Misterio</option>
                    <option value="10749">Romance</option>
                    <option value="878">Ciencia Ficción</option>
                    <option value="10770">TV Movie</option>
                    <option value="53">Suspense</option>
                    <option value="10752">Bélica</option>
                    <option value="37">Western</option>
                  </select>
                </div>
                
                {/* Ordenar por */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">📊 Ordenar por</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all"
                  >
                    <option value="popularity.desc">Más populares</option>
                    <option value="popularity.asc">Menos populares</option>
                    <option value="vote_average.desc">Mejor valoradas</option>
                    <option value="vote_average.asc">Peor valoradas</option>
                    <option value="release_date.desc">Más recientes</option>
                    <option value="release_date.asc">Más antiguas</option>
                    <option value="title.asc">Título (A-Z)</option>
                    <option value="title.desc">Título (Z-A)</option>
                  </select>
                </div>
              </div>
              
              {/* Botón limpiar filtros */}
              {(searchQuery || selectedYear || selectedGenre || sortBy !== "popularity.desc") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-2xl font-semibold transition-all"
                >
                  🔄 Limpiar todos los filtros
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Título de la sección */}
        <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          {searchQuery ? `Resultados para "${searchQuery}"` : 
           selectedYear || selectedGenre ? "🎯 Resultados Filtrados" : 
           "🎬 Películas Populares"}
        </h2>

        {/* Indicador de carga */}
        {loading && (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-purple-500 mb-4"></div>
            <p className="text-gray-600 font-semibold">Cargando películas...</p>
          </div>
        )}

        {/* Mensaje de error */}
        {error && (
          <div className="bg-red-50 border-2 border-red-300 text-red-700 px-6 py-4 rounded-3xl text-center max-w-2xl mx-auto mb-8 shadow-lg">
            <span className="text-2xl mr-2">⚠️</span>
            {error}
          </div>
        )}

        {/* Grid de películas */}
        {!loading && movies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* Sin resultados */}
        {!loading && movies.length === 0 && !error && (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🎬</span>
            <p className="text-xl text-gray-600 font-semibold">No se encontraron películas.</p>
          </div>
        )}
      </div>
    </div>
  );
}
