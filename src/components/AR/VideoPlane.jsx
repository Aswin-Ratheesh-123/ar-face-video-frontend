import * as THREE from "three";

/**
 * Creates a Three.js video plane mesh
 * @param {string} videoUrl - URL of the video
 * @param {Object} options - position & size options
 */
const VideoPlane = (videoUrl, options = {}) => {
  const {
    width = 3,
    height = 2,
    x = 0,
    y = 0,
    z = 0,
    loop = true,
    muted = false,
  } = options;

  // Create video element
  const video = document.createElement("video");
  video.src = videoUrl;
  video.crossOrigin = "anonymous";
  video.loop = loop;
  video.muted = muted;
  video.playsInline = true;
  video.autoplay = true;
  video.play();

  // Create video texture
  const texture = new THREE.VideoTexture(video);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.format = THREE.RGBFormat;

  // Plane geometry
  const geometry = new THREE.PlaneGeometry(width, height);

  // Material
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.DoubleSide,
    transparent: true,
  });

  // Mesh
  const plane = new THREE.Mesh(geometry, material);
  plane.position.set(x, y, z);

  // Attach video for cleanup later
  plane.userData.video = video;

  return plane;
};

export default VideoPlane;
