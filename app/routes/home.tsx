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
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Cargar películas populares al montar el componente
  useEffect(() => {
    fetchPopularMovies(1);
  }, []);

  const fetchPopularMovies = async (page = 1) => {
    setLoading(true);
    setError("");
    try {
  let url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=es-ES&page=${page}`;
      
      // Aplicar filtros si están seleccionados
      if (selectedYear) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=${page}&primary_release_year=${selectedYear}`;
      } else if (selectedGenre) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=${page}&with_genres=${selectedGenre}`;
      } else if (sortBy !== "popularity.desc") {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=${page}`;
      }

      if (selectedYear && selectedGenre) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&sort_by=${sortBy}&page=${page}&primary_release_year=${selectedYear}&with_genres=${selectedGenre}`;
      }

      // Si se ordena por valoración, requerir mínimo 50 votos
      if (sortBy.includes("vote_average")) {
        // Añadir el parámetro para filtrar por conteo de votos
        const sep = url.includes("?") ? "&" : "?";
        url = `${url}${sep}vote_count.gte=50`;
      }
      
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error al cargar películas populares");
      const data = await response.json();
  setMovies(data.results);
  setCurrentPage(data.page ?? page);
  setTotalPages(data.total_pages ?? 1);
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
      // reset to first page when filters change
      fetchPopularMovies(1);
    }
  }, [selectedYear, selectedGenre, sortBy]);

  // perform search with optional page
  const performSearch = async (page = 1) => {
    if (!searchQuery.trim()) {
      fetchPopularMovies(page);
      return;
    }

    setLoading(true);
    setError("");
    try {
      let url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=es-ES&query=${encodeURIComponent(
        searchQuery
      )}&page=${page}`;
      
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

      // Si se está ordenando por valoración, eliminar resultados con menos de 50 votos
      if (sortBy.includes("vote_average")) {
        filteredResults = filteredResults.filter((movie: Movie) => movie.vote_count >= 50);
      }

      setMovies(filteredResults);
      setCurrentPage(data.page ?? page);
      setTotalPages(data.total_pages ?? 1);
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(1);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedYear("");
    setSelectedGenre("");
    setSortBy("popularity.desc");
    setCurrentPage(1);
    fetchPopularMovies(1);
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
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all text-black"
                  >
                    <option value="" className="text-black">Todos los años</option>
                    {years.map((year) => (
                      <option key={year} value={year} className="text-black">{year}</option>
                    ))}
                  </select>
                </div>
                
                {/* Filtro por género */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">🎬 Género</label>
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all text-black"
                  >
                    <option value="" className="text-black">Todos los géneros</option>
                    <option value="28" className="text-black">Acción</option>
                    <option value="12" className="text-black">Aventura</option>
                    <option value="16" className="text-black">Animación</option>
                    <option value="35" className="text-black">Comedia</option>
                    <option value="80" className="text-black">Crimen</option>
                    <option value="99" className="text-black">Documental</option>
                    <option value="18" className="text-black">Drama</option>
                    <option value="10751" className="text-black">Familiar</option>
                    <option value="14" className="text-black">Fantasía</option>
                    <option value="36" className="text-black">Historia</option>
                    <option value="27" className="text-black">Terror</option>
                    <option value="10402" className="text-black">Música</option>
                    <option value="9648" className="text-black">Misterio</option>
                    <option value="10749" className="text-black">Romance</option>
                    <option value="878" className="text-black">Ciencia Ficción</option>
                    <option value="10770" className="text-black">TV Movie</option>
                    <option value="53" className="text-black">Suspense</option>
                    <option value="10752" className="text-black">Bélica</option>
                    <option value="37" className="text-black">Western</option>
                  </select>
                </div>
                
                {/* Ordenar por */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">📊 Ordenar por</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-all text-black"
                  >
                    <option value="popularity.desc" className="text-black">Más populares</option>
                    <option value="popularity.asc" className="text-black">Menos populares</option>
                    <option value="vote_average.desc" className="text-black">Mejor valoradas</option>
                    <option value="vote_average.asc" className="text-black">Peor valoradas</option>
                    <option value="release_date.desc" className="text-black">Más recientes</option>
                    <option value="release_date.asc" className="text-black">Más antiguas</option>
                    <option value="title.asc" className="text-black">Título (A-Z)</option>
                    <option value="title.desc" className="text-black">Título (Z-A)</option>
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
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Paginación simple */}
            <div className="flex items-center justify-center gap-4 mt-8 bg-white/60 backdrop-blur-sm p-3 rounded-lg shadow-sm">
              <button
                type="button"
                onClick={() => {
                  const prev = Math.max(1, currentPage - 1);
                  if (searchQuery) performSearch(prev); else fetchPopularMovies(prev);
                }}
                disabled={currentPage <= 1}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ◀ Prev
              </button>

              <span className="font-semibold px-3 py-1 bg-white rounded-md shadow-inner text-gray-800">Página {currentPage} de {totalPages}</span>

              <button
                type="button"
                onClick={() => {
                  const next = Math.min(totalPages, currentPage + 1);
                  if (searchQuery) performSearch(next); else fetchPopularMovies(next);
                }}
                disabled={currentPage >= totalPages}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg transition"
              >
                Next ▶
              </button>
            </div>
          </>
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
