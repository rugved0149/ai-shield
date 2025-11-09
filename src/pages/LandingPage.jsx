import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="text-white bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="h-[90vh] flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold text-cyan-400 mb-4"
        >
          Welcome to <span className="text-white">AI Shield</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 max-w-2xl"
        >
          A next-generation AI security system integrating threat detection,
          phishing prevention, emotional analysis, and more.
        </motion.p>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-6 bg-gray-900/70">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-10">
          Core Features
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            "Real-time Threat Detection",
            "AI-Driven Phishing Analysis",
            "User Emotion and Tone Analysis",
          ].map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800/70 border border-cyan-500/30 rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{f}</h3>
              <p className="text-gray-400 text-sm">
                Cutting-edge AI models continuously learn and adapt to detect
                complex cyber threats.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold text-purple-400 mb-4">About Us</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          AI Shield is a unified platform built for cyber defense enthusiasts,
          combining machine learning, NLP, and pattern recognition to identify
          and neutralize digital threats efficiently.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-center px-6">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">Contact</h2>
        <p className="text-gray-400 mb-6">Have questions or ideas? Reach out.</p>
        <form className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-md bg-black border border-cyan-500/40 text-white"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-md bg-black border border-cyan-500/40 text-white"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full p-3 rounded-md bg-black border border-cyan-500/40 text-white"
          ></textarea>
          <button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-6 rounded-md"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
