import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl bg-gray-900/60 border border-cyan-500/30 p-10 rounded-2xl shadow-xl backdrop-blur-md"
      >
        <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
          🧠 About AI Shield
        </h1>

        <p className="text-gray-300 leading-relaxed mb-6 text-lg">
          <span className="text-cyan-400 font-semibold">AI Shield</span> is an
          intelligent cybersecurity framework designed to protect users and
          systems through proactive, AI-driven monitoring and analysis.  
          It integrates multiple modules — from malicious file scanning to threat
          intelligence and behavioral analysis — creating a cohesive digital
          defense ecosystem.
        </p>

        <p className="text-gray-400 mb-6">
          This platform demonstrates advanced concepts of:
          <ul className="list-disc list-inside text-gray-400 mt-2 space-y-1">
            <li>AI-assisted threat detection and incident response</li>
            <li>Adaptive behavioral prediction and social engineering detection</li>
            <li>Live network anomaly tracking and data leak monitoring</li>
            <li>Dynamic risk scoring for real-time decision making</li>
          </ul>
        </p>

        <div className="border-t border-cyan-500/20 my-6"></div>

        <h2 className="text-2xl font-semibold text-cyan-300 mb-3">
          💡 Our Mission
        </h2>
        <p className="text-gray-400 mb-8">
          To bring artificial intelligence and cybersecurity together in a
          seamless, interactive platform that empowers individuals, students,
          and professionals to understand, analyze, and respond to digital
          threats intelligently.
        </p>

        <div className="border-t border-cyan-500/20 my-6"></div>

        <h2 className="text-2xl font-semibold text-cyan-300 mb-3">
          👨‍💻 Developer
        </h2>
        <p className="text-gray-400">
          Created by <span className="text-cyan-400 font-semibold">Rugved Suryawanshi</span>  
          — a passionate engineering student exploring AI, cybersecurity,
          and system intelligence through hands-on innovation.
        </p>
      </motion.div>
    </div>
  );
}
