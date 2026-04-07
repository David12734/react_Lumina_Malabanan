import ArticleCard from "./ArticleCard";

export default function LatestArticles({ articles }) {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 pb-16 md:pb-20">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">
        Latest Articles
      </h2>

      {articles.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">No articles found.</p>
          <p className="text-sm mt-1">Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
