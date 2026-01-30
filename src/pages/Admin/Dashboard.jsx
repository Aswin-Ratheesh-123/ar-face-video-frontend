import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Common/Navbar";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [persons, setPersons] = useState([]);

  // Fetch persons from backend
  useEffect(() => {
    const fetchPersons = async () => {
      try {
        const res = await axios.get(
          "https://ar-video-ai.onrender.com/api/admin/persons"
        );
        setPersons(res.data);
      } catch (err) {
        console.error("Error fetching persons", err);
      }
    };

    fetchPersons();
  }, []);

  const handleLogout = () => {
    navigate("/admin");
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Admin Dashboard</h2>

          <div className="dashboard-actions">
            <button onClick={() => navigate("/admin/add")}>
              + Add Person
            </button>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="person-grid">
          {persons.length === 0 ? (
            <p>No persons added yet.</p>
          ) : (
            persons.map((person) => (
              <div className="person-card" key={person._id}>
                <img
                  src={person.imageUrl}
                  alt={person.name}
                  className="person-image"
                />

                <h3>{person.name}</h3>

                <p>Video: {person.videoUrl}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
