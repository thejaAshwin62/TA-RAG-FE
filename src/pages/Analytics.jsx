"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import StatsCard from "../components/StatsCard";
import ChartCard from "../components/ChartCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import customFetch from "../utils/customFetch.js";

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch analytics data from backend
  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await customFetch.get("/history/stats");

      if (response.data.success) {
        setData(response.data);
      } else {
        setError("Failed to fetch analytics data");
      }
    } catch (err) {
      setError(
        "Failed to connect to backend. Make sure your Node.js server is running on http://localhost:5000"
      );
      console.error("Analytics fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <motion.div
          className="glass-card p-8 max-w-md mx-auto border border-red-500/30 bg-red-500/10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="text-red-400" size={24} />
            <h3 className="text-xl font-semibold text-white">
              Error Loading Analytics
            </h3>
          </div>
          <p className="text-red-300 mb-6">{error}</p>
          <motion.button
            onClick={fetchAnalytics}
            className="glass-button px-6 py-2 w-full flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw size={16} />
            <span>Retry</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const {
    totalQueries,
    successfulQueries,
    failedQueries,
    avgResponseTime,
    topQueries,
  } = data.data;
  const successRate =
    totalQueries > 0
      ? ((successfulQueries / totalQueries) * 100).toFixed(1)
      : 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Analytics Dashboard
              </h1>
              <p className="text-white/70">
                Monitor your query performance and insights
              </p>
            </div>
            <motion.button
              onClick={fetchAnalytics}
              className="glass-button p-3 text-white/70 hover:text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Refresh Analytics"
            >
              <RefreshCw size={20} />
            </motion.button>
          </div>
        </motion.div>

        {/* KPI Cards Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <StatsCard
            title="Total Queries"
            value={totalQueries || 0}
            icon={<BarChart3 className="w-6 h-6" />}
            trend="+12%"
            color="blue"
          />
          <StatsCard
            title="Successful Queries"
            value={successfulQueries || 0}
            icon={<CheckCircle className="w-6 h-6" />}
            trend="+8%"
            color="green"
          />
          <StatsCard
            title="Failed Queries"
            value={failedQueries || 0}
            icon={<XCircle className="w-6 h-6" />}
            trend="-3%"
            color="red"
          />
          <StatsCard
            title="Avg Response Time"
            value={avgResponseTime ? `${Math.round(avgResponseTime)}ms` : "N/A"}
            icon={<Clock className="w-6 h-6" />}
            trend="-5%"
            color="purple"
          />
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Success vs Failed Donut Chart */}
          <motion.div variants={itemVariants}>
            <ChartCard
              title="Query Success Rate"
              subtitle={`${successRate}% success rate`}
              type="donut"
              data={{
                series: [successfulQueries || 0, failedQueries || 0],
                labels: ["Successful", "Failed"],
                colors: ["#10B981", "#EF4444"],
              }}
            />
          </motion.div>

          {/* Top Queries Bar Chart */}
          <motion.div variants={itemVariants}>
            <ChartCard
              title="Top Queries"
              subtitle="Most popular search terms"
              type="bar"
              data={{
                categories: topQueries ? topQueries.map((q) => q._id) : [],
                series: [
                  {
                    name: "Query Count",
                    data: topQueries ? topQueries.map((q) => q.count) : [],
                  },
                ],
                colors: ["#8B5CF6"],
              }}
            />
          </motion.div>
        </div>

        {/* Bottom Section - Real-time insights and empty states */}
        {totalQueries > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Queries Over Time (Placeholder with real data structure) */}
            <motion.div variants={itemVariants}>
              <ChartCard
                title="Query Performance"
                subtitle="Success rate and volume trends"
                type="area"
                data={{
                  categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
                  series: [
                    {
                      name: "Successful Queries",
                      data: [
                        Math.round(successfulQueries * 0.2),
                        Math.round(successfulQueries * 0.4),
                        Math.round(successfulQueries * 0.6),
                        successfulQueries,
                      ],
                    },
                    {
                      name: "Failed Queries",
                      data: [
                        Math.round(failedQueries * 0.3),
                        Math.round(failedQueries * 0.6),
                        Math.round(failedQueries * 0.8),
                        failedQueries,
                      ],
                    },
                  ],
                  colors: ["#10B981", "#EF4444"],
                }}
              />
            </motion.div>

            {/* Response Time Insights */}
            <motion.div variants={itemVariants}>
              <div className="glass-card p-6 h-full">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Average Response Time</span>
                    <span className="text-white font-semibold">
                      {avgResponseTime
                        ? `${Math.round(avgResponseTime)}ms`
                        : "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Success Rate</span>
                    <span
                      className={`font-semibold ${
                        successRate >= 90
                          ? "text-green-400"
                          : successRate >= 70
                          ? "text-yellow-400"
                          : "text-red-400"
                      }`}
                    >
                      {successRate}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Total Searches</span>
                    <span className="text-white font-semibold">
                      {totalQueries}
                    </span>
                  </div>
                  {topQueries && topQueries.length > 0 && (
                    <div className="pt-4 border-t border-white/10">
                      <h4 className="text-white font-medium mb-3">Top Query</h4>
                      <div className="bg-white/5 rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <span className="text-white/90 text-sm">
                            {topQueries[0]._id}
                          </span>
                          <span className="text-purple-400 font-semibold">
                            {topQueries[0].count}x
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div variants={itemVariants} className="text-center py-16">
            <div className="glass-card p-8 max-w-md mx-auto">
              <BarChart3 className="text-white/50 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold text-white mb-2">
                No Analytics Data
              </h3>
              <p className="text-white/70 mb-6">
                Start using the search feature to generate analytics data.
              </p>
              <motion.a
                href="/"
                className="glass-button px-6 py-2 inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Searching
              </motion.a>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Analytics;
