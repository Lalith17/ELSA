import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Activity, FileText, BarChart3 } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ELSA
            </span>
          </Link>

          <div className="flex space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive("/")
                  ? "bg-primary text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Activity className="w-5 h-5" />
              <span>Home</span>
            </Link>

            <Link
              to="/analyzer"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive("/analyzer")
                  ? "bg-primary text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>Text Analyzer</span>
            </Link>

            <Link
              to="/evaluator"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive("/evaluator")
                  ? "bg-primary text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span>Dataset Evaluator</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
