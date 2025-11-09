export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center">
      <h1 className="text-6xl font-extrabold mb-4">AI Cyber Defense System</h1>
      <p className="max-w-2xl text-lg text-blue-100 mb-6">
        A next-generation platform integrating Artificial Intelligence, Cyber Threat Intelligence, and Behavioral Analytics 
        to detect, prevent, and respond to digital threats in real-time.
      </p>
      <a
        href="#modules"
        className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl shadow hover:scale-105 transition"
      >
        Explore Modules
      </a>
    </section>
  );
}
