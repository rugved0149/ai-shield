import { useState } from "react";
import { motion } from "framer-motion";

export default function IncidentReportGenerator() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateReport = () => {
    setLoading(true);
    setReport(null);

    // Simulate data fetching and compilation delay
    setTimeout(() => {
      const fakeData = {
        timestamp: new Date().toLocaleString(),
        modules: [
          {
            name: "Malicious File Checker",
            result: Math.random() > 0.7 ? "Malicious File Detected" : "Clean File",
            severity: Math.floor(Math.random() * 10) + 1,
          },
          {
            name: "Phishing Detector",
            result:
              Math.random() > 0.5 ? "Suspicious Link Found" : "No Phishing Indicators",
            severity: Math.floor(Math.random() * 10) + 1,
          },
          {
            name: "Emotional Tone Analyzer",
            result:
              Math.random() > 0.5 ? "Manipulative Tone" : "Neutral / Positive Message",
            severity: Math.floor(Math.random() * 10) + 1,
          },
          {
            name: "Dynamic Risk Scoring",
            result: `${Math.floor(Math.random() * 100)} / 100 Risk Score`,
            severity: Math.floor(Math.random() * 10) + 1,
          },
          {
            name: "Behavior Prediction",
            result:
              Math.random() > 0.5 ? "Potential Insider Threat" : "Normal Behavior",
            severity: Math.floor(Math.random() * 10) + 1,
          },
        ],
        aiNotes:
          Math.random() > 0.5
            ? "⚠️ Elevated risk observed across multiple modules. Immediate review recommended."
            : "✅ Overall system behavior appears normal. Continue monitoring for changes.",
      };
      setReport(fakeData);
      setLoading(false);
    }, 2500);
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `incident_report_${Date.now()}.json`;
    a.click();
  };

  const getSeverityColor = (level) => {
    if (level < 4) return "text-green-400";
    if (level < 7) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-gray-900/70 border border-cyan-500/40 rounded-2xl shadow-xl p-10 max-w-3xl w-full backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          🧾 Incident Report Generator
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Automatically compiles and summarizes recent AI module analyses into a
          structured incident report.
        </p>

        <div className="flex justify-center mb-8">
          <button
            onClick={generateReport}
            disabled={loading}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              loading
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-cyan-500 hover:bg-cyan-400 text-black"
            }`}
          >
            {loading ? "Generating Report..." : "Generate New Report"}
          </button>
        </div>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-center text-cyan-300"
          >
            Compiling incident data from all AI modules... ⚙️
          </motion.div>
        )}

        {report && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-6"
          >
            <div className="text-gray-300 mb-6 text-center">
              <p>
                <span className="text-cyan-400 font-semibold">Generated On:</span>{" "}
                {report.timestamp}
              </p>
            </div>

            <div className="grid gap-4">
              {report.modules.map((mod, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-gray-800/60 border border-cyan-500/20"
                >
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">
                    {mod.name}
                  </h3>
                  <p className="text-gray-400 mb-1">
                    <span className="font-semibold text-gray-300">Result:</span>{" "}
                    {mod.result}
                  </p>
                  <p className={`font-semibold ${getSeverityColor(mod.severity)}`}>
                    Severity Level: {mod.severity}/10
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gray-800/50 p-4 rounded-lg border border-cyan-500/30">
              <h4 className="text-xl font-semibold mb-2 text-cyan-300">AI Notes:</h4>
              <p
                className={`${
                  report.aiNotes.includes("⚠️")
                    ? "text-yellow-400"
                    : "text-green-400"
                }`}
              >
                {report.aiNotes}
              </p>
            </div>

            <div className="flex justify-center mt-8">
              <button
                onClick={downloadJSON}
                className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg font-semibold transition-all"
              >
                Download JSON Report
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
