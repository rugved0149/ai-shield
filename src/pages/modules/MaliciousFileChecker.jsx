import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MaliciousFileChecker() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const simulateScan = async () => {
    if (!file) return alert("Please upload a file first!");
    setScanning(true);
    setResult(null);

    // Simulate scanning process
    await new Promise((r) => setTimeout(r, 2500));

    // Dummy result logic
    const fakeResult =
      Math.random() > 0.7
        ? { status: "malicious", threat: "Trojan.Generic.Fake", severity: "High" }
        : { status: "clean", threat: "None", severity: "Low" };

    setResult(fakeResult);
    setScanning(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8">
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => navigate("/dashboard")}
        className="absolute top-6 left-6 flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
      >
        <ArrowLeft size={20} /> Back
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-gray-900/70 border border-cyan-500/40 p-10 rounded-2xl shadow-lg max-w-md w-full text-center"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          Malicious File Checker
        </h1>

        <label className="block text-gray-400 mb-3">Upload file to scan</label>
        <input
          type="file"
          onChange={handleFileChange}
          className="w-full p-2 rounded-md bg-black border border-cyan-600/50 text-gray-300 cursor-pointer"
        />

        {file && (
          <p className="text-sm text-gray-500 mt-2">
            Selected: {file.name}
          </p>
        )}

        <button
          onClick={simulateScan}
          disabled={scanning}
          className={`mt-6 w-full py-2 rounded-md font-semibold ${
            scanning
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-cyan-600 hover:bg-cyan-700 text-white"
          }`}
        >
          {scanning ? "Scanning..." : "Start Scan"}
        </button>

        {scanning && (
          <motion.div
            className="mt-6 text-cyan-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            <span className="animate-pulse">🔍 Scanning in progress...</span>
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="mt-8 text-left bg-gray-800/60 border border-cyan-600/30 p-4 rounded-lg"
          >
            <h2 className="text-xl font-semibold mb-2">Scan Result:</h2>
            <p>
              <span className="font-bold text-cyan-400">Status:</span>{" "}
              {result.status === "clean" ? (
                <span className="text-green-400">Clean ✅</span>
              ) : (
                <span className="text-red-400">Malicious ⚠️</span>
              )}
            </p>
            <p>
              <span className="font-bold text-cyan-400">Threat:</span>{" "}
              {result.threat}
            </p>
            <p>
              <span className="font-bold text-cyan-400">Severity:</span>{" "}
              {result.severity}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
