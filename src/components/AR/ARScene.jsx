/*import { useEffect, useRef } from "react";
import * as THREE from "three";

const ARScene = ({ videoUrl }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    let scene, camera, renderer;
    let video, videoTexture, videoMesh;
    let animationId;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer
    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // ---------- CAMERA BACKGROUND ----------
    const camVideo = document.createElement("video");
    camVideo.autoplay = true;
    camVideo.muted = true;
    camVideo.playsInline = true;

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        camVideo.srcObject = stream;
      });

    const camTexture = new THREE.VideoTexture(camVideo);
    scene.background = camTexture;

    // ---------- OVERLAY VIDEO ----------
    video = document.createElement("video");
    video.src = videoUrl;
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = false;
    video.playsInline = true;
    video.play();

    videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBFormat;

    const geometry = new THREE.PlaneGeometry(3, 2);
    const material = new THREE.MeshBasicMaterial({
      map: videoTexture,
      side: THREE.DoubleSide,
      transparent: true,
    });

    videoMesh = new THREE.Mesh(geometry, material);
    videoMesh.position.set(0, 0, 0);
    scene.add(videoMesh);

    // ---------- ANIMATION LOOP ----------
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // ---------- CLEANUP ----------
    return () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();
      mountRef.current.removeChild(renderer.domElement);

      if (video) video.pause();
      if (camVideo.srcObject) {
        camVideo.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, [videoUrl]);

  return <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />;
};

export default ARScene;*/
import { useEffect, useRef } from "react";
import * as THREE from "three";

const ARScene = ({ videoUrl }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    let scene, camera, renderer;
    let animationId;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // ✅ STORE REF LOCALLY
    const mount = mountRef.current;
    mount.appendChild(renderer.domElement);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();

      // ✅ USE LOCAL VARIABLE
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />;
};

export default ARScene;

