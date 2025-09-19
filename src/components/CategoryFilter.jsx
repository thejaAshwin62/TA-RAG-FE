"use client"
import { motion } from "framer-motion"
import { Filter, Globe, Cpu, Palette, BookOpen, Zap } from "lucide-react"

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: "all", label: "All", icon: Globe },
    { id: "technology", label: "Technology", icon: Cpu },
    { id: "design", label: "Design", icon: Palette },
    { id: "science", label: "Science", icon: BookOpen },
    { id: "innovation", label: "Innovation", icon: Zap },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        className="flex items-center justify-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Filter className="text-white/60 mr-2" size={18} />
        <span className="text-white/80 font-medium">Filter by category</span>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(({ id, label, icon: Icon }, index) => (
          <motion.button
            key={id}
            onClick={() => onCategoryChange(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
              selectedCategory === id
                ? "bg-white/20 text-white border border-white/30"
                : "bg-white/10 text-white/70 hover:text-white hover:bg-white/15 border border-white/10"
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Icon size={16} />
            <span className="font-medium">{label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter
