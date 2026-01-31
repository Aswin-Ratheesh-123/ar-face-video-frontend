
/*import { useEffect } from "react";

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

export default CameraFeed;*/
import { useEffect } from "react";

const CameraFeed = ({ videoRef }) => {
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { exact: "environment" }, // 👈 BACK CAMERA
          },
          audio: false,
        });

        videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Back camera not available, falling back", err);

        // Fallback to any camera
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        videoRef.current.srcObject = stream;
      }
    };

    startCamera();
  }, [videoRef]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      style={{ width: "100%", borderRadius: "10px" }}
    />
  );
};

export default CameraFeed;

