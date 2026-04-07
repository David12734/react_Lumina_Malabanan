import { Clock, ArrowRight } from "lucide-react";

export default function FeaturedStory({ article }) {
  if (!article) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 border-t-2 border-gray-800"></div>
        <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
          Featured Story
        </span>
      </div>

      <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
        {/* Image */}
        <div className="w-full md:w-5/12 h-52 md:h-auto overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="md:w-7/12 p-5 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock size={12} />
                {article.readTime}
              </span>
            </div>
            <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3 leading-snug">
              {article.title}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between mt-5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs md:text-sm font-bold">
                {article.authorInitial}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {article.author}
                </p>
                <p className="text-xs text-gray-400">{article.date}</p>
              </div>
            </div>
            <button className="flex items-center gap-1 text-sm text-gray-700 font-medium hover:text-indigo-600 transition-colors group">
              Read Article
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
