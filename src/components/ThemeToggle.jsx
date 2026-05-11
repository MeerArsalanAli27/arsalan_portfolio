import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed top-8 right-8 z-[150] w-12 h-12 rounded-full flex items-center justify-center bg-background border border-white/10 shadow-xl overflow-hidden group hover:border-accent transition-colors duration-300"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      aria-label="Toggle Theme"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Sun Icon */}
        <motion.div
          animate={{
            y: theme === 'dark' ? 40 : 0,
            opacity: theme === 'dark' ? 0 : 1,
            rotate: theme === 'dark' ? 90 : 0
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="absolute text-accent text-xl"
        >
          ☀️
        </motion.div>
        
        {/* Moon Icon */}
        <motion.div
          animate={{
            y: theme === 'light' ? -40 : 0,
            opacity: theme === 'light' ? 0 : 1,
            rotate: theme === 'light' ? -90 : 0
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="absolute text-accent text-xl"
        >
          🌙
        </motion.div>
      </div>

      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.button>
  );
}
