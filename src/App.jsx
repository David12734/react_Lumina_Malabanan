import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedStory from "./components/FeaturedStory";
import LatestArticles from "./components/LatestArticles";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import articles from "./data/articles.json";

const featured = articles.find((a) => a.featured);

export default function App() {
  const [query, setQuery] = useState("");

  const filtered = articles.filter((a) => {
    const q = query.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="font-sans antialiased bg-white min-h-screen">
      <Navbar />
      <section id="home">
        <Hero onSearch={setQuery} />
      </section>
      <section id="articles">
        {!query && <FeaturedStory article={featured} />}
        <LatestArticles articles={filtered} />
      </section>
      <section id="authors">
        <Newsletter />
      </section>
      <section id="about">
        <Footer />
      </section>
    </div>
  );
}
