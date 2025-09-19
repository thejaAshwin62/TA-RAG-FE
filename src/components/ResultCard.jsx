"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Share2, Bookmark, ExternalLink } from "lucide-react";

const ResultCard = ({ result }) => {
  const [isLiked, setIsLiked] = useState(result.isLiked);
  const [likes, setLikes] = useState(result.likes);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = () => {
    // Simulate share functionality
    console.log("Sharing:", result.title);
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Pure SVG Masked Image - Floating */}
      <div className="relative h-96 w-80 marker:md:h-64 md:w-full ">
        <motion.img
          src={result.image}
          alt={result.title}
          className="w-full h-full object-cover layoutup-mask"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent layoutup-mask" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="glass-button text-xs px-3 py-1 capitalize">
            {result.category}
          </span>
        </div>

        {/* External Link */}
        <motion.div
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <button className="glass-button p-2">
            <ExternalLink size={16} />
          </button>
        </motion.div>

        {/* Content Overlay on Image */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10 ">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 drop-shadow-lg">
            {result.title}
          </h3>
          <p className="text-white/90 text-sm leading-relaxed mb-3 line-clamp-2 drop-shadow-md">
            {result.description}
          </p>

          {/* Context Source Badge */}
          {result.isContextSource && (
            <div className="mb-2.5 p-2 w-1/2 bg-blue-400/20 backdrop-blur-sm rounded-lg border border-blue-400/30">
              <p className="text-blue-200 text-xs">📄 Context Source</p>
            </div>
          )}

          {/* Error Badge */}
          {result.isError && (
            <div className="mb-3 p-2  bg-red-400/20 backdrop-blur-sm rounded-lg border border-red-400/30">
              <p className="text-red-200 text-xs">⚠️ Connection Error</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.button
                onClick={handleLike}
                className={`flex items-center space-x-1 transition-colors backdrop-blur-sm rounded-full px-2 py-1 ${
                  isLiked
                    ? "text-red-400 bg-red-400/20"
                    : "text-white/80 hover:text-red-400 bg-white/20"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                <span className="text-sm font-medium">{likes}</span>
              </motion.button>

              <motion.button
                onClick={handleShare}
                className="text-white/80 hover:text-blue-400 transition-colors backdrop-blur-sm rounded-full p-2 bg-white/20"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Share2 size={16} />
              </motion.button>

              <motion.button
                onClick={handleBookmark}
                className={`transition-colors backdrop-blur-sm rounded-full p-2 ${
                  isBookmarked
                    ? "text-yellow-400 bg-yellow-400/20"
                    : "text-white/80 hover:text-yellow-400 bg-white/20"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Bookmark
                  size={16}
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
