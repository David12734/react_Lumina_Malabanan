import { Search } from "lucide-react";
import { useState } from "react";

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <section className="bg-gray-50 py-16 md:py-24 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
        Ideas that <span className="text-indigo-500 italic">resonate.</span>
      </h1>
      <p className="text-gray-500 text-base md:text-lg mb-8 max-w-sm md:max-w-md mx-auto">
        Explore stories, thinking, and expertise from writers on any topic.
      </p>

      <div className="max-w-sm md:max-w-md mx-auto relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={16}
        />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search by title or author..."
          className="w-full pl-10 pr-5 py-3 rounded-full border border-gray-200 bg-white text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
        />
      </div>
    </section>
  );
}
