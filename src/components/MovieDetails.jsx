import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getMovieVideos, addFavorite, removeFavorite, isFavorite } from '../appwrite.js'

const MovieDetailsComponent = ({ movie, onFavoriteToggle }) => {
  const [trailerKey, setTrailerKey] = useState(null)
  const [showTrailer, setShowTrailer] = useState(false)
  const [isLoadingTrailer, setIsLoadingTrailer] = useState(false)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    if (movie) {
      setFavorite(isFavorite(movie.id))
    }
  }, [movie])

  const handleWatchTrailer = async () => {
    if (trailerKey) {
      setShowTrailer(true)
      return
    }

    setIsLoadingTrailer(true)
    try {
      const videos = await getMovieVideos(movie.id)
      const trailer = videos.find(
        (video) => video.type === 'Trailer' && video.site === 'YouTube'
      )
      
      if (trailer) {
        setTrailerKey(trailer.key)
        setShowTrailer(true)
      } else {
        alert('No trailer available for this movie')
      }
    } catch (error) {
      console.error('Error fetching trailer:', error)
      alert('Failed to load trailer')
    } finally {
      setIsLoadingTrailer(false)
    }
  }

  const handleCloseTrailer = () => {
    setShowTrailer(false)
  }

  const handleToggleFavorite = () => {
    if (favorite) {
      removeFavorite(movie.id)
      setFavorite(false)
    } else {
      addFavorite(movie)
      setFavorite(true)
    }
    if (onFavoriteToggle) {
      onFavoriteToggle()
    }
  }

  if (!movie) return null

  const {
    title,
    overview,
    poster_path,
    backdrop_path,
    vote_average,
    release_date,
    original_language,
    vote_count,
  } = movie

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Trailer Video Modal */}
      {showTrailer && trailerKey && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={handleCloseTrailer}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
              onClick={handleCloseTrailer}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe
              className="w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}

      {/* Backdrop Image */}
      <div className="relative h-64 sm:h-80 -mt-20">
        <img
          src={backdrop_path 
            ? `https://image.tmdb.org/t/p/w1280${backdrop_path}` 
            : poster_path 
              ? `https://image.tmdb.org/t/p/w1280${poster_path}`
              : '/no-movie.png'
          }
          alt={`${title} movie backdrop image`}
          className="w-full h-full object-cover rounded-t-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-100 via-dark-100/50 to-transparent rounded-t-2xl" />
      </div>

      {/* Content */}
      <div className="relative px-6 pb-6 -mt-20">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-shrink-0"
          >
            <img
              src={poster_path 
                ? `https://image.tmdb.org/t/p/w500${poster_path}` 
                : '/no-movie.png'
              }
              alt={`${title} movie poster`}
              className="w-32 sm:w-40 rounded-xl shadow-2xl border-2 border-white/10"
            />
          </motion.div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-2xl sm:text-3xl font-bold text-white mb-2"
            >
              {title}
            </motion.h1>

            {/* Meta Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 mb-4"
            >
              {/* Rating */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/20 rounded-full">
                <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-yellow-500 font-semibold">
                  {vote_average ? vote_average.toFixed(1) : 'N/A'}
                </span>
                <span className="text-gray-400 text-sm">({vote_count} votes)</span>
              </div>

              {/* Year */}
              <span className="text-gray-400">
                {release_date ? release_date.split('-')[0] : 'N/A'}
              </span>

              {/* Language */}
              <span className="px-2 py-1 bg-white/10 rounded text-gray-300 text-sm uppercase">
                {original_language}
              </span>
            </motion.div>

            {/* Overview */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-gray-400 text-sm sm:text-base leading-relaxed line-clamp-4 sm:line-clamp-none"
            >
              {overview || 'No description available.'}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3 mt-6"
            >
              <motion.button
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWatchTrailer}
                disabled={isLoadingTrailer}
              >
                {isLoadingTrailer ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
                {isLoadingTrailer ? 'Loading...' : 'Watch Trailer'}
              </motion.button>

              <motion.button
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-all ${
                  favorite 
                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400' 
                    : 'bg-white/10 hover:bg-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleToggleFavorite}
              >
                <svg 
                  className="w-5 h-5" 
                  fill={favorite ? "currentColor" : "none"} 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsComponent
