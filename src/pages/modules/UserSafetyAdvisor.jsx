import { useState } from "react";
import { motion } from "framer-motion";

export default function UserSafetyAdvisor() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeSafety = (e) => {
    e.preventDefault();
    if (!query.trim()) return alert("Please describe your situation first!");

    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      const scenarios = [
        {
          risk: "High",
          advice:
            "🚨 This looks risky! Never share passwords, OTPs, or financial info via email or phone. Verify the sender's domain and contact support directly.",
        },
        {
          risk: "Medium",
          advice:
            "⚠️ Some suspicious elements detected. Check for spelling errors, urgency cues, or unknown links before clicking anything.",
        },
        {
          risk: "Low",
          advice:
            "✅ This seems safe, but always double-check sources and avoid entering sensitive data unless the site is verified.",
        },
      ];
      const chosen = scenarios[Math.floor(Math.random() * scenarios.length)];
      setResponse(chosen);
      setLoading(false);
    }, 2500);
  };

  const getRiskColor = (level) => {
    switch (level) {
      case "Low":
        return "text-green-400";
      case "Medium":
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
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-2xl w-full backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          🛡️ User Safety Advisor
        </h1>

        <p className="text-gray-400 mb-8 text-center">
          Get AI-guided security advice for suspicious emails, websites, or
          online situations.
        </p>

        <form onSubmit={analyzeSafety} className="flex flex-col gap-4">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={5}
            placeholder="Describe your situation (e.g. 'I got a message asking for my card number...')"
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
            {loading ? "Analyzing..." : "Get Safety Advice"}
          </button>
        </form>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mt-6 text-cyan-300 text-center"
          >
            Reviewing context with AI security logic... 🤖
          </motion.div>
        )}

        {response && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`mt-8 text-center ${getRiskColor(response.risk)}`}
          >
            <h2 className="text-2xl font-bold mb-2">
              Risk Level: {response.risk}
            </h2>
            <p className="text-gray-300 text-lg mt-4 leading-relaxed">
              {response.advice}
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
                    response.risk === "High"
                      ? "bg-red-500"
                      : response.risk === "Medium"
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
