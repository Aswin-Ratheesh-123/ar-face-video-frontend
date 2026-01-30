import ARScene from "../components/AR/ARScene";

const Result = () => {
  const videoUrl = "https://ar-video-ai.onrender.com/uploads/videos/person1.mp4";

  return <ARScene videoUrl={videoUrl} />;
};

export default Result;
