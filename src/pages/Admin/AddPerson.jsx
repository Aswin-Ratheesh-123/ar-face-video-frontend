import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Common/Navbar";
import axios from "axios";
import "./AddPerson.css";

const AddPerson = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !image || !video) {
      setError("All fields are required");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);
    formData.append("video", video);

    try {
      setLoading(true);

      await axios.post(
        "https://ar-video-ai.onrender.com/api/admin/add-person",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/admin/dashboard");
    } catch (err) {
      setError("Failed to upload person");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="add-person-container">
        <h2>Add New Person</h2>

        <form className="add-person-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Person Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Face Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <label>Linked Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Add Person"}
          </button>
        </form>
      </div>
    </>
  );
};

export default AddPerson;
