"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  Bookmark,
  ExternalLink,
  Clock,
  User,
  Tag,
} from "lucide-react";

const DetailedResultCard = ({ result }) => {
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
    console.log("Sharing:", result.title);
  };

  return (
    <motion.div
      className="relative group"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col md:flex-row">
        {/* Pure SVG Masked Image - Floating */}
        <div className="relative w-full md:w-80 h-64 md:h-auto">
          <motion.img
            src={result.image}
            alt={result.title}
            className="w-full h-full object-cover layoutup-mask"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 layoutup-mask" />

          {/* Category Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="glass-button text-xs px-3 py-1 capitalize">
              {result.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                {result.title}
              </h3>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/60 mb-3">
                <div className="flex items-center space-x-1">
                  <User size={14} />
                  <span>{result.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{result.readTime}</span>
                </div>
                <span>{new Date(result.publishDate).toLocaleDateString()}</span>
              </div>
            </div>

            <motion.button
              className="glass-button p-2 ml-4"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink size={18} />
            </motion.button>
          </div>

          <p className="text-white/80 leading-relaxed mb-4 line-clamp-3">
            {result.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {result.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center space-x-1 bg-white/10 text-white/70 px-2 py-1 rounded-md text-xs"
              >
                <Tag size={12} />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={handleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  isLiked ? "text-red-400" : "text-white/60 hover:text-red-400"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                <span className="font-medium">{likes}</span>
              </motion.button>

              <motion.button
                onClick={handleShare}
                className="flex items-center space-x-2 text-white/60 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 size={20} />
                <span className="font-medium">Share</span>
              </motion.button>

              <motion.button
                onClick={handleBookmark}
                className={`flex items-center space-x-2 transition-colors ${
                  isBookmarked
                    ? "text-yellow-400"
                    : "text-white/60 hover:text-yellow-400"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bookmark
                  size={20}
                  fill={isBookmarked ? "currentColor" : "none"}
                />
                <span className="font-medium">Save</span>
              </motion.button>
            </div>

            <motion.button
              className="glass-button px-6 py-2 font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Read More
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailedResultCard;
