import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Select from "react-select";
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

const UpdateArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedTags, setSelectedTags] = useState([]);

  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: () =>
      fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`).then(res => res.json()),
    onSuccess: (data) => {
      setSelectedTags(data.tags?.map(t => ({ value: t, label: t })) || []);
    }
  });

  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: () =>
      fetch("https://assignment-12-server-wk0d.onrender.com/publishers").then(res => res.json())
  });

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const token = localStorage.getItem("token");

    const updatedArticle = {
      title: form.title.value,
      publisher: form.publisher.value,
      description: form.description.value,
      tags: selectedTags.map(t => t.value)
    };

    await fetch(`https://assignment-12-server-wk0d.onrender.com/articles/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`
      },
      body: JSON.stringify(updatedArticle)
    });

    queryClient.invalidateQueries(["myArticles"]);

    Swal.fire({
      icon: "success",
      title: "Article Updated!",
      showConfirmButton: false,
      timer: 1500
    });

    navigate("/my-articles");
  };

  if (isLoading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;

  return (
    <div className="add-article-container">
      <h2>Update Article</h2>
      <form onSubmit={handleUpdate}>
        <div className="form-group">
          <label>Article Title</label>
          <input type="text" name="title" defaultValue={article?.title} required />
        </div>

        <div className="form-group">
          <label>Publisher</label>
          <select name="publisher" defaultValue={article?.publisher}>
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
          <textarea name="description" defaultValue={article?.description} required />
        </div>

        <button type="submit" className="submit-btn">Update Article</button>
      </form>
    </div>
  );
};

export default UpdateArticle;