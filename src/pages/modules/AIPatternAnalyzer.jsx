import { useState } from "react";
import { motion } from "framer-motion";

export default function AIPatternAnalyzer() {
  const [input, setInput] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const analyzePattern = (e) => {
    e.preventDefault();
    if (!input.trim()) return alert("Enter or upload data first!");

    setAnalyzing(true);
    setResult(null);

    // Simulate analysis delay
    setTimeout(() => {
      const outcomes = [
        { label: "Normal", desc: "No abnormal sequences detected.", color: "green" },
        { label: "Irregular", desc: "Minor deviations found in behavior patterns.", color: "yellow" },
        { label: "Anomalous", desc: "High-risk anomaly detected – possible malicious activity.", color: "red" },
      ];
      const random = outcomes[Math.floor(Math.random() * outcomes.length)];
      setResult(random);
      setAnalyzing(false);
    }, 2500);
  };

  const getColor = (color) => {
    switch (color) {
      case "green":
        return "text-green-400";
      case "yellow":
        return "text-yellow-400";
      case "red":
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
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-2xl w-full backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          🧬 AI Pattern Analyzer
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Analyze data sequences, user behavior logs, or code fragments to detect recurring
          or anomalous AI-learned patterns.
        </p>

        <form onSubmit={analyzePattern} className="flex flex-col gap-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            placeholder="Paste data, logs, or code samples here..."
            className="p-3 rounded-lg bg-gray-800 border border-cyan-400/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          />
          <button
            type="submit"
            disabled={analyzing}
            className={`py-3 rounded-lg font-semibold transition-all ${
              analyzing
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-cyan-500 hover:bg-cyan-400 text-black"
            }`}
          >
            {analyzing ? "Analyzing Patterns..." : "Run AI Analysis"}
          </button>
        </form>

        {/* Loading Animation */}
        {analyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mt-6 text-cyan-300 text-center"
          >
            Scanning data with neural model... 🧠
          </motion.div>
        )}

        {/* Result */}
        {result && !analyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`mt-10 text-center ${getColor(result.color)}`}
          >
            <h2 className="text-3xl font-bold mb-3">{result.label} Pattern</h2>
            <p className="text-gray-400 mb-6">{result.desc}</p>

            {/* Visualization: Glowing Pattern Dots */}
            <div className="flex justify-center gap-2">
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    result.color === "red"
                      ? "bg-red-500 shadow-red-500/70"
                      : result.color === "yellow"
                      ? "bg-yellow-400 shadow-yellow-400/70"
                      : "bg-green-400 shadow-green-400/70"
                  }`}
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
