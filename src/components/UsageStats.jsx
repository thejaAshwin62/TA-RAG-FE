"use client"
import { motion } from "framer-motion"
import { TrendingUp, Search, Bookmark, Award, Target } from "lucide-react"

const UsageStats = ({ stats }) => {
  const statCards = [
    {
      icon: Search,
      label: "Total Searches",
      value: stats.totalSearches,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
    },
    {
      icon: Bookmark,
      label: "Saved Results",
      value: stats.savedResults,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
    },
    {
      icon: Target,
      label: "Categories Explored",
      value: stats.categoriesExplored,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
    },
    {
      icon: Award,
      label: "Search Streak",
      value: `${stats.streak} days`,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
    },
  ]

  const achievements = [
    { title: "First Search", description: "Completed your first search", unlocked: true },
    { title: "Explorer", description: "Searched in 5 different categories", unlocked: true },
    { title: "Bookworm", description: "Saved 50 results", unlocked: true },
    { title: "Streak Master", description: "Maintained a 7-day search streak", unlocked: true },
    { title: "Knowledge Seeker", description: "Performed 100 searches", unlocked: true },
    { title: "Category Master", description: "Explored all available categories", unlocked: false },
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="glass-card p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${stat.bgColor} mb-4`}>
              <stat.icon className={stat.color} size={24} />
            </div>
            <motion.div
              className={`text-3xl font-bold ${stat.color} mb-2`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
            >
              {stat.value}
            </motion.div>
            <div className="text-white/70 text-sm font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Usage Overview */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <TrendingUp className="text-purple-400" size={24} />
            <span>Usage Overview</span>
          </h3>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/70">Average Session Time</span>
              <span className="text-white font-medium">{stats.averageSessionTime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">Favorite Category</span>
              <span className="text-purple-400 font-medium">{stats.favoriteCategory}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">Member Since</span>
              <span className="text-white font-medium">{new Date(stats.joinDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">Current Streak</span>
              <span className="text-yellow-400 font-medium">{stats.streak} days</span>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <Award className="text-yellow-400" size={24} />
            <span>Achievements</span>
          </h3>

          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  achievement.unlocked ? "bg-white/10" : "bg-white/5 opacity-60"
                }`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    achievement.unlocked ? "bg-yellow-400/20 text-yellow-400" : "bg-white/10 text-white/40"
                  }`}
                >
                  <Award size={16} />
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${achievement.unlocked ? "text-white" : "text-white/60"}`}>
                    {achievement.title}
                  </div>
                  <div className="text-white/50 text-sm">{achievement.description}</div>
                </div>
                {achievement.unlocked && (
                  <motion.div
                    className="text-green-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                  >
                    ✓
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default UsageStats
