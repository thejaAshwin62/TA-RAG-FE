"use client"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"

const StatsCard = ({ title, value, icon, trend, color = "blue" }) => {
  const isPositive = trend?.startsWith("+")

  const colorClasses = {
    blue: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    green: "from-green-500/20 to-emerald-500/20 border-green-500/30",
    red: "from-red-500/20 to-pink-500/20 border-red-500/30",
    purple: "from-purple-500/20 to-violet-500/20 border-purple-500/30",
  }

  const iconColorClasses = {
    blue: "text-blue-400",
    green: "text-green-400",
    red: "text-red-400",
    purple: "text-purple-400",
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${colorClasses[color]} 
                  backdrop-blur-xl border border-white/10 p-6 group cursor-pointer`}
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl bg-white/10 ${iconColorClasses[color]}`}>{icon}</div>
          {trend && (
            <div
              className={`flex items-center gap-1 text-sm font-medium ${
                isPositive ? "text-green-400" : "text-red-400"
              }`}
            >
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {trend}
            </div>
          )}
        </div>

        <div>
          <motion.h3
            className="text-3xl font-bold text-white mb-1"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            {typeof value === "number" ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                {value.toLocaleString()}
              </motion.span>
            ) : (
              value
            )}
          </motion.h3>
          <p className="text-slate-300 text-sm font-medium">{title}</p>
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} blur-xl`} />
      </div>
    </motion.div>
  )
}

export default StatsCard
