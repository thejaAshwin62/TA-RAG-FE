"use client"
import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"

const ThemeToggle = ({ isDarkMode, setIsDarkMode }) => {
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <motion.div
      className="flex items-center space-x-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <Sun className={`${isDarkMode ? "text-white/40" : "text-yellow-400"} transition-colors`} size={20} />

      <motion.button
        onClick={toggleTheme}
        className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-300 ${
          isDarkMode ? "bg-purple-600" : "bg-yellow-400"
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center"
          animate={{
            x: isDarkMode ? 24 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        >
          {isDarkMode ? <Moon size={14} className="text-purple-600" /> : <Sun size={14} className="text-yellow-600" />}
        </motion.div>
      </motion.button>

      <Moon className={`${isDarkMode ? "text-purple-400" : "text-white/40"} transition-colors`} size={20} />
    </motion.div>
  )
}

export default ThemeToggle
