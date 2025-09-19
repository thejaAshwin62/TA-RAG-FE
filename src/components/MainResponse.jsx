"use client";
import { motion } from "framer-motion";
import { Sparkles, Quote, Lightbulb, CheckCircle } from "lucide-react";

const MainResponse = ({ response, query, categories, sources }) => {
  return (
    <motion.div
      className="mb-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Query Echo */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full">
          <Lightbulb className="text-yellow-400" size={18} />
          <span className="text-white/70 text-sm">You asked:</span>
          <span className="text-white font-medium">"{query}"</span>
        </div>
      </motion.div>

      {/* Main Response */}
      <motion.div
        className="relative"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-blue-500/10 rounded-3xl blur-xl"></div>

        {/* Content Container */}
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 z-10">
          {/* Quote Icon */}
          <motion.div
            className="flex justify-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          >
            <div className="p-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full">
              <Quote className="text-white" size={24} />
            </div>
          </motion.div>

          {/* Response Text */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-lg md:text-xl text-white leading-relaxed font-light">
              {response}
            </p>
          </motion.div>

          {/* Categories and Sources Info */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {categories && categories.length > 0 && (
              <div className="flex items-center space-x-2 px-4 py-2 bg-purple-400/20 rounded-full">
                <CheckCircle className="text-purple-300" size={16} />
                <span className="text-purple-200 text-sm capitalize">
                  {categories[0]}
                </span>
              </div>
            )}

            {sources && sources.length > 0 && (
              <div className="flex items-center space-x-2 px-4 py-2 bg-blue-400/20 rounded-full">
                <Sparkles className="text-blue-300" size={16} />
                <span className="text-blue-200 text-sm">
                  {sources.length} Sources
                </span>
              </div>
            )}
          </motion.div>
        </div>

        {/* Animated Border - Behind content */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-50 -z-10"
          style={{
            background:
              "linear-gradient(45deg, rgba(147, 51, 234, 0.3), rgba(236, 72, 153, 0.3), rgba(59, 130, 246, 0.3))",
            backgroundSize: "300% 300%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default MainResponse;
