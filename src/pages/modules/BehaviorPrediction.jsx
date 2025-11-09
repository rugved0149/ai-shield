import { useState } from "react";
import { motion } from "framer-motion";

export default function BehaviorPrediction() {
  const [data, setData] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const simulatePrediction = (e) => {
    e.preventDefault();
    if (!data.trim()) return alert("Please enter behavior logs or notes first!");
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const predictions = [
        { label: "Normal Behavior", trust: 92, color: "green" },
        { label: "Suspicious Pattern", trust: 68, color: "yellow" },
        { label: "Potential Insider Threat", trust: 47, color: "orange" },
        { label: "High Risk Activity", trust: 23, color: "red" },
      ];
      const random = predictions[Math.floor(Math.random() * predictions.length)];
      setResult(random);
      setLoading(false);
    }, 2500);
  };

  const getColor = (color) => {
    switch (color) {
      case "green":
        return "text-green-400";
      case "yellow":
        return "text-yellow-400";
      case "orange":
        return "text-orange-400";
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
          🔮 Behavior Prediction System
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Predict potential behavioral outcomes based on user or system log data
          using adaptive AI pattern learning.
        </p>

        <form onSubmit={simulatePrediction} className="flex flex-col gap-4">
          <textarea
            value={data}
            onChange={(e) => setData(e.target.value)}
            rows={5}
            placeholder="Paste user behavior logs, recent events, or notes here..."
            className="p-3 rounded-lg bg-gray-800 border border-cyan-400/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className={`py-3 rounded-lg font-semibold transition-all ${
              loading
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-cyan-500 hover:bg-cyan-400 text-black"
            }`}
          >
            {loading ? "Running Prediction..." : "Analyze Behavior"}
          </button>
        </form>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mt-6 text-cyan-300 text-center"
          >
            Processing behavioral trends... 🤖
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`mt-10 text-center ${getColor(result.color)}`}
          >
            <h2 className="text-3xl font-bold mb-3">{result.label}</h2>
            <p className="text-gray-400 mb-6">
              AI confidence level based on input data:
            </p>

            <motion.div
              className="relative w-full h-5 bg-gray-800 rounded-lg overflow-hidden shadow-inner"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.trust}%` }}
                transition={{ duration: 1.2 }}
                className={`h-full ${
                  result.color === "red"
                    ? "bg-red-500"
                    : result.color === "orange"
                    ? "bg-orange-400"
                    : result.color === "yellow"
                    ? "bg-yellow-400"
                    : "bg-green-400"
                }`}
              />
            </motion.div>

            <p className="mt-3 text-lg font-semibold text-gray-300">
              Confidence: {result.trust}%
            </p>

            <motion.div
              className="flex justify-center gap-2 mt-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
              }}
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    result.color === "red"
                      ? "bg-red-500"
                      : result.color === "orange"
                      ? "bg-orange-400"
                      : result.color === "yellow"
                      ? "bg-yellow-400"
                      : "bg-green-400"
                  }`}
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
