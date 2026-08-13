import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { slugify } from '../utils/slugify.js'

const MovieCard = ({ movie, onClick, onNavigate, index = 0 }) => {
  const { title, vote_average, poster_path, release_date, original_language, id } = movie
  const slug = slugify(title)
  const movieUrl = `/movies/${id}-${slug}`

  const handleClick = (e) => {
    if (onNavigate) {
      onNavigate(movie, e)
    } else if (onClick) {
      onClick(movie)
    }
  }

  return (
    <Link to={movieUrl} onClick={handleClick}>
      <motion.div
        className="group relative bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-purple-500/30 transition-all duration-300"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -8, scale: 1.02 }}
      >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={poster_path 
            ? `https://image.tmdb.org/t/p/w500${poster_path}` 
            : '/no-movie.png'
          }
          alt={`${title} movie poster`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          width="500"
          height="750"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <motion.button
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full text-white text-sm font-medium shadow-lg"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            View Details
          </motion.button>
        </div>

        {/* Rating Badge */}
        {vote_average > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-full">
            <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-white text-xs font-semibold">{vote_average.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-base line-clamp-1 group-hover:text-purple-300 transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
          <span className="uppercase text-xs px-2 py-0.5 bg-white/10 rounded">
            {original_language}
          </span>
          <span>{release_date ? release_date.split('-')[0] : 'N/A'}</span>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl" />
      </div>
    </motion.div>
    </Link>
  )
}

export default MovieCard
