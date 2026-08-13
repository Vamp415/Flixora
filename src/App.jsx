import { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import MovieModal from './components/MovieModal.jsx'
import TrendingCard from './components/TrendingCard.jsx'
import MoviePage from './pages/MoviePage.jsx'
import { useDebounce } from 'react-use'
import { getTrendingMovies, updateSearchCount } from './appwrite.js'
import { slugify } from './utils/slugify.js'

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json'
  }
}

const App = () => {
  const navigate = useNavigate()
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [searchTerm, setSearchTerm] = useState('');

  const [movieList, setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [trendingMovies, setTrendingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Debounce the search term to prevent making too many API requests
  // by waiting for the user to stop typing for 500ms
  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      if(data.Response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch movies');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);

      if(query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();

      setTrendingMovies(Array.isArray(movies) ? movies : []);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  }

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  }

  const handleMovieNavigate = (movie, e) => {
    e.preventDefault()
    // Open modal for immediate UX
    setSelectedMovie(movie);
    setIsModalOpen(true);
    // Also navigate to URL for SEO
    const slug = slugify(movie.title)
    navigate(`/movies/${movie.id}-${slug}`)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <Routes>
      <Route path="/" element={
        <div className="min-h-screen bg-primary">
          <Navbar />

          <main>
            {/* Hero Section */}
            <Hero>
              <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </Hero>

            {/* Trending Section */}
            {trendingMovies.length > 0 && (
              <section id="trending" className="trending-section section-container">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="section-header">
                    <h2 className="section-title">
                      <span className="gradient-text">Trending</span> Now
                    </h2>
                    <motion.button
                      className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      View All
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  </div>

                  <div className="trending-scroll">
                    {trendingMovies.map((movie, index) => (
                      <TrendingCard 
                        key={movie.$id}
                        movie={movie}
                        index={index}
                      />
                    ))}
                  </div>
                </motion.div>
              </section>
            )}

            {/* All Movies Section */}
            <section id="movies" className="py-16 section-container">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="section-header">
                  <h2 className="section-title">
                    {searchTerm ? (
                      <>Results for &quot;<span className="gradient-text">{searchTerm}</span>&quot;</>
                    ) : (
                      <>Discover <span className="gradient-text">Movies</span></>
                    )}
                  </h2>
                  {movieList.length > 0 && (
                    <span className="text-gray-400">{movieList.length} movies found</span>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="spinner"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Spinner />
                    </motion.div>
                  ) : errorMessage ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="error-message"
                    >
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <p>{errorMessage}</p>
                      <button 
                        onClick={() => fetchMovies(debouncedSearchTerm)}
                        className="btn-primary mt-4"
                      >
                        Try Again
                      </button>
                    </motion.div>
                  ) : movieList.length === 0 ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                      </svg>
                      <p className="text-gray-400 text-lg">No movies found</p>
                      <p className="text-gray-500 text-sm mt-2">Try searching for something else</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="movies"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="movies-grid"
                    >
                      {movieList.map((movie, index) => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie} 
                          index={index}
                          onClick={handleMovieClick}
                          onNavigate={handleMovieNavigate}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </section>
          </main>

          <Footer />

          {/* Movie Modal */}
          <MovieModal 
            movie={selectedMovie}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        </div>
      } />
      <Route path="/movies/:idSlug" element={<MoviePage />} />
    </Routes>
  )
}

export default App
