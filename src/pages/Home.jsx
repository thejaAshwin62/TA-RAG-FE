"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, TrendingUp } from "lucide-react";
import SearchInput from "../components/SearchInput.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import ResultsGrid from "../components/ResultsGrid.jsx";
import LoadingState from "../components/LoadingState.jsx";
import MainResponse from "../components/MainResponse.jsx";
import customFetch from "../utils/customFetch.js";

const Home = () => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [mainResponse, setMainResponse] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Enhanced image selection based on content analysis
  const getRelevantImage = (text, index, category) => {
    const imageCategories = {
      technology: [3184360, 374074, 1181467, 4164418, 2528118],
      computer: [590020, 1181263, 1181244, 574071, 3184339],
      science: [1181298, 1181325, 2747449, 1181346, 1181371],
      business: [590016, 1126993, 1181280, 3184465, 1181287],
      education: [159775, 256468, 301926, 159844, 289737],
      personal_info: [1680175, 2379004, 3184639, 3184432, 2182970],
      programming: [574071, 1181467, 3184360, 4164418, 2528118],
      data: [1181263, 590020, 3184339, 2747449, 1181244],
      innovation: [3184465, 2528118, 3184360, 4164418, 1181298],
      professional: [3184299, 3182812, 3184298, 3182834, 3184464],
      portfolio: [2379005, 1680175, 3184639, 2182970, 3184432],
      work: [3182812, 3184299, 590016, 1126993, 3184465],
      development: [574071, 4164418, 3184360, 1181467, 2528118],
      default: [3184360, 374074, 1181467, 590020, 1181263],
    };

    // Analyze text content for keywords
    const textLower = text.toLowerCase();
    let selectedCategory = "default";

    // Check for specific keywords in the text with more comprehensive matching
    if (
      textLower.includes("technology") ||
      textLower.includes("tech stack") ||
      textLower.includes("technical")
    )
      selectedCategory = "technology";
    else if (
      textLower.includes("computer") ||
      textLower.includes("software") ||
      textLower.includes("programming")
    )
      selectedCategory = "computer";
    else if (
      textLower.includes("science") ||
      textLower.includes("research") ||
      textLower.includes("scientific")
    )
      selectedCategory = "science";
    else if (
      textLower.includes("business") ||
      textLower.includes("company") ||
      textLower.includes("corporate")
    )
      selectedCategory = "business";
    else if (
      textLower.includes("education") ||
      textLower.includes("university") ||
      textLower.includes("college") ||
      textLower.includes("institute")
    )
      selectedCategory = "education";
    else if (
      textLower.includes("programming") ||
      textLower.includes("code") ||
      textLower.includes("developer") ||
      textLower.includes("coding")
    )
      selectedCategory = "programming";
    else if (
      textLower.includes("data") ||
      textLower.includes("database") ||
      textLower.includes("analytics")
    )
      selectedCategory = "data";
    else if (textLower.includes("portfolio") || textLower.includes("personal"))
      selectedCategory = "portfolio";
    else if (
      textLower.includes("work") ||
      textLower.includes("job") ||
      textLower.includes("career") ||
      textLower.includes("professional")
    )
      selectedCategory = "professional";
    else if (
      textLower.includes("development") ||
      textLower.includes("project") ||
      textLower.includes("application")
    )
      selectedCategory = "development";
    else if (category && imageCategories[category]) selectedCategory = category;

    const categoryImages =
      imageCategories[selectedCategory] || imageCategories["default"];
    const imageId = categoryImages[index % categoryImages.length];

    return `https://images.pexels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop`;
  };

  const handleSearch = async (searchQuery) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setHasSearched(true);

    console.log("🔍 Searching for:", searchQuery);
    console.log(
      "📂 Category filter:",
      selectedCategory === "all" ? null : selectedCategory
    );

    try {
      // Use the Node.js proxy endpoint for automatic history tracking
      const response = await customFetch.post("/rag/query", {
        query: searchQuery,
        category_filter: selectedCategory === "all" ? null : selectedCategory,
        max_results: 5,
      });

      // Handle the API response structure
      const apiData = response.data;

      console.log("✅ API Response:", apiData);

      if (apiData.status === "success") {
        // Set the main response separately
        setMainResponse({
          response: apiData.response,
          query: searchQuery,
          categories: apiData.categories_found || [],
          sources: apiData.context_sources || [],
        });

        // Create only context source cards (no main response card)
        const contextResults =
          apiData.context_sources?.slice(0, 4).map((source, index) => ({
            id: index + 1,
            title: `Context Source ${index + 1}`,
            description: source,
            category: apiData.categories_found?.[0] || "context",
            image: getRelevantImage(
              source,
              index,
              apiData.categories_found?.[0]
            ),
            likes: Math.floor(Math.random() * 30) + 5,
            isLiked: false,
            isContextSource: true,
          })) || [];

        setResults(contextResults);
      } else {
        // Handle API error response
        setMainResponse(null);
        setResults([
          {
            id: 1,
            title: "Search Error",
            description: apiData.message || "An error occurred while searching",
            category: "error",
            image:
              "https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=400",
            likes: 0,
            isLiked: false,
          },
        ]);
      }
    } catch (error) {
      console.error("Search API error:", error);

      // Clear main response on error
      setMainResponse(null);

      // More detailed error handling
      let errorMessage = "Unable to connect to the search API.";

      if (error.response) {
        // API responded with an error
        errorMessage = `API Error (${error.response.status}): ${
          error.response.data?.message || "Unknown error"
        }`;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = `No response from server. Please ensure your backend API is running on http://localhost:8000\n\nTo test the API manually, you can run:\ncurl -X POST http://localhost:8000/query -H "Content-Type: application/json" -d '{"query": "test", "category_filter": null, "max_results": 5}'`;
      } else {
        // Something else happened
        errorMessage = `Request Error: ${error.message}`;
      }

      const errorResult = {
        id: 1,
        title: "Connection Error",
        description: errorMessage,
        category: "error",
        image:
          "https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=400",
        likes: 0,
        isLiked: false,
        isError: true,
      };

      setResults([errorResult]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryChange = (newCategory) => {
    setSelectedCategory(newCategory);
    // Re-search with the new category if we have a query and have already searched
    if (query.trim() && hasSearched) {
      handleSearch(query);
    }
  };

  return (
    <motion.div
      className="min-h-screen pt-24 pb-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="text-purple-400" size={32} />
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              Discover
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {" "}
                Knowledge
              </span>
            </h1>
          </motion.div>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Search through curated content with our intelligent glassmorphism
            interface. Find answers, explore ideas, and expand your
            understanding.
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          className="mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <SearchInput
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            placeholder="What would you like to discover today?"
          />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </motion.div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingState key="loading" />
          ) : hasSearched && mainResponse ? (
            <motion.div key="main-results">
              {/* Main Response - Innovative Display */}
              <MainResponse
                response={mainResponse.response}
                query={mainResponse.query}
                categories={mainResponse.categories}
                sources={mainResponse.sources}
              />

              {/* Context Sources - Traditional Cards */}
              {results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6 text-center">
                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Context Sources
                    </span>
                  </h3>
                  <ResultsGrid results={results} />
                </motion.div>
              )}
            </motion.div>
          ) : hasSearched && results.length > 0 ? (
            <ResultsGrid key="error-results" results={results} />
          ) : hasSearched && results.length === 0 ? (
            <motion.div
              key="no-results"
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="glass-card p-8 max-w-md mx-auto">
                <Search className="text-white/50 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">
                  No Results Found
                </h3>
                <p className="text-white/70">
                  Try adjusting your search terms or category filter.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="welcome"
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="glass-card p-8 max-w-md mx-auto">
                <TrendingUp
                  className="text-purple-400 mx-auto mb-4"
                  size={48}
                />
                <h3 className="text-xl font-semibold text-white mb-2">
                  Ready to Explore?
                </h3>
                <p className="text-white/70">
                  Enter a search query above to discover amazing content.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Home;
