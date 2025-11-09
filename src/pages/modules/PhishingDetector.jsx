import { useState } from "react";
import { motion } from "framer-motion";

export default function PhishingDetector() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    // Simulate API delay and random result
    setTimeout(() => {
      const random = Math.random();
      if (random > 0.75) setStatus("phishing");
      else if (random > 0.45) setStatus("suspicious");
      else setStatus("safe");
      setLoading(false);
    }, 2000);
  };

  const getStatusStyle = () => {
    switch (status) {
      case "phishing":
        return "text-red-400";
      case "suspicious":
        return "text-yellow-400";
      case "safe":
        return "text-green-400";
      default:
        return "text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full bg-gray-900/50 p-8 rounded-2xl border border-cyan-500/40 shadow-lg backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          🔍 Phishing Website Detector
        </h1>

        <form onSubmit={handleScan} className="flex flex-col gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            placeholder="Enter website URL (https://example.com)"
            className="p-3 rounded-lg bg-gray-800 border border-cyan-400/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          />
          <button
            type="submit"
            className="bg-cyan-500 text-black font-semibold py-3 rounded-lg hover:bg-cyan-400 transition-all"
          >
            Scan Website
          </button>
        </form>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-cyan-300 text-center"
          >
            Scanning website... please wait ⚙️
          </motion.div>
        )}

        {status && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`mt-6 text-center text-2xl font-semibold ${getStatusStyle()}`}
          >
            {status === "phishing" && "🚨 This site is likely a Phishing site!"}
            {status === "suspicious" && "⚠️ This site seems Suspicious!"}
            {status === "safe" && "✅ This site appears Safe!"}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
