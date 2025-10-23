import { Link } from "react-router";

export default function NavBar() {
  return (
    <nav className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-2xl fixed w-full top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-all transform hover:scale-105">
            <span className="text-3xl">🎬</span>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight">Proyecto 2</span>
              <span className="text-xs opacity-90">Desarrollo Multiplataforma</span>
            </div>
          </Link>
          
          <div className="flex space-x-2">
            <Link 
              to="/" 
              className="px-6 py-3 rounded-full hover:bg-white/20 transition-all font-semibold backdrop-blur-sm"
            >
              🏠 Inicio
            </Link>
            <Link 
              to="/favorites" 
              className="px-6 py-3 rounded-full hover:bg-white/20 transition-all font-semibold backdrop-blur-sm"
            >
              ❤️ Favoritos
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
