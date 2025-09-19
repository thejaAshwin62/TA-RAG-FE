"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, AlertCircle, RefreshCw } from "lucide-react";
import HistoryItem from "../components/HistoryItem.jsx";
import customFetch from "../utils/customFetch.js";

const History = () => {
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [filterQuery, setFilterQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Fetch history data from backend using customFetch
  const fetchHistory = async (page = 1, limit = itemsPerPage) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder,
      });

      if (filterQuery) params.append("query", filterQuery);
      if (selectedCategory !== "all") params.append("status", selectedCategory);

      const response = await customFetch.get(`/history?${params}`);
      const data = response.data;

      if (data.success) {
        // Transform backend data to match frontend format
        const transformedHistory = data.data.histories.map((item) => ({
          id: item._id,
          query: item.query,
          timestamp: item.createdAt,
          resultsCount: item.contextSources?.length || 0,
          category: item.categoriesFound?.[0] || "general",
          status: item.status,
          response: item.response,
          contextSources: item.contextSources || [],
          categoriesFound: item.categoriesFound || [],
          responseTime: item.responseTime,
          isExpanded: false,
        }));

        setSearchHistory(transformedHistory);
        setPagination(data.data.pagination);
      } else {
        setError(data.message || "Failed to fetch history");
      }
    } catch (err) {
      setError(
        "Failed to connect to backend. Make sure your Node.js server is running on http://localhost:5000"
      );
      console.error("History fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await customFetch.get("/history/stats");
      const data = response.data;

      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  // Load data on component mount and when filters change
  useEffect(() => {
    fetchHistory(currentPage);
    fetchStats();
  }, [currentPage, sortBy, sortOrder]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchHistory(1);
      } else {
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [filterQuery, selectedCategory]);

  const handleDeleteItem = async (id) => {
    try {
      const response = await customFetch.delete(`/history/${id}`);

      if (response.status === 200 || response.status === 204) {
        setSearchHistory(searchHistory.filter((item) => item.id !== id));
        fetchStats(); // Refresh stats
      } else {
        setError("Failed to delete item");
      }
    } catch (err) {
      setError("Failed to delete item");
      console.error("Delete error:", err);
    }
  };

  const handleEditItem = async (id, newQuery) => {
    try {
      const response = await customFetch.put(`/history/${id}`, {
        query: newQuery,
      });

      if (response.status === 200) {
        setSearchHistory(
          searchHistory.map((item) =>
            item.id === id
              ? {
                  ...item,
                  query: newQuery,
                  timestamp: new Date().toISOString(),
                }
              : item
          )
        );
      } else {
        setError("Failed to update item");
      }
    } catch (err) {
      setError("Failed to update item");
      console.error("Edit error:", err);
    }
  };

  const handleRetrySearch = (query) => {
    console.log("Retrying search for:", query);
    // Navigate to home page with the query
    window.location.href = `/?query=${encodeURIComponent(query)}`;
  };

  const handleToggleExpand = (id) => {
    setSearchHistory(
      searchHistory.map((item) =>
        item.id === id ? { ...item, isExpanded: !item.isExpanded } : item
      )
    );
  };

  const handleClearAll = async () => {
    try {
      const response = await customFetch.delete("/history");

      if (response.status === 200 || response.status === 204) {
        setSearchHistory([]);
        fetchStats(); // Refresh stats
      } else {
        setError("Failed to clear history");
      }
    } catch (err) {
      setError("Failed to clear history");
      console.error("Clear all error:", err);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleRefresh = () => {
    fetchHistory(currentPage);
    fetchStats();
  };

  const filteredHistory = searchHistory; // Backend already handles filtering

  const categories = ["all", "success", "error", "pending"]; // Using status instead of categories

  return (
    <motion.div
      className="min-h-screen pt-24 pb-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Clock className="text-purple-400" size={32} />
            <h1 className="text-4xl font-bold text-white">Search History</h1>
            <motion.button
              onClick={handleRefresh}
              className="ml-4 p-2 glass-button text-white/70 hover:text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Refresh"
            >
              <RefreshCw size={20} />
            </motion.button>
          </div>
          <p className="text-white/70 text-lg">
            Revisit your past searches and discover new insights from your
            exploration journey.
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            className="glass-card p-4 mb-6 border border-red-500/30 bg-red-500/10"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center space-x-3">
              <AlertCircle className="text-red-400" size={20} />
              <span className="text-red-300">{error}</span>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-400 hover:text-red-300"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}

        {/* Search and Filter Controls */}
        <motion.div
          className="glass-card p-6 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="space-y-4">
            {/* Search Filter */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"
                size={18}
              />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter your search history..."
                className="glass-input pl-12 w-full"
              />
            </div>

            {/* Controls Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                      selectedCategory === category
                        ? "bg-white/20 text-white border border-white/30"
                        : "bg-white/10 text-white/70 hover:text-white hover:bg-white/15"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category === "all" ? "All Status" : category}
                  </motion.button>
                ))}
              </div>

              {/* Sort and Actions */}
              <div className="flex items-center space-x-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="glass-input text-sm pr-8 appearance-none"
                >
                  <option value="createdAt">Date Created</option>
                  <option value="query">Query Text</option>
                  <option value="responseTime">Response Time</option>
                </select>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="glass-input text-sm pr-8 appearance-none"
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </select>

                <motion.button
                  onClick={handleClearAll}
                  className="glass-button px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear All
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* History List */}
        {loading ? (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="glass-card p-8 max-w-md mx-auto">
              <div className="animate-spin w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Loading History
              </h3>
              <p className="text-white/70">Fetching your search history...</p>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            {filteredHistory.length > 0 ? (
              <>
                <motion.div className="space-y-4">
                  {filteredHistory.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <HistoryItem
                        item={item}
                        onDelete={handleDeleteItem}
                        onEdit={handleEditItem}
                        onRetry={handleRetrySearch}
                        onToggleExpand={handleToggleExpand}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <motion.div
                    className="flex justify-center items-center space-x-4 mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={!pagination.hasPrevPage}
                      className="glass-button px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    <span className="text-white">
                      Page {pagination.currentPage} of {pagination.totalPages}
                    </span>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={!pagination.hasNextPage}
                      className="glass-button px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="glass-card p-8 max-w-md mx-auto">
                  <Search className="text-white/50 mx-auto mb-4" size={48} />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    No Search History
                  </h3>
                  <p className="text-white/70 mb-6">
                    {filterQuery || selectedCategory !== "all"
                      ? "No searches match your current filters."
                      : "Start searching to build your history."}
                  </p>
                  {(filterQuery || selectedCategory !== "all") && (
                    <motion.button
                      onClick={() => {
                        setFilterQuery("");
                        setSelectedCategory("all");
                      }}
                      className="glass-button px-6 py-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Clear Filters
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Stats */}
        {stats && (
          <motion.div
            className="glass-card p-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  {stats.totalQueries || 0}
                </div>
                <div className="text-white/60 text-sm">Total Queries</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400 mb-1">
                  {stats.successfulQueries || 0}
                </div>
                <div className="text-white/60 text-sm">Successful</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-400 mb-1">
                  {stats.failedQueries || 0}
                </div>
                <div className="text-white/60 text-sm">Failed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400 mb-1">
                  {stats.avgResponseTime
                    ? `${Math.round(stats.avgResponseTime)}ms`
                    : "N/A"}
                </div>
                <div className="text-white/60 text-sm">Avg Response Time</div>
              </div>
            </div>

            {/* Top Queries */}
            {stats.topQueries && stats.topQueries.length > 0 && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-white font-semibold mb-4 text-center">
                  Most Popular Queries
                </h4>
                <div className="space-y-2">
                  {stats.topQueries.slice(0, 3).map((query, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center"
                    >
                      <span className="text-white/80 truncate flex-1">
                        {query._id}
                      </span>
                      <span className="text-purple-400 font-semibold ml-4">
                        {query.count}x
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default History;
