import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";
import "../../styles/article.css";

const tagOptions = [
  { value: "politics", label: "Politics" },
  { value: "sports", label: "Sports" },
  { value: "technology", label: "Technology" },
  { value: "health", label: "Health" },
  { value: "business", label: "Business" },
  { value: "entertainment", label: "Entertainment" },
  { value: "science", label: "Science" },
  { value: "world", label: "World" }
];

const AddArticle = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: () =>
      fetch("https://assignment-12-server-wk0d.onrender.com/publishers").then(res => res.json())
  });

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
    const title = form.title.value;
    const publisher = form.publisher.value;
    const description = form.description.value;
    const imageFile = form.image.files[0];
    const tags = selectedTags.map(t => t.value);

    try {
      const imageUrl = await uploadImage(imageFile);
      const token = localStorage.getItem("token");

      const article = {
        title,
        publisher,
        description,
        image: imageUrl,
        tags,
        authorName: user.displayName,
        authorEmail: user.email,
        authorPhoto: user.photoURL
      };

      const res = await fetch("https://assignment-12-server-wk0d.onrender.com/articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify(article)
      });

      const data = await res.json();

      if (res.status === 403) {
        Swal.fire({
          icon: "error",
          title: "Limit Reached!",
          text: "Normal users can only post 1 article. Subscribe for unlimited posting."
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Article Submitted!",
        text: "Your article is pending admin approval.",
        showConfirmButton: false,
        timer: 2000
      });

      navigate("/my-articles");
    } catch (err) {
      Swal.fire({ icon: "error", title: "Error!", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-article-container">
      <h2>Add New Article</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Article Title</label>
          <input type="text" name="title" placeholder="Enter article title" required />
        </div>

        <div className="form-group">
          <label>Article Image</label>
          <input type="file" name="image" accept="image/*" required />
        </div>

        <div className="form-group">
          <label>Publisher</label>
          <select name="publisher" required>
            <option value="">Select Publisher</option>
            {publishers.map(pub => (
              <option key={pub._id} value={pub.name}>{pub.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Tags</label>
          <Select
            isMulti
            options={tagOptions}
            value={selectedTags}
            onChange={setSelectedTags}
            placeholder="Select tags..."
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" placeholder="Write article description..." required />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Submitting..." : "Submit Article"}
        </button>
      </form>
    </div>
  );
};

export default AddArticle;