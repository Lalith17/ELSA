import React from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  TrendingUp,
  Target,
  Sparkles,
  ArrowRight,
  FileText,
  BarChart3,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-full">
              <Brain className="w-16 h-16 text-white" />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ELSA Platform
          </h1>

          <p className="text-xl text-gray-600 mb-2">
            Entity-Level Sentiment Analysis with FinBERT
          </p>

          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Advanced NLP system that extracts financial entities and analyzes
            sentiment at the entity level using state-of-the-art transformer
            models.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="card">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Entity Extraction</h3>
            <p className="text-gray-600">
              Automatically identifies ORG and PRODUCT entities using spaCy's
              transformer model
            </p>
          </div>

          <div className="card">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Clause-Level Context</h3>
            <p className="text-gray-600">
              Uses Benepar parsing to extract precise contextual information for
              each entity
            </p>
          </div>

          <div className="card">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">FinBERT Sentiment</h3>
            <p className="text-gray-600">
              Leverages FinBERT for accurate financial sentiment classification
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            to="/analyzer"
            className="card hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <FileText className="w-10 h-10 text-primary" />
              <ArrowRight className="w-6 h-6 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Text Analyzer</h3>
            <p className="text-gray-600">
              Analyze any text to extract entities and their sentiments with
              confidence scores
            </p>
          </Link>

          <Link
            to="/evaluator"
            className="card hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-10 h-10 text-secondary" />
              <ArrowRight className="w-6 h-6 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Dataset Evaluator</h3>
            <p className="text-gray-600">
              Upload annotated datasets to compute NER and sentiment accuracy
              metrics
            </p>
          </Link>
        </div>

        {/* Model Performance Metrics */}
        <div className="mt-16 card bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Model Performance</h2>
            <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              Validated
            </span>
          </div>

          {/* Main Metrics */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-600 mb-1">
                NER Precision
              </h4>
              <p className="text-3xl font-bold text-blue-600">89.75%</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-600 mb-1">
                NER Recall
              </h4>
              <p className="text-3xl font-bold text-purple-600">88.65%</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-600 mb-1">
                NER F1 Score
              </h4>
              <p className="text-3xl font-bold text-green-600">89.19%</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-600 mb-1">
                Sentiment Accuracy
              </h4>
              <p className="text-3xl font-bold text-orange-600">93.30%</p>
            </div>
          </div>

          {/* Detailed Sentiment Report */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">
              Detailed Sentiment Performance
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-green-700 mb-2">POSITIVE</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-700">
                    Precision: <span className="font-semibold">92%</span>
                  </p>
                  <p className="text-gray-700">
                    Recall: <span className="font-semibold">92%</span>
                  </p>
                  <p className="text-gray-700">
                    F1-Score: <span className="font-semibold">0.92</span>
                  </p>
                </div>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold text-red-700 mb-2">NEGATIVE</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-700">
                    Precision: <span className="font-semibold">91%</span>
                  </p>
                  <p className="text-gray-700">
                    Recall: <span className="font-semibold">90%</span>
                  </p>
                  <p className="text-gray-700">
                    F1-Score: <span className="font-semibold">0.90</span>
                  </p>
                </div>
              </div>
              <div className="border-l-4 border-gray-500 pl-4">
                <h4 className="font-semibold text-gray-700 mb-2">NEUTRAL</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-700">
                    Precision: <span className="font-semibold">95%</span>
                  </p>
                  <p className="text-gray-700">
                    Recall: <span className="font-semibold">95%</span>
                  </p>
                  <p className="text-gray-700">
                    F1-Score: <span className="font-semibold">0.95</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Info */}
        <div className="mt-16 card bg-gradient-to-r from-blue-50 to-purple-50">
          <h2 className="text-2xl font-bold mb-4">Technical Architecture</h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h4 className="font-semibold mb-2">Backend Technologies</h4>
              <ul className="space-y-1 text-sm">
                <li>• FastAPI for high-performance REST API</li>
                <li>• spaCy en_core_web_trf for NER</li>
                <li>• Benepar for constituent parsing</li>
                <li>• FinBERT for sentiment classification</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Frontend Technologies</h4>
              <ul className="space-y-1 text-sm">
                <li>• React 18 with Vite build tool</li>
                <li>• Tailwind CSS for styling</li>
                <li>• Chart.js for metrics visualization</li>
                <li>• Axios for API integration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
