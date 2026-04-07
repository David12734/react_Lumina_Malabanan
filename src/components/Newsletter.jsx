import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-gray-900 text-white py-16 md:py-20 px-6 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">
        Weekly insights in your inbox
      </h2>
      <p className="text-gray-400 mb-8 max-w-xl mx-auto text-sm md:text-base">
        Join 25,000+ readers. No spam, just high-quality content on design,
        tech, and culture.
      </p>

      {submitted ? (
        <p className="text-indigo-400 font-medium text-sm">
          🎉 You're subscribed! Thanks for joining.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-3 justify-center max-w-lg mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full sm:flex-1 px-5 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-white text-gray-900 font-semibold text-sm px-6 py-3 rounded-lg hover:bg-indigo-500 hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
}
