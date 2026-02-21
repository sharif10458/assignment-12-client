import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import "../../styles/article.css";

const AllArticles = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [publisher, setPublisher] = useState("");
  const [tag, setTag] = useState("");

  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: () =>
      fetch("https://assignment-12-server-wk0d.onrender.com/publishers").then(res => res.json())
  });

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["articles", search, publisher, tag],
    queryFn: () => {
      let url = `https://assignment-12-server-wk0d.onrender.com/articles?`;
      if (search) url += `search=${search}&`;
      if (publisher) url += `publisher=${publisher}&`;
      if (tag) url += `tags=${tag}&`;
      return fetch(url).then(res => res.json());
    }
  });

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser", user?.email],
    enabled: !!user?.email,
    queryFn: () =>
      fetch(`https://assignment-12-server-wk0d.onrender.com/users`).then(res => res.json()).then(users =>
        users.find(u => u.email === user.email)
      )
  });

  const isPremiumUser = currentUser?.premiumTaken &&
    new Date() < new Date(currentUser.premiumTaken);

  if (isLoading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;

  return (
    <div className="all-articles-container">
      <h2>All Articles</h2>
      <p className="section-subtitle">Browse all approved articles</p>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={publisher} onChange={e => setPublisher(e.target.value)}>
          <option value="">All Publishers</option>
          {publishers.map(pub => (
            <option key={pub._id} value={pub.name}>{pub.name}</option>
          ))}
        </select>
        <select value={tag} onChange={e => setTag(e.target.value)}>
          <option value="">All Tags</option>
          <option value="politics">Politics</option>
          <option value="sports">Sports</option>
          <option value="technology">Technology</option>
          <option value="health">Health</option>
          <option value="business">Business</option>
          <option value="entertainment">Entertainment</option>
          <option value="science">Science</option>
          <option value="world">World</option>
        </select>
      </div>

      <div className="articles-grid">
        {articles.length > 0 ? articles.map(article => (
          <div
            key={article._id}
            className={`article-card ${article.isPremium ? "premium-card" : ""}`}
          >
            <img src={article.image} alt={article.title} />
            <div className="article-card-body">
              {article.isPremium && <span className="premium-badge">Premium</span>}
              <p className="article-publisher">{article.publisher}</p>
              <h3>{article.title}</h3>
              <p>{article.description?.slice(0, 100)}...</p>
              {article.isPremium && !isPremiumUser ? (
                <button className="details-btn" disabled>Subscribe to Read</button>
              ) : (
                <Link to={`/articles/${article._id}`} className="details-btn">
                  Read More
                </Link>
              )}
            </div>
          </div>
        )) : (
          <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#999" }}>
            No articles found
          </p>
        )}
      </div>
    </div>
  );
};

export default AllArticles;