import React, { useState } from "react";
import { analyzeText } from "../services/api";
import {
  Loader2,
  Send,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

const TextAnalyzer = () => {
  const [text, setText] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter some text to analyze");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await analyzeText(text);
      setResults(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to analyze text. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getSentimentBadge = (sentiment) => {
    switch (sentiment.toLowerCase()) {
      case "positive":
        return "badge-positive";
      case "negative":
        return "badge-negative";
      default:
        return "badge-neutral";
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment.toLowerCase()) {
      case "positive":
        return <TrendingUp className="w-4 h-4 inline mr-1" />;
      case "negative":
        return <TrendingDown className="w-4 h-4 inline mr-1" />;
      default:
        return <Minus className="w-4 h-4 inline mr-1" />;
    }
  };

  const exampleTexts = [
    "On the positive side, Siemens is rallying 6% after a boom in quarterly orders and packaging maker Huhtamaki is also up by 6% after profit beat expectations.",
    "Ocado <OCDO.L> dropped 4.6% after the British online supermarket and technology group said it would boost its liquidity by over $1 billion to fund its growth. [nL8N2Y7481]",
    "As the market grew into the world's largest, local studios increasingly invested in developing better-quality games. The trend accelerated with regulatory restrictions on new games and limits on the number of imports, and benefited from the return of engineers who had worked at top-tier studios such as Ubisoft Entertainment SA <UBIP.PA> and Activision Blizzard Inc <ATVI.O>.",
    "Google announced strong quarterly earnings and investors were happy with its growth, but Meta struggled with declining ad revenue and faced negative reactions from the market.",
    "Rivian impressed investors with strong delivery numbers and efficient production, Palantir maintained steady growth with new government contracts, but Lucid Motors struggled with losses and customer complaints about delays.",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Text Analyzer</h1>
        <p className="text-gray-600">
          Extract entities and analyze sentiment from financial text
        </p>
      </div>

      {/* Input Section */}
      <div className="card mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Input Text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter financial text to analyze... (e.g., news articles, earnings reports)"
          className="input-field min-h-[200px] resize-y"
        />

        {/* Example Texts */}
        <div className="mt-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Quick Examples:
          </p>
          <div className="flex flex-wrap gap-2">
            {exampleTexts.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setText(example)}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
              >
                Example {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">
            {text.length} characters
          </span>
          <button
            onClick={handleAnalyze}
            disabled={loading || !text.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Analyze Text</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-800">Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Results Section */}
      {results && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">
              Analysis Results
              <span className="text-base font-normal text-gray-600 ml-3">
                {results.total_entities}{" "}
                {results.total_entities === 1 ? "entity" : "entities"} detected
              </span>
            </h2>

            {results.total_entities === 0 ? (
              <p className="text-gray-600">
                No financial entities (ORG or PRODUCT) found in the text.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Entity
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Type
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Sentiment
                      </th>
                      {/* <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Confidence
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Context
                      </th> */}
                      {/* <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Source
                      </th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {results.entities.map((entity, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 font-semibold">
                          {entity.entity}
                        </td>
                        <td className="py-3 px-4">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                            {entity.label}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={getSentimentBadge(entity.sentiment)}>
                            {getSentimentIcon(entity.sentiment)}
                            {entity.sentiment}
                          </span>
                        </td>
                        {/* <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${entity.confidence * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-mono">
                              {(entity.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 max-w-md">
                          <div className="truncate" title={entity.context}>
                            {entity.context}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {entity.context_source}
                        </td> */}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Summary Cards */}
          {results.total_entities > 0 && (
            <div className="grid md:grid-cols-3 gap-6">
              {["positive", "negative", "neutral"].map((sentiment) => {
                const count = results.entities.filter(
                  (e) => e.sentiment.toLowerCase() === sentiment
                ).length;
                const percentage = (
                  (count / results.total_entities) *
                  100
                ).toFixed(1);

                return (
                  <div key={sentiment} className="card">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold capitalize">
                        {sentiment}
                      </h3>
                      {getSentimentIcon(sentiment)}
                    </div>
                    <p className="text-3xl font-bold text-gray-800">{count}</p>
                    <p className="text-sm text-gray-600">
                      {percentage}% of entities
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TextAnalyzer;
