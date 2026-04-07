import { Calendar, Clock, Heart, MessageCircle, User } from "lucide-react";

const categoryColors = {
  Design: "bg-blue-100 text-blue-600",
  Development: "bg-green-100 text-green-600",
  Lifestyle: "bg-amber-100 text-amber-600",
  Architecture: "bg-purple-100 text-purple-600",
  Business: "bg-rose-100 text-rose-600",
};

export default function ArticleCard({ article }) {
  const colorClass =
    categoryColors[article.category] || "bg-gray-100 text-gray-600";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group cursor-pointer">
      {/* Thumbnail */}
      <div className="h-44 md:h-48 overflow-hidden relative">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide ${colorClass}`}
        >
          {article.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 md:p-5 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {article.date}
          </span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {article.readTime}
          </span>
        </div>

        <h3 className="font-bold text-gray-900 text-base mb-2 leading-snug group-hover:text-indigo-600 transition-colors">
          {article.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1">
          {article.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <User size={12} />
            {article.author}
          </span>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Heart size={11} />
              {article.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={11} />
              {article.comments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
