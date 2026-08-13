import { motion } from 'framer-motion'

const TrendingCard = ({ movie, index, onClick }) => {
  return (
    <motion.div
      className="relative flex-shrink-0 group cursor-pointer"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      onClick={() => onClick && onClick(movie)}
    >
      {/* Rank Number */}
      <span 
        className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 text-6xl sm:text-8xl font-black text-transparent z-10 select-none"
        style={{
          WebkitTextStroke: '2px rgba(168, 85, 247, 0.5)',
          fontFamily: '"Bebas Neue", sans-serif'
        }}
      >
        {index + 1}
      </span>

      {/* Poster */}
      <div className="relative ml-6 sm:ml-10 overflow-hidden rounded-xl">
        <img 
          src={movie.poster_url} 
          alt={`${movie.title} trending movie poster`}
          className="w-28 h-40 sm:w-36 sm:h-52 object-cover shadow-2xl transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          width="144"
          height="208"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-white text-sm font-medium line-clamp-2">{movie.title}</p>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-lg shadow-purple-500/20" />
      </div>
    </motion.div>
  )
}

export default TrendingCard
