import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function SystemIntegrityScanner() {
  const [scanning, setScanning] = useState(false);
  const [integrity, setIntegrity] = useState(null);
  const [logs, setLogs] = useState([]);

  const runScan = () => {
    setScanning(true);
    setIntegrity(null);
    setLogs([]);
    const newLogs = [];

    const scanPhases = [
      "Checking system files...",
      "Validating OS registry signatures...",
      "Analyzing configuration changes...",
      "Scanning for rootkit indicators...",
      "Verifying access control and permissions...",
    ];

    // Simulate progressive scanning logs
    let phaseIndex = 0;
    const interval = setInterval(() => {
      if (phaseIndex < scanPhases.length) {
        newLogs.push(scanPhases[phaseIndex]);
        setLogs([...newLogs]);
        phaseIndex++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    // Simulate result
    setTimeout(() => {
      const integrityScore = Math.floor(Math.random() * 41) + 60; // 60–100
      const compromised = integrityScore < 75;
      setIntegrity({
        score: integrityScore,
        status: compromised ? "Potential Tampering Detected" : "System Stable",
        risk: compromised ? "High" : "Low",
      });
      setScanning(false);
    }, 5500);
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case "High":
        return "text-red-400";
      case "Low":
        return "text-green-400";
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
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-3xl w-full backdrop-blur-md text-center"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          🧩 System Integrity Scanner
        </h1>

        <p className="text-gray-400 mb-8">
          Analyze system components for unauthorized changes, corrupted
          configurations, or tampering attempts.
        </p>

        <button
          onClick={runScan}
          disabled={scanning}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            scanning
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-cyan-500 hover:bg-cyan-400 text-black"
          }`}
        >
          {scanning ? "Scanning System..." : "Run Integrity Scan"}
        </button>

        {/* Scanning Logs */}
        {scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-8 bg-gray-800/50 border border-cyan-500/20 rounded-lg p-4 text-left max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-cyan-400/30"
          >
            {logs.map((log, index) => (
              <motion.p
                key={index}
                className="text-cyan-300 text-sm mb-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                {log}
              </motion.p>
            ))}
          </motion.div>
        )}

        {/* Result Display */}
        {integrity && !scanning && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-10 text-center"
          >
            {/* Circular Progress Gauge */}
            <div className="relative w-44 h-44 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="88"
                  cy="88"
                  r="75"
                  stroke="#1f2937"
                  strokeWidth="10"
                  fill="none"
                />
                <motion.circle
                  cx="88"
                  cy="88"
                  r="75"
                  stroke={
                    integrity.risk === "High" ? "#ef4444" : "#22c55e"
                  }
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 470" }}
                  animate={{
                    strokeDasharray: `${(470 * integrity.score) / 100} 470`,
                  }}
                  transition={{ duration: 1.4 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-cyan-400">
                  {integrity.score}%
                </span>
                <p className="text-gray-400 text-sm">Integrity</p>
              </div>
            </div>

            <h2 className={`text-xl font-semibold ${getRiskColor(integrity.risk)}`}>
              {integrity.status}
            </h2>

            <p className="text-gray-400 mt-2">
              Risk Level:{" "}
              <span className={getRiskColor(integrity.risk)}>
                {integrity.risk}
              </span>
            </p>

            <div className="mt-6 bg-gray-800/50 p-4 rounded-lg border border-cyan-500/30 text-sm text-gray-300">
              {integrity.risk === "High" ? (
                <p>
                  🚨 Unauthorized changes detected in system core files. Review
                  integrity logs and restore from backup immediately.
                </p>
              ) : (
                <p>
                  ✅ System integrity verified. No suspicious alterations or
                  tampering detected.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
