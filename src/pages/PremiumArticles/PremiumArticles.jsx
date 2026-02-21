import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import "../../styles/article.css";

const PremiumArticles = () => {
  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["premiumArticles"],
    queryFn: () =>
      fetch("https://assignment-12-server-wk0d.onrender.com/premium-articles").then(res => res.json())
  });

  if (isLoading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;

  return (
    <div className="all-articles-container">
      <h2>Premium Articles</h2>
      <p className="section-subtitle">Exclusive content for premium members</p>

      <div className="articles-grid">
        {articles.length > 0 ? articles.map(article => (
          <div key={article._id} className="article-card premium-card">
            <img src={article.image} alt={article.title} />
            <div className="article-card-body">
              <span className="premium-badge">Premium</span>
              <p className="article-publisher">{article.publisher}</p>
              <h3>{article.title}</h3>
              <p>{article.description?.slice(0, 100)}...</p>
              <Link to={`/articles/${article._id}`} className="details-btn">
                Read More
              </Link>
            </div>
          </div>
        )) : (
          <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#999" }}>
            No premium articles yet
          </p>
        )}
      </div>
    </div>
  );
};

export default PremiumArticles;