"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Search, X } from "lucide-react"

const SearchInput = ({ value, onChange, onSearch, placeholder }) => {
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) {
      onSearch(value)
    }
  }

  const handleClear = () => {
    onChange("")
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="relative max-w-2xl mx-auto"
      initial={{ scale: 0.95 }}
      animate={{ scale: isFocused ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        <motion.div
          className={`glass-card p-1 transition-all duration-300 ${isFocused ? "inverted-border shadow-2xl" : ""}`}
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-center">
            <Search className="text-white/60 ml-4" size={20} />
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              className="flex-1 bg-transparent border-none outline-none px-4 py-4 text-white placeholder-white/50 text-lg focus-outline"
            />
            {value && (
              <motion.button
                type="button"
                onClick={handleClear}
                className="p-2 mr-2 text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
              >
                <X size={18} />
              </motion.button>
            )}
            <motion.button
              type="submit"
              className="glass-button mr-2 px-6 py-2 font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!value.trim()}
            >
              Search
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.form>
  )
}

export default SearchInput
