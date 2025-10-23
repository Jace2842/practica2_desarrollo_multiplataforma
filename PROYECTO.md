# Proyecto 2 - Desarrollo Multiplataforma 🎬

Aplicación web de exploración de películas desarrollada con React Router y la API de The Movie Database (TMDB).

## 📋 Características

- ✅ **Página Principal**: Muestra películas populares al cargar
- ✅ **Búsqueda Avanzada**: Busca películas por título con múltiples filtros
- ✅ **Filtros Avanzados**: 
  - 📅 Filtro por año (últimos 50 años)
  - 🎬 Filtro por género (19 géneros disponibles)
  - 📊 Ordenamiento (popularidad, valoración, fecha, título)
- ✅ **Puntuaciones**: Visualización de ratings con código de colores
- ✅ **Detalles de Película**: Modal mejorado con diseño de dos columnas
- ✅ **Sistema de Favoritos**: Guarda tus películas favoritas con persistencia en localStorage
- ✅ **Navegación**: React Router con navegación fluida
- ✅ **Diseño Moderno**: Interfaz clara y redondeada con gradientes suaves
- ✅ **Indicadores de Carga**: Feedback visual durante las peticiones a la API

## 🚀 Instalación y Ejecución

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar API Key**:
El archivo `.env` ya está configurado con tu API key de TMDB.

3. **Iniciar servidor de desarrollo**:
```bash
npm run dev
```

4. **Abrir en el navegador**:
```
http://localhost:5173
```

## 🏗️ Estructura del Proyecto

```
app/
├── components/
│   ├── NavBar.tsx          # Barra de navegación
│   └── MovieCard.tsx       # Tarjeta de película con modal
├── context/
│   └── MovieContext.tsx    # Context API para favoritos
├── routes/
│   ├── home.tsx           # Página principal con filtros
│   └── favorites.tsx      # Página de favoritos
├── root.tsx               # Componente raíz
└── routes.ts              # Configuración de rutas
```

## 🎯 Funcionalidades Implementadas

### 1. Página Principal (Home)
- Carga automática de películas populares
- Barra de búsqueda por título
- **Filtros avanzados**:
  - Por año (2025 hasta 1975)
  - Por género (Acción, Comedia, Drama, Terror, etc.)
  - Ordenamiento múltiple
- Indicador de carga animado
- Manejo de errores
- Grid responsivo de películas

### 2. Sistema de Favoritos
- Agregar/quitar películas de favoritos
- Indicador visual (corazón ❤️)
- Persistencia en localStorage
- Contador de favoritos
- Página dedicada para visualizar favoritos

### 3. Navegación
- Barra de navegación fija con gradientes
- Enlaces: 🏠 Inicio y ❤️ Favoritos
- React Router v7
- Transiciones suaves

### 4. Tarjetas de Películas
- Imagen del póster
- Puntuación con estrellas y código de colores
- Título y año de lanzamiento
- Overlay al hacer hover
- Modal de detalles mejorado:
  - Diseño de dos columnas
  - Imagen en tamaño completo (sin distorsión)
  - Información detallada
  - Sinopsis completa
  - Botón interactivo de favoritos

## 🎨 Diseño

- **Tema Claro**: Gradientes suaves (azul, púrpura, rosa)
- **Bordes Redondeados**: Diseño moderno con rounded-3xl y rounded-full
- **Puntuaciones con Colores**:
  - 🟢 Verde: ≥ 7.0
  - 🟡 Amarillo: 5.0 - 6.9
  - 🔴 Rojo: < 5.0
- **Animaciones**: Efectos suaves en hover y transiciones
- **Responsivo**: Adaptable a móviles, tablets y desktop

## 🪝 Hooks de React Utilizados

- **useState**: 
  - Estado de búsqueda (searchQuery)
  - Películas (movies)
  - Carga (loading)
  - Errores (error)
  - Filtros (selectedYear, selectedGenre, sortBy)
  - Favoritos (favorites)
- **useEffect**: 
  - Carga inicial de películas
  - Recarga con cambios de filtros
  - Persistencia de favoritos
- **useContext**: Consumo del contexto de películas
- **createContext**: Creación del contexto global de favoritos

## 🔍 Filtros Disponibles

### Por Año
Últimos 50 años (2025-1975)

### Por Género
- Acción
- Aventura
- Animación
- Comedia
- Crimen
- Documental
- Drama
- Familiar
- Fantasía
- Historia
- Terror
- Música
- Misterio
- Romance
- Ciencia Ficción
- Suspense
- Bélica
- Western

### Ordenamiento
- Más/Menos populares
- Mejor/Peor valoradas
- Más recientes/antiguas
- Título (A-Z / Z-A)

## 🎨 Tecnologías

- React 19
- React Router v7
- TypeScript
- Tailwind CSS
- Vite
- TMDB API

## 📦 Scripts Disponibles

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build para producción
npm run start      # Ejecutar en producción
npm run typecheck  # Verificar tipos TypeScript
```

## 🌐 API de TMDB

La aplicación utiliza The Movie Database (TMDB) API:
- Endpoint de películas populares: `/movie/popular`
- Endpoint de búsqueda: `/search/movie`
- Endpoint de descubrimiento: `/discover/movie`
- Imágenes: `https://image.tmdb.org/t/p/w500/`

## 📝 Requisitos Cumplidos

✅ Página Principal con búsqueda (3p)
✅ Sistema de Favoritos con persistencia (2p)
✅ Navegación con React Router (2p)
✅ Tarjetas de Películas con detalles (3p)
✅ **EXTRA**: Filtros avanzados (año, género, ordenamiento)
✅ **EXTRA**: Modal de detalles mejorado

**Total: 10/10 puntos + extras**

## 👨‍💻 Desarrollo

Desarrollado como práctica de Desarrollo de Aplicaciones Multiplataforma.

---

**Nota**: La aplicación utiliza la API key proporcionada. No compartas el archivo `.env` públicamente.
