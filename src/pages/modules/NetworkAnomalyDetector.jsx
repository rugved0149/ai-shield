import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function NetworkAnomalyDetector() {
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);
  const [packets, setPackets] = useState([]);

  const startScan = () => {
    setResults(null);
    setPackets([]);
    setScanning(true);

    // Generate random "packet" visualization
    let tempPackets = [];
    const interval = setInterval(() => {
      tempPackets = [
        ...tempPackets,
        {
          id: Math.random(),
          x: Math.random() * 90 + 5,
          y: Math.random() * 60 + 20,
        },
      ];
      setPackets([...tempPackets]);
    }, 150);

    // End scan and show results
    setTimeout(() => {
      clearInterval(interval);
      setScanning(false);
      const fakeResults = {
        packetsAnalyzed: Math.floor(Math.random() * 5000) + 1500,
        anomaliesDetected: Math.floor(Math.random() * 10),
        foreignIPs: Math.floor(Math.random() * 3),
        riskLevel: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
      };
      setResults(fakeResults);
    }, 3500);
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

  useEffect(() => {
    if (!scanning) setPackets([]);
  }, [scanning]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-3xl w-full text-center relative overflow-hidden backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-4">
          🌐 Network Anomaly Detector
        </h1>
        <p className="text-gray-400 mb-8">
          Simulated AI-based network scan to identify unusual data packets,
          foreign IP access, and abnormal activity patterns.
        </p>

        <button
          onClick={startScan}
          disabled={scanning}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            scanning
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-cyan-500 hover:bg-cyan-400 text-black"
          }`}
        >
          {scanning ? "Scanning Network..." : "Start Network Scan"}
        </button>

        {/* Animated Packet Visualization */}
        <div className="relative mt-10 h-64 bg-gray-950 border border-cyan-500/20 rounded-xl overflow-hidden shadow-inner">
          {packets.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.3, 0.8] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          {!scanning && packets.length === 0 && (
            <p className="text-gray-600 mt-28">No live packets — start a scan</p>
          )}
        </div>

        {/* Scan Results */}
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 text-left"
          >
            <h2 className="text-2xl font-bold text-cyan-400 mb-4 text-center">
              Scan Summary
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div className="p-4 bg-gray-800/60 rounded-lg border border-cyan-500/20">
                <p>📦 Packets Analyzed:</p>
                <p className="text-lg font-semibold text-cyan-400">
                  {results.packetsAnalyzed.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-800/60 rounded-lg border border-cyan-500/20">
                <p>🚨 Anomalies Detected:</p>
                <p className="text-lg font-semibold text-yellow-400">
                  {results.anomaliesDetected}
                </p>
              </div>
              <div className="p-4 bg-gray-800/60 rounded-lg border border-cyan-500/20">
                <p>🌍 Foreign IP Access Attempts:</p>
                <p className="text-lg font-semibold text-red-400">
                  {results.foreignIPs}
                </p>
              </div>
              <div className="p-4 bg-gray-800/60 rounded-lg border border-cyan-500/20">
                <p>🧮 Overall Risk Level:</p>
                <p
                  className={`text-lg font-semibold ${getRiskColor(
                    results.riskLevel
                  )}`}
                >
                  {results.riskLevel}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
