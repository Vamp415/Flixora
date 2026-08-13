import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import MovieDetailsComponent from '../components/MovieDetails.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { updateMovieMetadata, addMovieStructuredData, removeExistingMovieStructuredData } from '../utils/seo.js'

const API_BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const MoviePage = () => {
  const { idSlug } = useParams()
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Parse ID from the slug (format: id-slug)
        const id = parseInt(idSlug.split('-')[0], 10)
        
        if (isNaN(id)) {
          throw new Error('Invalid movie ID')
        }

        const response = await fetch(
          `${API_BASE_URL}/movie/${id}?api_key=${API_KEY}`,
          {
            method: 'GET',
            headers: {
              accept: 'application/json'
            }
          }
        )

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Movie not found')
          }
          throw new Error('Failed to fetch movie')
        }

        const data = await response.json()
        setMovie(data)
      } catch (err) {
        console.error('Error fetching movie:', err)
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMovie()
  }, [idSlug])

  // Update document title and metadata
  useEffect(() => {
    if (movie) {
      updateMovieMetadata(movie)
      addMovieStructuredData(movie)
    } else {
      document.title = 'Loading Movie | Flixora'
    }

    // Cleanup on unmount
    return () => {
      removeExistingMovieStructuredData()
    }
  }, [movie])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading movie details...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.563c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Movie Not Found</h2>
            <p className="text-gray-400 mb-6">
              {error || 'The movie you are looking for does not exist or could not be loaded.'}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="pt-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto px-4"
        >
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          {/* Movie Details */}
          <MovieDetailsComponent movie={movie} />
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

export default MoviePage
