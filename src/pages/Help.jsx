"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HelpCircle, Lightbulb, MessageCircle } from "lucide-react"
import ExampleQueries from "../components/ExampleQueries.jsx"
import FAQSection from "../components/FAQSection.jsx"
import FeedbackButton from "../components/FeedbackButton.jsx"

const Help = () => {
  const [activeSection, setActiveSection] = useState("examples")

  const sections = [
    { id: "examples", label: "Example Queries", icon: Lightbulb },
    { id: "faq", label: "FAQ", icon: HelpCircle },
    { id: "feedback", label: "Feedback", icon: MessageCircle },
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
            <HelpCircle className="text-purple-400" size={32} />
            <h1 className="text-4xl font-bold text-white">Help & Guide</h1>
          </div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Learn how to make the most of your search experience with examples, tips, and answers to common questions.
          </p>
        </motion.div>

        {/* Section Navigation */}
        <motion.div
          className="glass-card p-2 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex space-x-2">
            {sections.map(({ id, label, icon: Icon }) => (
              <motion.button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeSection === id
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

        {/* Section Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeSection === "examples" && <ExampleQueries />}
            {activeSection === "faq" && <FAQSection />}
            {activeSection === "feedback" && (
              <div className="text-center py-16">
                <motion.div
                  className="glass-card p-8 max-w-2xl mx-auto"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <MessageCircle className="text-purple-400 mx-auto mb-6" size={64} />
                  <h2 className="text-2xl font-bold text-white mb-4">We Value Your Feedback</h2>
                  <p className="text-white/70 mb-8 leading-relaxed">
                    Help us improve your search experience by sharing your thoughts, suggestions, or reporting any
                    issues you encounter.
                  </p>
                  <FeedbackButton />
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default Help
