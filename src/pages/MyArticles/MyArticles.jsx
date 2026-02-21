import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";
import "../../styles/article.css";

const MyArticles = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [declineReason, setDeclineReason] = useState("");

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["myArticles", user?.email],
    enabled: !!user?.email,
    queryFn: () => {
      const token = localStorage.getItem("token");
      return fetch(`https://assignment-12-server-wk0d.onrender.com/articles/my?email=${user.email}`, {
        headers: { authorization: `Bearer ${token}` }
      }).then(res => res.json());
    }
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This article will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e63946",
      cancelButtonColor: "#1a1a2e",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const token = localStorage.getItem("token");
        await fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`, {
          method: "DELETE",
          headers: { authorization: `Bearer ${token}` }
        });
        queryClient.invalidateQueries(["myArticles"]);
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          showConfirmButton: false,
          timer: 1500
        });
      }
    });
  };

  const showReason = (reason) => {
    setDeclineReason(reason);
    setShowReasonModal(true);
  };

  if (isLoading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;

  return (
    <div className="my-articles-container">
      <h2>My Articles</h2>

      {articles.length === 0 ? (
        <p style={{ textAlign: "center", color: "#999" }}>No articles found</p>
      ) : (
        <table className="articles-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Status</th>
              <th>isPremium</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article, index) => (
              <tr key={article._id}>
                <td>{index + 1}</td>
                <td>{article.title}</td>
                <td>
                  {article.status === "approved" && (
                    <span className="status-approved">Approved</span>
                  )}
                  {article.status === "pending" && (
                    <span className="status-pending">Pending</span>
                  )}
                  {article.status === "declined" && (
                    <span>
                      <span className="status-declined">Declined </span>
                      <button
                        className="table-btn btn-reason"
                        onClick={() => showReason(article.declineReason)}
                      >
                        Why?
                      </button>
                    </span>
                  )}
                </td>
                <td>{article.isPremium ? "Yes" : "No"}</td>
                <td>
                  <Link
                    to={`/articles/${article._id}`}
                    className="table-btn btn-update"
                    style={{ textDecoration: "none", padding: "6px 14px", borderRadius: "5px" }}
                  >
                    Details
                  </Link>
                  <Link
                    to={`/update-article/${article._id}`}
                    className="table-btn btn-update"
                    style={{ textDecoration: "none", padding: "6px 14px", borderRadius: "5px", marginLeft: "5px" }}
                  >
                    Update
                  </Link>
                  <button
                    className="table-btn btn-delete"
                    onClick={() => handleDelete(article._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showReasonModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", display: "flex",
          alignItems: "center", justifyContent: "center", zIndex: 1000
        }}>
          <div style={{
            background: "#fff", padding: "30px", borderRadius: "10px",
            maxWidth: "500px", width: "90%"
          }}>
            <h3 style={{ marginBottom: "15px", color: "#1a1a2e" }}>Decline Reason</h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>{declineReason}</p>
            <button
              className="submit-btn"
              style={{ marginTop: "20px" }}
              onClick={() => setShowReasonModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyArticles;