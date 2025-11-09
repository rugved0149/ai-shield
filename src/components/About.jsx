export default function About() {
  return (
    <section id="about" className="py-20 px-8 bg-white">
      <h2 className="text-4xl font-bold text-center mb-6 text-blue-700">About the Project</h2>
      <p className="max-w-3xl mx-auto text-gray-700 text-center leading-relaxed">
        This AI Security System was developed as part of a research initiative to integrate machine learning,
        behavioral psychology, and rule-based detection under a unified interface. The backend leverages Python,
        TensorFlow Lite, and YARA for rule-based scanning, while the frontend offers intuitive interaction and
        real-time updates using React, Tailwind, and Vite.
      </p>
    </section>
  );
}
