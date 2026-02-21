import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#1a1a2e",
      color: "#fff",
      textAlign: "center",
      padding: "20px"
    }}>
      <h1 style={{ fontSize: "120px", color: "#e63946", margin: "0", lineHeight: "1" }}>404</h1>
      <h2 style={{ fontSize: "28px", margin: "15px 0" }}>Page Not Found</h2>
      <p style={{ color: "#aaa", fontSize: "16px", marginBottom: "30px" }}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" style={{
        padding: "12px 30px",
        background: "#e63946",
        color: "#fff",
        borderRadius: "6px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "16px"
      }}>
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;