"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How does the search algorithm work?",
      answer:
        "Our search algorithm uses advanced natural language processing and machine learning to understand your queries and match them with the most relevant content. It considers context, synonyms, and semantic meaning to provide accurate results.",
    },
    {
      question: "Can I save my search results?",
      answer:
        "Yes! You can bookmark any search result by clicking the bookmark icon. All your saved results are accessible from the History page, and you can organize them by categories for easy reference.",
    },
    {
      question: "How is my search history stored?",
      answer:
        "Your search history is stored locally and encrypted for privacy. You can view, edit, or delete your search history at any time from the History page. You also have the option to disable history saving in your settings.",
    },
    {
      question: "What categories are available for filtering?",
      answer:
        "We currently offer several categories including Science, Technology, Design, and Innovation. Each category is curated to provide specialized results relevant to that field of knowledge.",
    },
    {
      question: "How can I improve my search results?",
      answer:
        "To get better results, try being more specific with your queries, use complete questions rather than single keywords, and utilize the category filters. You can also check out our example queries for inspiration.",
    },
    {
      question: "Is there a limit to how many searches I can perform?",
      answer:
        "There are no limits on the number of searches you can perform. Feel free to explore and discover as much knowledge as you'd like. Your search history will help you track your learning journey.",
    },
    {
      question: "How do I report inappropriate content?",
      answer:
        "If you encounter any inappropriate or inaccurate content, please use the feedback button to report it. We take content quality seriously and will review all reports promptly.",
    },
    {
      question: "Can I export my data?",
      answer:
        "Yes, you can export all your data including search history and bookmarks from the Settings panel. This ensures you always have access to your information.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="space-y-4">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-white/70">
          Find answers to common questions about using our search platform.
        </p>
      </motion.div>

      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          className="glass-card overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + index * 0.05 }}
        >
          <motion.button
            onClick={() => toggleFAQ(index)}
            className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors focus-outline"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <h3 className="text-lg font-semibold text-white pr-4">
              {faq.question}
            </h3>
            <motion.div
              animate={{ rotate: openFAQ === index ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-white/60"
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {openFAQ === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-white/10"
              >
                <div className="p-6 bg-white/5">
                  <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {/* Contact Section */}
      <motion.div
        className="glass-card p-6 text-center mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-xl font-semibold text-white mb-4">
          Still have questions?
        </h3>
        <p className="text-white/70 mb-6">
          Can't find what you're looking for? We're here to help you get the
          most out of your search experience.
        </p>
        <motion.button
          className="glass-button px-8 py-3 font-medium text-purple-400 hover:text-purple-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Support
        </motion.button>
      </motion.div>
    </div>
  );
};

export default FAQSection;
