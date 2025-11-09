import { useState } from "react";
import { motion } from "framer-motion";

export default function DataLeakMonitor() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const simulateLeakCheck = () => {
    setScanning(true);
    setResult(null);

    setTimeout(() => {
      const randomExposure = Math.floor(Math.random() * 101);
      const records = Math.floor(Math.random() * 5000);
      const riskLevel =
        randomExposure < 30
          ? "Low"
          : randomExposure < 70
          ? "Moderate"
          : "High";

      setResult({ randomExposure, records, riskLevel });
      setScanning(false);
    }, 3000);
  };

  const getRiskColor = (level) => {
    switch (level) {
      case "Low":
        return "text-green-400";
      case "Moderate":
        return "text-yellow-400";
      case "High":
        return "text-red-400";
      default:
        return "text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-xl w-full backdrop-blur-md text-center"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          🔐 Data Leak Monitor
        </h1>

        <p className="text-gray-400 mb-8">
          AI-based leak detection scans for exposed records, unauthorized access,
          and sensitive data patterns across your systems.
        </p>

        <button
          onClick={simulateLeakCheck}
          disabled={scanning}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            scanning
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-cyan-500 hover:bg-cyan-400 text-black"
          }`}
        >
          {scanning ? "Scanning for Leaks..." : "Run Leak Scan"}
        </button>

        {/* Scanning Animation */}
        {scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mt-8 text-cyan-300"
          >
            Searching deep web & repositories... 🔎
          </motion.div>
        )}

        {/* Result Display */}
        {result && !scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-10"
          >
            {/* Circular Progress Visualization */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#1f2937"
                  strokeWidth="10"
                  fill="none"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke={
                    result.randomExposure < 30
                      ? "#22c55e"
                      : result.randomExposure < 70
                      ? "#facc15"
                      : "#ef4444"
                  }
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 440" }}
                  animate={{
                    strokeDasharray: `${(440 * result.randomExposure) / 100} 440`,
                  }}
                  transition={{ duration: 1.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-cyan-400">
                  {result.randomExposure}%
                </span>
                <p className="text-gray-400 text-sm">Exposure</p>
              </div>
            </div>

            <p className={`text-xl font-semibold ${getRiskColor(result.riskLevel)}`}>
              Risk Level: {result.riskLevel}
            </p>

            <p className="mt-2 text-gray-400">
              Records Found:{" "}
              <span className="text-cyan-400 font-semibold">
                {result.records.toLocaleString()}
              </span>
            </p>

            <div className="mt-6 p-4 rounded-lg bg-gray-800/50 border border-cyan-500/20 text-sm text-gray-300">
              <p>
                {result.riskLevel === "High"
                  ? "🚨 Multiple data exposures found! Immediate containment required."
                  : result.riskLevel === "Moderate"
                  ? "⚠️ Some sensitive entries detected — review security measures."
                  : "✅ No significant leak patterns detected."}
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
