import { useState } from 'react'
import { motion } from 'framer-motion'

const Search = ({ searchTerm, setSearchTerm }) => {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.div 
      className={`relative w-full max-w-2xl mx-auto transition-all duration-300 ${
        isFocused ? 'scale-[1.02]' : 'scale-100'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`relative flex items-center bg-white/5 backdrop-blur-xl border rounded-2xl transition-all duration-300 ${
        isFocused 
          ? 'border-purple-500/50 shadow-lg shadow-purple-500/10' 
          : 'border-white/10 hover:border-white/20'
      }`}>
        {/* Search Icon */}
        <div className="pl-5">
          <motion.svg 
            className={`w-5 h-5 transition-colors duration-300 ${
              isFocused ? 'text-purple-400' : 'text-gray-400'
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            animate={{ rotate: isFocused ? 360 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </motion.svg>
        </div>

        {/* Input */}
        <input
          type="search"
          id="movie-search"
          name="search"
          placeholder="Search for movies, shows, actors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full bg-transparent py-4 px-4 text-white placeholder-gray-500 outline-none text-base sm:text-lg"
          aria-label="Search for movies, shows, and actors"
          autoComplete="off"
        />

        {/* Clear Button */}
        {searchTerm && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setSearchTerm('')}
            className="pr-5 text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        )}

        {/* Search Button */}
        <motion.button
          className="hidden sm:flex items-center gap-2 m-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Search
        </motion.button>
      </div>

      {/* Quick Suggestions */}
      <motion.div 
        className="flex flex-wrap justify-center gap-2 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-gray-500 text-sm">Popular:</span>
        {['Action', 'Comedy', 'Sci-Fi', 'Drama'].map((genre) => (
          <motion.button
            key={genre}
            onClick={() => setSearchTerm(genre)}
            className="px-3 py-1 text-sm text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {genre}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Search
