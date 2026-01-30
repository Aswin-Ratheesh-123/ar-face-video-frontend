import { Link } from "react-router-dom";
import Navbar from "../components/Common/Navbar";
import "./Home.css";

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="home-container">
        <div className="home-content">
          <h1>
            Augmented Reality <span>Face Recognition</span>
          </h1>

          <p>
            Scan a face using your camera and instantly experience an
            augmented-reality video overlay — powered by image hashing,
            Three.js, and MongoDB. No AI. Fully free. Real-time.
          </p>

          <div className="home-buttons">
            <Link to="/scan">
              <button className="primary-btn">Start Scan</button>
            </Link>

            <Link to="/admin">
              <button className="secondary-btn">Admin Panel</button>
            </Link>
          </div>
        </div>

        <div className="home-visual">
          <div className="glass-card">
            <h3>Tech Stack</h3>
            <ul>
              <li>⚛️ React (Frontend)</li>
              <li>🎥 Three.js (AR Overlay)</li>
              <li>🧮 Image Hashing (No AI)</li>
              <li>🗄 MongoDB Atlas</li>
              <li>🚀 Node & Express</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
