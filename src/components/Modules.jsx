export default function Modules() {
  const modules = [
    {
      group: "🧠 Core AI Modules",
      items: [
        "Malicious File Checker – Static scanning with YARA rules and regex metadata analysis.",
        "Phishing Website Detector – ML classifier trained on URL, HTML, and NLP features.",
        "Social Engineering & Emotion Detector – Identifies deceptive tone in text.",
        "Dynamic Risk Scoring Engine – Combines all module outputs for real-time score."
      ]
    },
    {
      group: "🔍 Extended Detection Modules",
      items: [
        "Network Intrusion Pattern Detector – Lightweight heuristic anomaly tracking.",
        "Keylog / Script Analyzer – Detects harmful code fragments using AST parsing.",
        "Behavior-based Malware Profiling – Maps user or file actions for anomalies.",
      ]
    },
    {
      group: "📊 User-end Intelligence Modules",
      items: [
        "Incident Visualization Dashboard – Renders risk heatmaps and scan results.",
        "User Interaction Risk Monitor – Tracks login and typing sentiment changes.",
        "AI Chat-based Security Advisor – Simplified natural language risk explanation.",
      ]
    },
    {
      group: "⚙️ Future Integrations",
      items: [
        "RAG-based AI Assistant for Threat Intelligence Queries.",
        "Federated Security Learning – Model updates without sharing private data.",
      ]
    },
  ];

  return (
    <section id="modules" className="py-24 px-8 bg-gradient-to-b from-gray-100 to-white">
      <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">System Modules</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {modules.map((m, i) => (
          <div key={i} className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
            <h3 className="text-xl font-bold mb-4 text-blue-600">{m.group}</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              {m.items.map((it, j) => <li key={j}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
