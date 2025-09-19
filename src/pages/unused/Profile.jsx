"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { User, Settings, BarChart3 } from "lucide-react"
import UsageStats from "../components/UsageStats.jsx"
import SettingsPanel from "../components/SettingsPanel.jsx"

const Profile = () => {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [searchSuggestions, setSearchSuggestions] = useState(true)
  const [activeTab, setActiveTab] = useState("profile")

  const [userStats] = useState({
    totalSearches: 247,
    savedResults: 89,
    categoriesExplored: 12,
    averageSessionTime: "8m 32s",
    favoriteCategory: "Science",
    joinDate: "2023-12-01",
    streak: 15,
  })

  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    bio: "Curious explorer of knowledge, passionate about science and technology.",
    preferences: {
      resultsPerPage: 10,
      defaultCategory: "all",
      language: "en",
    },
  })

  const handleProfileUpdate = (field, value) => {
    setUserProfile((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePreferenceUpdate = (field, value) => {
    setUserProfile((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value,
      },
    }))
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "stats", label: "Statistics", icon: BarChart3 },
  ]

  return (
    <motion.div
      className="min-h-screen pt-24 pb-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <User className="text-purple-400" size={32} />
            <h1 className="text-4xl font-bold text-white">Profile & Settings</h1>
          </div>
          <p className="text-white/70 text-lg">Customize your experience and track your exploration journey.</p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          className="glass-card p-2 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex space-x-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <motion.button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === id
                    ? "bg-white/20 text-white border border-white/30"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={18} />
                <span>{label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <div className="lg:col-span-1">
                <motion.div
                  className="glass-card p-6 text-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="relative inline-block mb-6">
                    <motion.img
                      src={userProfile.avatar}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-4 border-white/20"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-slate-900 flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2">{userProfile.name}</h2>
                  <p className="text-white/60 mb-4">{userProfile.email}</p>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">{userProfile.bio}</p>

                  <motion.button
                    className="glass-button px-6 py-2 font-medium w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Edit Profile
                  </motion.button>
                </motion.div>
              </div>

              {/* Profile Details */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {/* Basic Information */}
                  <motion.div
                    className="glass-card p-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Full Name</label>
                        <input
                          type="text"
                          value={userProfile.name}
                          onChange={(e) => handleProfileUpdate("name", e.target.value)}
                          className="glass-input w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Email</label>
                        <input
                          type="email"
                          value={userProfile.email}
                          onChange={(e) => handleProfileUpdate("email", e.target.value)}
                          className="glass-input w-full"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-white/70 text-sm font-medium mb-2">Bio</label>
                      <textarea
                        value={userProfile.bio}
                        onChange={(e) => handleProfileUpdate("bio", e.target.value)}
                        rows={3}
                        className="glass-input w-full resize-none"
                      />
                    </div>
                  </motion.div>

                  {/* Preferences */}
                  <motion.div
                    className="glass-card p-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4">Search Preferences</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Results per Page</label>
                        <select
                          value={userProfile.preferences.resultsPerPage}
                          onChange={(e) => handlePreferenceUpdate("resultsPerPage", Number.parseInt(e.target.value))}
                          className="glass-input w-full"
                        >
                          <option value={5}>5 results</option>
                          <option value={10}>10 results</option>
                          <option value={20}>20 results</option>
                          <option value={50}>50 results</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Default Category</label>
                        <select
                          value={userProfile.preferences.defaultCategory}
                          onChange={(e) => handlePreferenceUpdate("defaultCategory", e.target.value)}
                          className="glass-input w-full"
                        >
                          <option value="all">All Categories</option>
                          <option value="science">Science</option>
                          <option value="technology">Technology</option>
                          <option value="design">Design</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <SettingsPanel
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              notifications={notifications}
              setNotifications={setNotifications}
              autoSave={autoSave}
              setAutoSave={setAutoSave}
              searchSuggestions={searchSuggestions}
              setSearchSuggestions={setSearchSuggestions}
            />
          )}

          {activeTab === "stats" && <UsageStats stats={userStats} />}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Profile
