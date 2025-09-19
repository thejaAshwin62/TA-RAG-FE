"use client"
import { motion } from "framer-motion"

const LoadingSkeleton = () => {
  const shimmer = {
    hidden: { opacity: 0.3 },
    visible: {
      opacity: 1,
      transition: {
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        duration: 1.5,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="mb-8">
          <motion.div
            variants={shimmer}
            initial="hidden"
            animate="visible"
            className="h-10 bg-slate-700/50 rounded-lg w-80 mb-2"
          />
          <motion.div
            variants={shimmer}
            initial="hidden"
            animate="visible"
            className="h-5 bg-slate-700/30 rounded w-60"
          />
        </div>

        {/* KPI Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              variants={shimmer}
              initial="hidden"
              animate="visible"
              className="h-32 bg-slate-700/30 rounded-2xl border border-white/10 backdrop-blur-xl"
            />
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              variants={shimmer}
              initial="hidden"
              animate="visible"
              className="h-96 bg-slate-700/30 rounded-2xl border border-white/10 backdrop-blur-xl"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              variants={shimmer}
              initial="hidden"
              animate="visible"
              className="h-96 bg-slate-700/30 rounded-2xl border border-white/10 backdrop-blur-xl"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LoadingSkeleton
