
import { useEffect } from "react";

const CameraFeed = ({ videoRef }) => {
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Camera error:", err);
      });
  }, [videoRef]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      width="400"
      height="300"
    />
  );
};

export default CameraFeed;
