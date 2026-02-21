import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import "../../styles/dashboard.css";

const AllUsers = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["allUsers"],
    queryFn: () => {
      const token = localStorage.getItem("token");
      return fetch("https://assignment-12-server-wk0d.onrender.com/users", {
        headers: { authorization: `Bearer ${token}` }
      }).then(res => res.json());
    }
  });

  const totalPages = Math.ceil(users.length / usersPerPage);
  const currentUsers = users.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const handleMakeAdmin = (id) => {
    Swal.fire({
      title: "Make Admin?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#1a1a2e",
      confirmButtonText: "Yes"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const token = localStorage.getItem("token");
        await fetch(`https://assignment-12-server-wk0d.onrender.com/users/admin/${id}`, {
          method: "PATCH",
          headers: { authorization: `Bearer ${token}` }
        });
        queryClient.invalidateQueries(["allUsers"]);
        Swal.fire({ icon: "success", title: "Admin created!", showConfirmButton: false, timer: 1500 });
      }
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px", color: "#1a1a2e" }}>All Users ({users.length})</h2>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Photo</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user, index) => (
            <tr key={user._id}>
              <td>{(currentPage - 1) * usersPerPage + index + 1}</td>
              <td>
                <img src={user.photo || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={user.name} />
              </td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                {user.role === "admin" ? (
                  <span style={{ color: "#e63946", fontWeight: "600" }}>Admin</span>
                ) : (
                  <button className="dash-btn btn-admin" onClick={() => handleMakeAdmin(user._id)}>
                    Make Admin
                  </button>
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
    </div>
  );
};

export default AllUsers;