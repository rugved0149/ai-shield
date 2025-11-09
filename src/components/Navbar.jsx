import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const location = useLocation();
  const [showModules, setShowModules] = useState(false);

  const linkClass = (path) =>
    `transition-colors duration-300 hover:text-cyan-400 ${
      location.pathname === path ? "text-cyan-400 font-semibold" : "text-gray-300"
    }`;

  return (
    <nav className="relative flex justify-between items-center px-8 py-4 bg-gray-950 border-b border-gray-800 shadow-lg">
      {/* Logo */}
      <h2 className="text-2xl font-bold text-cyan-400">AI Shield</h2>

      {/* Navigation Links */}
      <div className="flex gap-8 text-lg items-center relative">
        <Link to="/" className={linkClass("/")}>
          Home
        </Link>

        <Link to="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>

        {/* Dropdown for Modules */}
        <div
          className="relative"
          onMouseEnter={() => setShowModules(true)}
          onMouseLeave={() => setShowModules(false)}
        >
          <button
            className={`hover:text-cyan-400 ${showModules ? "text-cyan-400" : "text-gray-300"}`}
          >
            Modules ▾
          </button>

          <AnimatePresence>
            {showModules && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="absolute left-0 mt-2 w-56 bg-gray-900 border border-cyan-500/30 rounded-xl shadow-lg z-50"
              >
                <Link
                  to="/module/0"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400 rounded-t-xl"
                >
                  🧬 Malicious File Checker
                </Link>
                <Link
                   to="/module/2"
                   className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400 rounded-b-xl"
                  >🧠 Emotional Tone Analyzer
                  </Link>
                  <Link
                  to="/module/3"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                  >
                  🧮 Dynamic Risk Scoring
                </Link>
                <Link
                  to="/module/1"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🔍 Phishing Website Detector
                </Link>
                <Link
                  to="/module/7"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🌐 Network Anomaly Detector
                </Link>
                <Link
                  to="/module/8"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🔐 Data Leak Monitor
                </Link>
                <Link
                  to="/module/9"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🛰️ Threat Intelligence Feed
                </Link>
                <Link
                  to="/module/10"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🛡️ User Safety Advisor
                </Link>
                <Link
                  to="/module/11"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🧩 System Integrity Scanner
                </Link>
                <Link
                  to="/module/4"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🧬 AI Pattern Analyzer
                </Link>
                <Link
                  to="/module/6"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🧾 Incident Report Generator
                </Link>
                <Link
                  to="/module/5"
                  className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                >
                  🔮 Behavior Prediction
                </Link>


                {/* Add more modules below */}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link to="/about" className={linkClass("/about")}>
          About
        </Link>
        <Link to="/contact" className={linkClass("/contact")}>
          Contact
        </Link>
      </div>

      {/* Auth Buttons */}
      <div className="flex gap-4">
        <Link
          to="/login"
          className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition-all"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition-all"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
