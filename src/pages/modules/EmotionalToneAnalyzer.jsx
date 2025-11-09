import { useState } from "react";
import { motion } from "framer-motion";

export default function EmotionalToneAnalyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);

    // Simulate AI tone analysis delay
    setTimeout(() => {
      const tones = ["Positive", "Neutral", "Negative", "Urgent", "Manipulative"];
      const randomTone = tones[Math.floor(Math.random() * tones.length)];
      setResult(randomTone);
      setLoading(false);
    }, 2000);
  };

  const toneColors = {
    Positive: "text-green-400",
    Neutral: "text-gray-300",
    Negative: "text-red-400",
    Urgent: "text-yellow-400",
    Manipulative: "text-purple-400",
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-gray-900/50 p-8 rounded-2xl border border-cyan-500/40 shadow-lg backdrop-blur-md"
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          🧠 Emotional Tone Analyzer
        </h1>

        <form onSubmit={handleAnalyze} className="flex flex-col gap-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Paste the message, email, or text here..."
            className="p-3 rounded-lg bg-gray-800 border border-cyan-400/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          />
          <button
            type="submit"
            className="bg-cyan-500 text-black font-semibold py-3 rounded-lg hover:bg-cyan-400 transition-all"
          >
            Analyze Tone
          </button>
        </form>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-cyan-300 text-center"
          >
            Analyzing emotions... please wait 💭
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`mt-6 text-center text-2xl font-semibold ${toneColors[result]}`}
          >
            {result === "Positive" && "😊 Positive tone detected — seems trustworthy!"}
            {result === "Neutral" && "😐 Neutral tone — no emotional bias found."}
            {result === "Negative" && "⚠️ Negative tone — might be aggressive or discouraging."}
            {result === "Urgent" && "🚨 Urgent tone — could indicate scam or manipulation!"}
            {result === "Manipulative" && "🕵️ Manipulative tone — potential social engineering risk!"}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
