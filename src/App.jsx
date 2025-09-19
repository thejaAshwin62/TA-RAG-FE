"use client";
import Navigation from "./components/Navigation.jsx";
import FloatingFeedback from "./components/FloatingFeedback.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <Home />
      <FloatingFeedback />
      <ScrollToTop />
    </div>
  );
}

export default App;
