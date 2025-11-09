export default function Contact() {
  return (
    <section id="contact" className="py-24 px-8 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">Contact Us</h2>
      <p className="text-gray-600 mb-8">
        Have suggestions or want to collaborate? Let’s talk security innovation.
      </p>
      <form className="max-w-lg mx-auto flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border p-3 rounded-lg" />
        <input type="email" placeholder="Your Email" className="border p-3 rounded-lg" />
        <textarea placeholder="Your Message" className="border p-3 rounded-lg" rows="4"></textarea>
        <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
