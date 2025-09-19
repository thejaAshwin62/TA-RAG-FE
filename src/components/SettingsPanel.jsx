"use client"
import { motion } from "framer-motion"
import { Bell, Shield, Palette, Download, Trash2, RefreshCw } from "lucide-react"
import ThemeToggle from "./ThemeToggle.jsx"

const SettingsPanel = ({
  isDarkMode,
  setIsDarkMode,
  notifications,
  setNotifications,
  autoSave,
  setAutoSave,
  searchSuggestions,
  setSearchSuggestions,
}) => {
  const handleExportData = () => {
    console.log("Exporting user data...")
    // Simulate data export
  }

  const handleClearCache = () => {
    console.log("Clearing cache...")
    // Simulate cache clearing
  }

  const handleResetSettings = () => {
    console.log("Resetting settings...")
    // Simulate settings reset
  }

  const settingSections = [
    {
      title: "Appearance",
      icon: Palette,
      settings: [
        {
          id: "theme",
          label: "Dark Mode",
          description: "Toggle between light and dark themes",
          component: <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />,
        },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      settings: [
        {
          id: "notifications",
          label: "Enable Notifications",
          description: "Receive updates about new features and search results",
          component: (
            <motion.button
              onClick={() => setNotifications(!notifications)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                notifications ? "bg-green-500" : "bg-white/20"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-lg"
                animate={{ x: notifications ? 26 : 2, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
          ),
        },
      ],
    },
    {
      title: "Search & Privacy",
      icon: Shield,
      settings: [
        {
          id: "autoSave",
          label: "Auto-save Search History",
          description: "Automatically save your searches for future reference",
          component: (
            <motion.button
              onClick={() => setAutoSave(!autoSave)}
              className={`relative w-12 h-6 rounded-full transition-colors ${autoSave ? "bg-blue-500" : "bg-white/20"}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-lg"
                animate={{ x: autoSave ? 26 : 2, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
          ),
        },
        {
          id: "suggestions",
          label: "Search Suggestions",
          description: "Show suggested searches based on your history",
          component: (
            <motion.button
              onClick={() => setSearchSuggestions(!searchSuggestions)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                searchSuggestions ? "bg-purple-500" : "bg-white/20"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-5 h-5 bg-white rounded-full shadow-lg"
                animate={{ x: searchSuggestions ? 26 : 2, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
          ),
        },
      ],
    },
  ]

  return (
    <div className="space-y-8">
      {/* Settings Sections */}
      {settingSections.map((section, sectionIndex) => (
        <motion.div
          key={section.title}
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: sectionIndex * 0.1 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <section.icon className="text-purple-400" size={24} />
            <span>{section.title}</span>
          </h3>

          <div className="space-y-6">
            {section.settings.map((setting, settingIndex) => (
              <motion.div
                key={setting.id}
                className="flex items-center justify-between py-4 border-b border-white/10 last:border-b-0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sectionIndex * 0.1 + settingIndex * 0.05 }}
              >
                <div className="flex-1">
                  <div className="text-white font-medium mb-1">{setting.label}</div>
                  <div className="text-white/60 text-sm">{setting.description}</div>
                </div>
                <div className="ml-6">{setting.component}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Data Management */}
      <motion.div
        className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-semibold text-white mb-6">Data Management</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            onClick={handleExportData}
            className="flex items-center justify-center space-x-2 glass-button p-4 text-blue-400 hover:text-blue-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={20} />
            <span>Export Data</span>
          </motion.button>

          <motion.button
            onClick={handleClearCache}
            className="flex items-center justify-center space-x-2 glass-button p-4 text-yellow-400 hover:text-yellow-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw size={20} />
            <span>Clear Cache</span>
          </motion.button>

          <motion.button
            onClick={handleResetSettings}
            className="flex items-center justify-center space-x-2 glass-button p-4 text-red-400 hover:text-red-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 size={20} />
            <span>Reset Settings</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default SettingsPanel
