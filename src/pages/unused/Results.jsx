"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Filter, Grid, List, ChevronDown } from "lucide-react"
import SearchInput from "../components/SearchInput.jsx"
import ResultCard from "../components/ResultCard.jsx"
import DetailedResultCard from "../components/DetailedResultCard.jsx"
import LoadingState from "../components/LoadingState.jsx"
import Pagination from "../components/Pagination.jsx"

const Results = () => {
  const [query, setQuery] = useState("quantum physics")
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState("grid") // 'grid' or 'list'
  const [sortBy, setSortBy] = useState("relevance")
  const [filterBy, setFilterBy] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(5)

  // Mock data for results
  const mockResults = [
    {
      id: 1,
      title: "Quantum Entanglement Explained",
      description:
        "A deep dive into the mysterious phenomenon of quantum entanglement, exploring how particles can be instantaneously connected across vast distances. This comprehensive guide covers the theoretical foundations, experimental evidence, and potential applications in quantum computing and communication.",
      category: "science",
      image: "https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=600",
      likes: 142,
      isLiked: false,
      author: "Dr. Sarah Chen",
      publishDate: "2024-01-15",
      readTime: "8 min read",
      tags: ["quantum", "physics", "entanglement"],
    },
    {
      id: 2,
      title: "Quantum Computing Revolution",
      description:
        "Exploring the cutting-edge world of quantum computers and their potential to solve complex problems that are impossible for classical computers. From quantum algorithms to real-world applications in cryptography, drug discovery, and artificial intelligence.",
      category: "technology",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600",
      likes: 89,
      isLiked: true,
      author: "Prof. Michael Rodriguez",
      publishDate: "2024-01-12",
      readTime: "12 min read",
      tags: ["quantum", "computing", "technology"],
    },
    {
      id: 3,
      title: "The Quantum World of Particles",
      description:
        "Journey into the subatomic realm where particles behave in ways that defy our everyday understanding. Learn about wave-particle duality, superposition, and the fundamental principles that govern the quantum universe.",
      category: "science",
      image: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=600",
      likes: 67,
      isLiked: false,
      author: "Dr. Emily Watson",
      publishDate: "2024-01-10",
      readTime: "6 min read",
      tags: ["quantum", "particles", "physics"],
    },
    {
      id: 4,
      title: "Quantum Mechanics in Daily Life",
      description:
        "Discover how quantum mechanics affects our everyday world, from the technology in our smartphones to the chemical reactions in our bodies. This accessible guide bridges the gap between complex theory and practical applications.",
      category: "science",
      image: "https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=600",
      likes: 234,
      isLiked: false,
      author: "Dr. James Liu",
      publishDate: "2024-01-08",
      readTime: "10 min read",
      tags: ["quantum", "daily-life", "applications"],
    },
  ]

  useEffect(() => {
    handleSearch(query)
  }, [])

  const handleSearch = async (searchQuery) => {
    setIsLoading(true)
    setCurrentPage(1)

    // Simulate API call
    setTimeout(() => {
      setResults(mockResults)
      setIsLoading(false)
    }, 1000)
  }

  const handleSort = (sortOption) => {
    setSortBy(sortOption)
    const sortedResults = [...results].sort((a, b) => {
      switch (sortOption) {
        case "likes":
          return b.likes - a.likes
        case "date":
          return new Date(b.publishDate) - new Date(a.publishDate)
        case "relevance":
        default:
          return 0
      }
    })
    setResults(sortedResults)
  }

  const handleFilter = (filterOption) => {
    setFilterBy(filterOption)
    // In a real app, this would trigger a new search with filters
  }

  return (
    <motion.div
      className="min-h-screen pt-24 pb-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Search Header */}
        <motion.div
          className="mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <SearchInput value={query} onChange={setQuery} onSearch={handleSearch} placeholder="Search for anything..." />
        </motion.div>

        {/* Results Header with Controls */}
        <motion.div
          className="glass-card p-6 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-white">Results for "{query}"</h2>
              <span className="text-white/60 text-sm">{results.length} results found</span>
            </div>

            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid" ? "bg-white/20 text-white" : "text-white/60 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Grid size={18} />
                </motion.button>
                <motion.button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list" ? "bg-white/20 text-white" : "text-white/60 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <List size={18} />
                </motion.button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                  className="glass-input pr-8 appearance-none cursor-pointer"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="date">Sort by Date</option>
                  <option value="likes">Sort by Popularity</option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 pointer-events-none"
                  size={16}
                />
              </div>

              {/* Filter Dropdown */}
              <div className="relative">
                <select
                  value={filterBy}
                  onChange={(e) => handleFilter(e.target.value)}
                  className="glass-input pr-8 appearance-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="science">Science</option>
                  <option value="technology">Technology</option>
                  <option value="design">Design</option>
                </select>
                <Filter
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 pointer-events-none"
                  size={16}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Content */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingState key="loading" />
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {results.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ResultCard result={result} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6 mb-8">
                  {results.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <DetailedResultCard result={result} />
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default Results
