import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import MaliciousFileChecker from "./pages/modules/MaliciousFileChecker";
import PhishingDetector from "./pages/modules/PhishingDetector";
import EmotionalToneAnalyzer from "./pages/modules/EmotionalToneAnalyzer";
import DynamicRiskScoring from "./pages/modules/DynamicRiskScoring";
import AIPatternAnalyzer from "./pages/modules/AIPatternAnalyzer";
import BehaviorPrediction from "./pages/modules/BehaviorPrediction";
import IncidentReportGenerator from "./pages/modules/IncidentReportGenerator";
import NetworkAnomalyDetector from "./pages/modules/NetworkAnomalyDetector";
import DataLeakMonitor from "./pages/modules/DataLeakMonitor";
import ThreatIntelligenceFeed from "./pages/modules/ThreatIntelligenceFeed";
import UserSafetyAdvisor from "./pages/modules/UserSafetyAdvisor";
import SystemIntegrityScanner from "./pages/modules/SystemIntegrityScanner";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/module/11" element={<SystemIntegrityScanner />} />
        <Route path="/module/10" element={<UserSafetyAdvisor />} />
        <Route path="/module/9" element={<ThreatIntelligenceFeed />} />
        <Route path="/module/8" element={<DataLeakMonitor />} />
        <Route path="/module/7" element={<NetworkAnomalyDetector />} />
        <Route path="/module/6" element={<IncidentReportGenerator />} />
        <Route path="/module/5" element={<BehaviorPrediction />} />
        <Route path="/module/4" element={<AIPatternAnalyzer />} />
        <Route path="/module/3" element={<DynamicRiskScoring />} />
        <Route path="/module/2" element={<EmotionalToneAnalyzer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/module/1" element={<PhishingDetector />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ✅ Added route for module */}
        <Route path="/module/0" element={<MaliciousFileChecker />} />
      </Routes>
    </Router>
  );
}
