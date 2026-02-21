import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import "../../styles/dashboard.css";

const AllArticlesAdmin = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [declineId, setDeclineId] = useState(null);
  const [declineReason, setDeclineReason] = useState("");
  const articlesPerPage = 10;

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["allArticlesAdmin"],
    queryFn: () => {
      const token = localStorage.getItem("token");
      return fetch("https://assignment-12-server-wk0d.onrender.com/articles/all", {
        headers: { authorization: `Bearer ${token}` }
      }).then(res => res.json());
    }
  });

  const totalPages = Math.ceil(articles.length / articlesPerPage);
  const currentArticles = articles.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage
  );

  const updateArticle = async (id, data) => {
    const token = localStorage.getItem("token");
    await fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    queryClient.invalidateQueries(["allArticlesAdmin"]);
  };

  const handleApprove = (id) => {
    updateArticle(id, { status: "approved" });
    Swal.fire({ icon: "success", title: "Article Approved!", showConfirmButton: false, timer: 1500 });
  };

  const handleDecline = async () => {
    await updateArticle(declineId, { status: "declined", declineReason });
    setShowModal(false);
    setDeclineReason("");
    Swal.fire({ icon: "success", title: "Article Declined!", showConfirmButton: false, timer: 1500 });
  };

  const handlePremium = (id) => {
    updateArticle(id, { isPremium: true });
    Swal.fire({ icon: "success", title: "Made Premium!", showConfirmButton: false, timer: 1500 });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Article?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e63946"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const token = localStorage.getItem("token");
        await fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`, {
          method: "DELETE",
          headers: { authorization: `Bearer ${token}` }
        });
        queryClient.invalidateQueries(["allArticlesAdmin"]);
        Swal.fire({ icon: "success", title: "Deleted!", showConfirmButton: false, timer: 1500 });
      }
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px", color: "#1a1a2e" }}>All Articles ({articles.length})</h2>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentArticles.map((article, index) => (
            <tr key={article._id}>
              <td>{(currentPage - 1) * articlesPerPage + index + 1}</td>
              <td style={{ maxWidth: "150px" }}>{article.title?.slice(0, 40)}...</td>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img
                    src={article.authorPhoto || "https://i.ibb.co/4pDNDk1/avatar.png"}
                    alt={article.authorName}
                    style={{ width: "35px", height: "35px", borderRadius: "50%" }}
                  />
                  <span>{article.authorName}</span>
                </div>
              </td>
              <td>{article.publisher}</td>
              <td>
                <span style={{
                  color: article.status === "approved" ? "green" :
                    article.status === "declined" ? "#e63946" : "orange",
                  fontWeight: "600"
                }}>
                  {article.status}
                </span>
              </td>
              <td>
                <button className="dash-btn btn-approve" onClick={() => handleApprove(article._id)}>Approve</button>
                <button className="dash-btn btn-decline" onClick={() => { setDeclineId(article._id); setShowModal(true); }}>Decline</button>
                <button className="dash-btn btn-delete" onClick={() => handleDelete(article._id)}>Delete</button>
                {!article.isPremium && (
                  <button className="dash-btn btn-premium" onClick={() => handlePremium(article._id)}>Premium</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Decline Reason</h3>
            <textarea
              placeholder="Write reason for declining..."
              value={declineReason}
              onChange={e => setDeclineReason(e.target.value)}
            />
            <div className="modal-actions">
              <button className="dash-btn btn-decline" onClick={handleDecline}>Submit</button>
              <button className="dash-btn btn-admin" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllArticlesAdmin;