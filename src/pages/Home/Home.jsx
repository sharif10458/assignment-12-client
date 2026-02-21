import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { useAuth } from "../../context/AuthContext";
import "../../styles/home.css";

const Home = () => {
  const { user } = useAuth();
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [publishers, setPublishers] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, premiumUsers: 0, normalUsers: 0 });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("https://assignment-12-server-wk0d.onrender.com/trending-articles")
      .then(res => res.json())
      .then(data => setTrendingArticles(data))
      .catch(() => setTrendingArticles([]));

    fetch("https://assignment-12-server-wk0d.onrender.com/publishers")
      .then(res => res.json())
      .then(data => setPublishers(data))
      .catch(() => setPublishers([]));

    fetch("https://assignment-12-server-wk0d.onrender.com/statistics")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => {});

    if (!user) {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  return (
    <div>
      {showModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.6)", display: "flex",
          alignItems: "center", justifyContent: "center", zIndex: 1000
        }}>
          <div style={{
            background: "#fff", padding: "40px", borderRadius: "12px",
            maxWidth: "450px", width: "90%", textAlign: "center"
          }}>
            <h2 style={{ color: "#1a1a2e", marginBottom: "15px" }}>
              Unlock Premium Content!
            </h2>
            <p style={{ color: "#666", marginBottom: "25px", lineHeight: "1.6" }}>
              Get access to exclusive premium articles and unlimited posting with our subscription plans.
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <Link
                to="/subscription"
                onClick={() => setShowModal(false)}
                style={{
                  padding: "12px 25px", background: "#e63946", color: "#fff",
                  borderRadius: "6px", textDecoration: "none", fontWeight: "600"
                }}
              >
                Subscribe Now
              </Link>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "12px 25px", background: "#f0f0f0", color: "#333",
                  border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer"
                }}
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="hero-section">
        <div className="hero-content">
          <h1>Stay Informed with <span>NewsDaily</span></h1>
          <p>Your trusted source for breaking news, trending stories, and in-depth analysis from around the world.</p>
          <Link to="/all-articles" className="hero-btn">Explore Articles</Link>
        </div>
      </section>

      <section className="trending-section">
        <h2 className="section-title">Trending Articles</h2>
        <p className="section-subtitle">Most viewed articles right now</p>
        <div className="trending-slider">
          {trendingArticles.length > 0 ? (
            trendingArticles.map(article => (
              <div className="trending-card" key={article._id}>
                <img src={article.image} alt={article.title} />
                <div className="trending-card-body">
                  <span className="trending-tag">{article.publisher}</span>
                  <h3>{article.title}</h3>
                  <p>{article.description?.slice(0, 80)}...</p>
                  <span className="trending-views">{article.views || 0} views</span>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "#999", gridColumn: "1/-1", textAlign: "center" }}>
              No trending articles yet
            </p>
          )}
        </div>
      </section>

      <section className="publishers-section">
        <h2 className="section-title">Our Publishers</h2>
        <p className="section-subtitle">Trusted news sources we work with</p>
        <div className="publishers-grid">
          {publishers.length > 0 ? (
            publishers.map(pub => (
              <div className="publisher-card" key={pub._id}>
                <img src={pub.logo} alt={pub.name} />
                <p>{pub.name}</p>
              </div>
            ))
          ) : (
            <p style={{ color: "#999", gridColumn: "1/-1", textAlign: "center" }}>
              No publishers yet
            </p>
          )}
        </div>
      </section>

      <section className="statistics-section">
        <h2 className="section-title">Our Statistics</h2>
        <p className="section-subtitle">Growing every day</p>
        <div className="stats-grid">
          <div className="stat-card">
            <h2><CountUp end={stats.totalUsers} duration={2.5} /></h2>
            <p>Total Users</p>
          </div>
          <div className="stat-card">
            <h2><CountUp end={stats.normalUsers} duration={2.5} /></h2>
            <p>Normal Users</p>
          </div>
          <div className="stat-card">
            <h2><CountUp end={stats.premiumUsers} duration={2.5} /></h2>
            <p>Premium Users</p>
          </div>
        </div>
      </section>

      <section className="plans-section">
        <h2 className="section-title">Choose Your Plan</h2>
        <p className="section-subtitle">Get access to premium content</p>
        <div className="plans-grid">
          <div className="plan-card">
            <span className="plan-badge">Free For 1 Month</span>
            <h3>Premium Individual</h3>
            <div className="plan-price">FREE <span>/per month</span></div>
            <ul className="plan-features">
              <li>1 Premium account</li>
              <li>Cancel anytime</li>
              <li>Access to all free articles</li>
            </ul>
            <Link to="/subscription" className="plan-btn">Try free for 1 month</Link>
          </div>

          <div className="plan-card featured">
            <h3>Premium Duo</h3>
            <div className="plan-price">$14.99 <span>/per month</span></div>
            <ul className="plan-features">
              <li>2 Premium accounts</li>
              <li>Cancel anytime</li>
              <li>Access to all premium articles</li>
              <li>Unlimited article posting</li>
            </ul>
            <Link to="/subscription" className="plan-btn">Get Premium Duo</Link>
          </div>

          <div className="plan-card">
            <h3>Premium Family</h3>
            <div className="plan-price">$16.99 <span>/per month</span></div>
            <ul className="plan-features">
              <li>Up to 6 Premium accounts</li>
              <li>Cancel anytime</li>
              <li>Access to all premium articles</li>
              <li>Unlimited article posting</li>
            </ul>
            <Link to="/subscription" className="plan-btn">Get Premium Family</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;