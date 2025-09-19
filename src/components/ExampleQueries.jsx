"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Play, Copy, Check } from "lucide-react"

const ExampleQueries = () => {
  const [typingQuery, setTypingQuery] = useState("")
  const [currentQueryIndex, setCurrentQueryIndex] = useState(0)
  const [copiedQuery, setCopiedQuery] = useState(null)

  const exampleQueries = [
    {
      category: "Science",
      queries: [
        "How does quantum entanglement work?",
        "What are the latest discoveries in neuroscience?",
        "Explain the theory of relativity in simple terms",
        "How do black holes form and evolve?",
      ],
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
    },
    {
      category: "Technology",
      queries: [
        "What is machine learning and how does it work?",
        "Explain blockchain technology and its applications",
        "How do neural networks process information?",
        "What are the benefits of cloud computing?",
      ],
      color: "text-green-400",
      bgColor: "bg-green-400/10",
    },
    {
      category: "Design",
      queries: [
        "What are the principles of good UX design?",
        "How to create accessible web interfaces?",
        "What makes a logo memorable and effective?",
        "Explain the psychology of color in design",
      ],
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
    },
    {
      category: "Innovation",
      queries: [
        "What are the latest trends in renewable energy?",
        "How is AI transforming healthcare?",
        "What innovations are shaping the future of transportation?",
        "How do startups disrupt traditional industries?",
      ],
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
    },
  ]

  const allQueries = exampleQueries.flatMap((category) => category.queries)

  // Typing animation effect
  useEffect(() => {
    const currentQuery = allQueries[currentQueryIndex]
    let charIndex = 0

    const typeInterval = setInterval(() => {
      if (charIndex <= currentQuery.length) {
        setTypingQuery(currentQuery.slice(0, charIndex))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          setCurrentQueryIndex((prev) => (prev + 1) % allQueries.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentQueryIndex])

  const handleCopyQuery = async (query) => {
    try {
      await navigator.clipboard.writeText(query)
      setCopiedQuery(query)
      setTimeout(() => setCopiedQuery(null), 2000)
    } catch (err) {
      console.error("Failed to copy query:", err)
    }
  }

  const handleTryQuery = (query) => {
    console.log("Trying query:", query)
    // In a real app, this would navigate to search with the query
  }

  return (
    <div className="space-y-8">
      {/* Typing Demo */}
      <motion.div
        className="glass-card p-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold text-white mb-6">Try These Example Searches</h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="glass-card p-4 bg-white/5">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse" />
              <div className="text-lg text-white font-mono">
                {typingQuery}
                <motion.span
                  className="inline-block w-0.5 h-6 bg-purple-400 ml-1"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>
            </div>
          </div>
        </div>
        <p className="text-white/60 mt-4">Watch as we demonstrate different types of queries you can try</p>
      </motion.div>

      {/* Query Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {exampleQueries.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + categoryIndex * 0.1 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className={`w-3 h-3 rounded-full ${category.color.replace("text-", "bg-")}`} />
              <h3 className={`text-xl font-semibold ${category.color}`}>{category.category}</h3>
            </div>

            <div className="space-y-3">
              {category.queries.map((query, queryIndex) => (
                <motion.div
                  key={queryIndex}
                  className={`p-4 rounded-lg ${category.bgColor} border border-white/10 group hover:border-white/20 transition-all`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + categoryIndex * 0.1 + queryIndex * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-white/90 flex-1 pr-4">{query}</p>
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.button
                        onClick={() => handleCopyQuery(query)}
                        className="p-2 text-white/60 hover:text-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Copy query"
                      >
                        {copiedQuery === query ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                      </motion.button>
                      <motion.button
                        onClick={() => handleTryQuery(query)}
                        className={`p-2 ${category.color} hover:opacity-80 transition-opacity`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Try this query"
                      >
                        <Play size={16} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tips Section */}
      <motion.div
        className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="text-xl font-semibold text-white mb-4">Search Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-purple-400 font-medium mb-2">Be Specific</h4>
            <p className="text-white/70 text-sm">
              Use specific terms and phrases to get more relevant results. Instead of "AI", try "machine learning
              applications in healthcare".
            </p>
          </div>
          <div>
            <h4 className="text-purple-400 font-medium mb-2">Use Categories</h4>
            <p className="text-white/70 text-sm">
              Filter your searches by category to narrow down results and find exactly what you're looking for.
            </p>
          </div>
          <div>
            <h4 className="text-purple-400 font-medium mb-2">Ask Questions</h4>
            <p className="text-white/70 text-sm">
              Frame your searches as questions for more comprehensive answers. "How does X work?" often yields better
              results.
            </p>
          </div>
          <div>
            <h4 className="text-purple-400 font-medium mb-2">Save Favorites</h4>
            <p className="text-white/70 text-sm">
              Use the bookmark feature to save interesting results for later reference and build your knowledge base.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ExampleQueries
