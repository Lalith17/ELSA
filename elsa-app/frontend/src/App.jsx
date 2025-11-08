import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TextAnalyzer from "./pages/TextAnalyzer";
import DatasetEvaluator from "./pages/DatasetEvaluator";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyzer" element={<TextAnalyzer />} />
            <Route path="/evaluator" element={<DatasetEvaluator />} />
          </Routes>
        </main>
        <footer className="bg-white border-t py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
            <p>ELSA - Entity-Level Sentiment Analysis Platform</p>
            <p className="text-sm mt-1">
              Powered by FinBERT, spaCy, and Benepar
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
