import { useState } from "react";
import Swal from "sweetalert2";
import "../../styles/dashboard.css";
import "../../styles/article.css";

const AddPublisher = () => {
  const [loading, setLoading] = useState(false);

  const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
      { method: "POST", body: formData }
    );
    const data = await res.json();
    return data.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const name = form.name.value;
    const imageFile = form.logo.files[0];

    try {
      const logoUrl = await uploadImage(imageFile);
      const token = localStorage.getItem("token");

      await fetch("https://assignment-12-server-wk0d.onrender.com/publishers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, logo: logoUrl })
      });

      Swal.fire({ icon: "success", title: "Publisher Added!", showConfirmButton: false, timer: 1500 });
      form.reset();
    } catch (err) {
      Swal.fire({ icon: "error", title: "Error!", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="add-publisher-form">
        <h2>Add Publisher</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Publisher Name</label>
            <input type="text" name="name" placeholder="Enter publisher name" required />
          </div>
          <div className="form-group">
            <label>Publisher Logo</label>
            <input type="file" name="logo" accept="image/*" required />
          </div>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Adding..." : "Add Publisher"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPublisher;