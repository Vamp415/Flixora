import { motion } from 'framer-motion'

const Logo = ({ size = 'default' }) => {
  const sizes = {
    small: { icon: 32, text: 'text-xl' },
    default: { icon: 40, text: 'text-2xl' },
    large: { icon: 56, text: 'text-4xl' }
  }

  const { icon, text } = sizes[size] || sizes.default

  return (
    <motion.div 
      className="flex items-center gap-2 cursor-pointer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <svg 
        width={icon} 
        height={icon} 
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7"/>
            <stop offset="50%" stopColor="#6366f1"/>
            <stop offset="100%" stopColor="#3b82f6"/>
          </linearGradient>
          <linearGradient id="playGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e0e7ff"/>
          </linearGradient>
        </defs>
        <motion.rect 
          x="4" y="4" 
          width="56" height="56" 
          rx="14" 
          fill="url(#logoGradient)"
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 5 }}
        />
        <motion.polygon 
          points="26,20 26,44 46,32" 
          fill="url(#playGradient)"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
        />
      </svg>
      <span className={`font-bold ${text} bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent`}>
        Flixora
      </span>
    </motion.div>
  )
}

export default Logo
