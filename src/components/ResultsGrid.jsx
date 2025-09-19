"use client"
import { motion } from "framer-motion"
import ResultCard from "./ResultCard.jsx"

const ResultsGrid = ({ results }) => {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {results.map((result, index) => (
        <motion.div
          key={result.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <ResultCard result={result} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default ResultsGrid
