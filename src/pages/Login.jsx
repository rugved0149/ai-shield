import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", email);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-8 rounded-2xl shadow-2xl bg-gray-900/70 border border-cyan-500/40 backdrop-blur-lg w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-cyan-400">AI Shield Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-2 rounded-md bg-black border border-cyan-500/50 text-white focus:ring-2 focus:ring-cyan-400 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-2 rounded-md bg-black border border-cyan-500/50 text-white focus:ring-2 focus:ring-cyan-400 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Log In
          </motion.button>
        </form>
        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-cyan-400 hover:underline">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
}
