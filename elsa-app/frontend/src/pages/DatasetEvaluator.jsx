import React, { useState, useRef } from "react";
import { evaluateDataset } from "../services/api";
import {
  Upload,
  Loader2,
  AlertCircle,
  CheckCircle,
  BarChart3,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DatasetEvaluator = () => {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.name.endsWith(".json")) {
        setError("Please select a JSON file");
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleEvaluate = async () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await evaluateDataset(file);
      setResults(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to evaluate dataset. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const chartData = results
    ? {
        labels: [
          "Precision",
          "Recall",
          "F1 Score",
          "Sentiment Acc",
          "End-to-End Acc",
        ],
        datasets: [
          {
            label: "Performance Metrics (%)",
            data: [
              results.metrics.ner_precision * 100,
              results.metrics.ner_recall * 100,
              results.metrics.ner_f1 * 100,
              results.metrics.sentiment_accuracy * 100,
              results.metrics.end_to_end_accuracy * 100,
            ],
            backgroundColor: [
              "rgba(59, 130, 246, 0.8)",
              "rgba(139, 92, 246, 0.8)",
              "rgba(16, 185, 129, 0.8)",
              "rgba(251, 146, 60, 0.8)",
              "rgba(236, 72, 153, 0.8)",
            ],
            borderColor: [
              "rgb(59, 130, 246)",
              "rgb(139, 92, 246)",
              "rgb(16, 185, 129)",
              "rgb(251, 146, 60)",
              "rgb(236, 72, 153)",
            ],
            borderWidth: 2,
          },
        ],
      }
    : null;

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "ELSA Performance Metrics",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value) => value + "%",
        },
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dataset Evaluator</h1>
        <p className="text-gray-600">
          Upload annotated datasets to evaluate ELSA model performance
        </p>
      </div>

      {/* Upload Section */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-4">Upload Dataset</h2>

        <div
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
            file
              ? "border-green-500 bg-green-50"
              : "border-gray-300 hover:border-primary hover:bg-blue-50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileSelect}
            className="hidden"
          />

          {file ? (
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div className="text-left">
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-600">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-gray-500">JSON files only</p>
            </>
          )}
        </div>

        <div className="mt-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-blue-900 mb-2">
              Expected Format
            </h3>
            <pre className="text-xs bg-white p-3 rounded overflow-x-auto">
              {`[
  {
    "content": "Text content here...",
    "annotations": [
      {
        "value": "Entity Name",
        "label": "positive|negative|neutral"
      }
    ]
  }
]`}
            </pre>
          </div>

          <button
            onClick={handleEvaluate}
            disabled={loading || !file}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Evaluating...</span>
              </>
            ) : (
              <>
                <BarChart3 className="w-5 h-5" />
                <span>Run Evaluation</span>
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
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-800">
                Evaluation Complete
              </h3>
              <p className="text-green-700">{results.message}</p>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                NER Precision
              </h3>
              <p className="text-4xl font-bold text-blue-600">
                {(results.metrics.ner_precision * 100).toFixed(2)}%
              </p>
            </div>

            <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                NER Recall
              </h3>
              <p className="text-4xl font-bold text-purple-600">
                {(results.metrics.ner_recall * 100).toFixed(2)}%
              </p>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-green-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                NER F1 Score
              </h3>
              <p className="text-4xl font-bold text-green-600">
                {(results.metrics.ner_f1 * 100).toFixed(2)}%
              </p>
            </div>

            <div className="card bg-gradient-to-br from-orange-50 to-orange-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                Sentiment Accuracy
              </h3>
              <p className="text-4xl font-bold text-orange-600">
                {(results.metrics.sentiment_accuracy * 100).toFixed(2)}%
              </p>
            </div>

            <div className="card bg-gradient-to-br from-pink-50 to-pink-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                End-to-End Accuracy
              </h3>
              <p className="text-4xl font-bold text-pink-600">
                {(results.metrics.end_to_end_accuracy * 100).toFixed(2)}%
              </p>
            </div>

            <div className="card bg-gradient-to-br from-gray-50 to-gray-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                Entities Processed
              </h3>
              <p className="text-4xl font-bold text-gray-700">
                {results.metrics.total_gold_entities}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="card">
            <Bar data={chartData} options={chartOptions} />
          </div>

          {/* Detailed Stats */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Detailed Statistics</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-700">Total Gold Entities:</span>
                <span className="font-semibold">
                  {results.metrics.total_gold_entities}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-700">Total Predicted Entities:</span>
                <span className="font-semibold">
                  {results.metrics.total_predicted_entities}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-700">Correctly Matched:</span>
                <span className="font-semibold">
                  {results.metrics.correctly_matched}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-700">Skipped Items:</span>
                <span className="font-semibold">
                  {results.metrics.skipped_items}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatasetEvaluator;
