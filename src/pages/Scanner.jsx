import { useRef, useState } from "react";
import CameraFeed from "../components/Camera/CameraFeed";
import axios from "axios";
import "./Scanner.css";

const Scanner = () => {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState(null);

  const captureImage = async () => {
    try {
      setLoading(true);
      setStatus("Scanning face...");
      setResult(null);

      const canvas = document.createElement("canvas");
      canvas.width = 400;
      canvas.height = 300;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, 400, 300);

      const image = canvas.toDataURL("image/jpeg");  

      
 console.log(image,"maagepasss");
 
      const res = await axios.post("https://ar-video-ai.onrender.com/api/scan", {
        image,
      });

      if (res.data.matched) {
        setStatus("✅ Match found");
        setResult(res.data);
      } else {
        setStatus("❌ No match found");
      }
    } catch (err) {
      console.error(err);
      setStatus("⚠️ Error while scanning");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scanner-container">
      <h2 className="scanner-title">AR Face Scanner</h2>
      <p className="scanner-subtitle">
        Align your face inside the camera and click scan
      </p>

      <div className="camera-box">
        <CameraFeed videoRef={videoRef} />
      </div>

      <button
        className="scan-btn"
        onClick={captureImage}
        disabled={loading}
      >
        {loading ? "Scanning..." : "Scan Face"}
      </button>

      {status && <p className="status-text">{status}</p>}

      {result && (
        <div className="result-box">
          <h3>Result</h3>
          <p>
            <strong>Name:</strong> {result.name}
          </p>
          <p>
            <strong>Confidence:</strong> {result.confidence}%
          </p>
        </div>
      )}
    </div>
  );
};

export default Scanner;
