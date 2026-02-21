import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import "../../styles/article.css";

const ArticleDetails = () => {
  const { id } = useParams();

  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: () =>
      fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`).then(res => res.json())
  });

  useEffect(() => {
    if (id) {
      fetch(`https://assignment-12-server-wk0d.onrender.com/articles/view/${id}`, { method: "PATCH" });
    }
  }, [id]);

  if (isLoading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
  if (!article) return <div style={{ textAlign: "center", padding: "50px" }}>Article not found</div>;

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <div style={{
        background: "#fff",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
      }}>
        <img
          src={article.image}
          alt={article.title}
          style={{ width: "100%", height: "400px", objectFit: "cover" }}
        />
        <div style={{ padding: "30px" }}>
          <p style={{ color: "#e63946", fontWeight: "600", marginBottom: "10px" }}>
            {article.publisher}
          </p>
          <h1 style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "15px" }}>
            {article.title}
          </h1>
          <div style={{ display: "flex", gap: "15px", marginBottom: "20px", color: "#999", fontSize: "14px" }}>
            <span>By {article.authorName}</span>
            <span>{article.views || 0} views</span>
          </div>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#444" }}>
            {article.description}
          </p>
          {article.tags?.length > 0 && (
            <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {article.tags.map(tag => (
                <span key={tag} style={{
                  padding: "4px 12px",
                  background: "#f0f0f0",
                  borderRadius: "20px",
                  fontSize: "13px",
                  color: "#555"
                }}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleDetails;