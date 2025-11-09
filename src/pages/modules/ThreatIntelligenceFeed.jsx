import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ThreatIntelligenceFeed() {
  const [feed, setFeed] = useState([]);
  const [filter, setFilter] = useState("All");

  const severities = ["Low", "Medium", "High"];

  const randomIPs = [
    "192.168.1.45",
    "185.221.78.10",
    "103.54.98.200",
    "8.8.8.8",
    "91.210.47.66",
    "172.16.5.12",
  ];

  const randomThreats = [
    "Phishing domain detected",
    "Unusual login attempt",
    "Malware beacon activity",
    "Suspicious API traffic",
    "SQL injection pattern found",
    "Data exfiltration alert",
    "Zero-day exploit detected",
    "Anomalous DNS tunneling",
  ];

  const randomRegion = [
    "Europe",
    "North America",
    "Asia-Pacific",
    "South America",
    "Middle East",
    "Africa",
  ];

  // Generate random feed entries
  const generateAlert = () => {
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const entry = {
      id: Date.now(),
      ip: randomIPs[Math.floor(Math.random() * randomIPs.length)],
      message: randomThreats[Math.floor(Math.random() * randomThreats.length)],
      region: randomRegion[Math.floor(Math.random() * randomRegion.length)],
      severity,
      time: new Date().toLocaleTimeString(),
    };
    setFeed((prev) => [entry, ...prev.slice(0, 30)]); // keep max 30 alerts
  };

  // Generate alerts periodically
  useEffect(() => {
    const interval = setInterval(() => {
      generateAlert();
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (level) => {
    switch (level) {
      case "Low":
        return "text-green-400 border-green-400/30";
      case "Medium":
        return "text-yellow-400 border-yellow-400/30";
      case "High":
        return "text-red-400 border-red-400/30";
      default:
        return "text-gray-300";
    }
  };

  const filteredFeed =
    filter === "All" ? feed : feed.filter((f) => f.severity === filter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-start p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-8 w-full max-w-5xl backdrop-blur-md"
      >
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-cyan-400 mb-4 md:mb-0">
            🛰️ Threat Intelligence Feed
          </h1>

          {/* Filter Buttons */}
          <div className="flex gap-3">
            {["All", ...severities].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                  filter === s
                    ? "bg-cyan-500 text-black border-cyan-400"
                    : "bg-gray-800 border-gray-700 text-gray-300 hover:border-cyan-400/40"
                } transition-all`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex items-center justify-center mb-4">
          <motion.div
            className="w-3 h-3 rounded-full bg-cyan-400 mr-2"
            animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          />
          <span className="text-gray-400 text-sm">AI Watchtower Active</span>
        </div>

        {/* Feed Container */}
        <div className="overflow-y-auto max-h-[60vh] border-t border-cyan-500/20 pt-4 scrollbar-thin scrollbar-thumb-cyan-500/40 scrollbar-track-gray-800/30">
          {filteredFeed.length > 0 ? (
            filteredFeed.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`flex justify-between items-center border-l-4 p-3 mb-3 rounded-lg bg-gray-800/50 ${getSeverityColor(
                  alert.severity
                )}`}
              >
                <div>
                  <p className="text-cyan-400 font-semibold">
                    {alert.message}
                  </p>
                  <p className="text-gray-400 text-sm">
                    IP: {alert.ip} • Region: {alert.region}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${getSeverityColor(alert.severity)}`}>
                    {alert.severity}
                  </p>
                  <p className="text-xs text-gray-500">{alert.time}</p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-500 text-center mt-4">
              No alerts available.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
