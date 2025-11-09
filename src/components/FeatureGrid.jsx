export default function FeatureGrid() {
  const features = [
    {
      title: "AI-Powered Threat Detection",
      desc: "Detects malicious files, phishing sites, and suspicious patterns using deep learning and YARA-based analysis.",
    },
    {
      title: "Dynamic Risk Scoring",
      desc: "Calculates adaptive risk levels based on login behavior, file reputation, and sentiment cues.",
    },
    {
      title: "Human-Centric Security Insights",
      desc: "Analyzes emotional and linguistic cues to detect social engineering and manipulation attempts.",
    },
  ];

  return (
    <section id="features" className="py-20 px-8 grid md:grid-cols-3 gap-8 bg-gray-50">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center border border-gray-100"
        >
          <h3 className="text-2xl font-semibold mb-3 text-blue-600">{f.title}</h3>
          <p className="text-gray-600">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
