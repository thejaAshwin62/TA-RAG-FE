"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Trash2, Edit3, RotateCcw, ChevronDown, ChevronUp, Search } from "lucide-react"

const HistoryItem = ({ item, onDelete, onEdit, onRetry, onToggleExpand }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editQuery, setEditQuery] = useState(item.query)

  const handleSaveEdit = () => {
    if (editQuery.trim() && editQuery !== item.query) {
      onEdit(item.id, editQuery.trim())
    }
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditQuery(item.query)
    setIsEditing(false)
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return "Just now"
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`
    } else if (diffInHours < 48) {
      return "Yesterday"
    } else {
      return date.toLocaleDateString()
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      science: "text-blue-400",
      technology: "text-green-400",
      design: "text-purple-400",
      default: "text-gray-400",
    }
    return colors[category] || colors.default
  }

  return (
    <motion.div
      className="glass-card overflow-hidden"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      layout
    >
      <div className="p-6">
        {/* Main Content */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editQuery}
                  onChange={(e) => setEditQuery(e.target.value)}
                  className="glass-input w-full text-lg font-medium"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveEdit()
                    if (e.key === "Escape") handleCancelEdit()
                  }}
                />
                <div className="flex space-x-2">
                  <motion.button
                    onClick={handleSaveEdit}
                    className="glass-button px-4 py-1 text-sm text-green-400"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Save
                  </motion.button>
                  <motion.button
                    onClick={handleCancelEdit}
                    className="glass-button px-4 py-1 text-sm text-red-400"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-semibold text-white mb-2 truncate">{item.query}</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{formatDate(item.timestamp)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Search size={14} />
                    <span>{item.resultsCount} results</span>
                  </div>
                  <span className={`capitalize font-medium ${getCategoryColor(item.category)}`}>{item.category}</span>
                </div>
              </div>
            )}
          </div>

          {!isEditing && (
            <motion.button
              onClick={() => onToggleExpand(item.id)}
              className="ml-4 p-2 text-white/60 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {item.isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </motion.button>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {/* <motion.button
                onClick={() => onRetry(item.query)}
                className="flex items-center space-x-2 glass-button px-4 py-2 text-sm text-blue-400 hover:text-blue-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw size={16} />
                <span>Retry</span>
              </motion.button> */}

              <motion.button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 glass-button px-4 py-2 text-sm text-yellow-400 hover:text-yellow-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit3 size={16} />
                <span>Edit</span>
              </motion.button>

              <motion.button
                onClick={() => onDelete(item.id)}
                className="flex items-center space-x-2 glass-button px-4 py-2 text-sm text-red-400 hover:text-red-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </motion.button>
            </div>

            <div className="text-xs text-white/40">{new Date(item.timestamp).toLocaleString()}</div>
          </div>
        )}
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {item.isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-white/10"
          >
            <div className="p-6 bg-white/5">
              <h4 className="text-white font-medium mb-3">Search Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-white/60">Query:</span>
                  <p className="text-white mt-1">{item.query}</p>
                </div>
                <div>
                  <span className="text-white/60">Category:</span>
                  <p className={`mt-1 capitalize font-medium ${getCategoryColor(item.category)}`}>{item.category}</p>
                </div>
                <div>
                  <span className="text-white/60">Results Found:</span>
                  <p className="text-white mt-1">{item.resultsCount} results</p>
                </div>
                <div>
                  <span className="text-white/60">Search Date:</span>
                  <p className="text-white mt-1">{new Date(item.timestamp).toLocaleDateString()}</p>
                </div>
              </div>

              {/* <div className="mt-4 pt-4 border-t border-white/10">
                <motion.button
                  onClick={() => onRetry(item.query)}
                  className="glass-button px-6 py-2 font-medium text-purple-400 hover:text-purple-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Search Again
                </motion.button>
              </div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default HistoryItem
