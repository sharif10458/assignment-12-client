import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";
import "../../styles/auth.css";

const MyProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    try {
      await updateUserProfile(name, photo);
      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        showConfirmButton: false,
        timer: 1500
      });
    } catch (err) {
      Swal.fire({ icon: "error", title: "Error!", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img
            src={user?.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
            alt="Profile"
            style={{
              width: "90px", height: "90px", borderRadius: "50%",
              objectFit: "cover", border: "3px solid #e63946"
            }}
          />
          <h2 style={{ marginTop: "10px" }}>{user?.displayName}</h2>
          <p style={{ color: "#999", fontSize: "14px" }}>{user?.email}</p>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" defaultValue={user?.displayName} required />
          </div>
          <div className="form-group">
            <label>Photo URL</label>
            <input type="text" name="photo" defaultValue={user?.photoURL} />
          </div>
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;