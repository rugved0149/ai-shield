import { useState } from "react";
import { motion } from "framer-motion";

export default function DynamicRiskScoring() {
  const [riskScore, setRiskScore] = useState(null);
  const [scanning, setScanning] = useState(false);

  const simulateCalculation = () => {
    setScanning(true);
    setRiskScore(null);

    // Simulated scoring delay
    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * 101); // 0–100 risk
      setRiskScore(randomScore);
      setScanning(false);
    }, 2500);
  };

  const getRiskLevel = (score) => {
    if (score < 30) return "Low";
    if (score < 70) return "Medium";
    return "High";
  };

  const getColor = (score) => {
    if (score < 30) return "text-green-400";
    if (score < 70) return "text-yellow-400";
    return "text-red-400";
  };

  const getGlow = (score) => {
    if (score < 30) return "shadow-green-500/40";
    if (score < 70) return "shadow-yellow-400/30";
    return "shadow-red-500/40";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900/70 border border-cyan-500/40 p-10 rounded-2xl shadow-lg max-w-xl w-full text-center backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          🧮 Dynamic Risk Scoring Engine
        </h1>

        <p className="text-gray-400 mb-8">
          This module simulates your system’s adaptive risk evaluation based on
          combined data from file scans, phishing detection, behavioral
          analysis, and tone intelligence.
        </p>

        <button
          onClick={simulateCalculation}
          disabled={scanning}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            scanning
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-cyan-500 hover:bg-cyan-400 text-black"
          }`}
        >
          {scanning ? "Calculating..." : "Run Dynamic Analysis"}
        </button>

        {/* Loader */}
        {scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mt-6 text-cyan-300"
          >
            Analyzing system modules... ⚙️
          </motion.div>
        )}

        {/* Result */}
        {riskScore !== null && !scanning && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-10"
          >
            <div
              className={`text-6xl font-extrabold ${getColor(riskScore)} drop-shadow-[0_0_10px_rgba(0,255,255,0.4)]`}
            >
              {riskScore}
              <span className="text-3xl text-gray-400"> / 100</span>
            </div>
            <p className={`text-xl mt-3 font-semibold ${getColor(riskScore)}`}>
              Risk Level: {getRiskLevel(riskScore)}
            </p>

            <motion.div
              className={`w-full bg-gray-800 h-4 mt-8 rounded-lg overflow-hidden shadow-lg ${getGlow(
                riskScore
              )}`}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600"
                initial={{ width: "0%" }}
                animate={{ width: `${riskScore}%` }}
                transition={{ duration: 1.2 }}
              />
            </motion.div>

            <div className="mt-6 text-sm text-gray-400">
              Weighted by module trust, behavioral deviation, and content
              signals.
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
