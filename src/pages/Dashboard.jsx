import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const modules = [
  "Malicious File Checker",
  "Phishing Website Detector",
  "Emotional Tone Analyzer",
  "Dynamic Risk Scoring",
  "AI Pattern Analyzer",
  "Behavior Prediction",
  "Incident Report Generator",
  "Network Anomaly Detector",
  "Data Leak Monitor",
  "Threat Intelligence Feed",
  "User Safety Advisor",
  "System Integrity Scanner",
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold text-center text-cyan-400 mb-10">
        AI Shield Dashboard
      </h1>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {modules.map((module, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-gray-900/60 border border-cyan-500/40 rounded-2xl shadow-lg cursor-pointer hover:shadow-cyan-500/30"
            onClick={() => navigate(`/module/${i}`)}
          >
            <h2 className="text-xl font-semibold text-cyan-400 mb-2">
              {module}
            </h2>
            <p className="text-gray-400 text-sm">
              Click to explore this module’s AI-powered capabilities.
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
