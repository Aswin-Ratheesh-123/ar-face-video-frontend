/**
 * Capture image from video element and return Base64 string
 * @param {HTMLVideoElement} videoElement
 * @param {number} width
 * @param {number} height
 * @returns {string} base64 image
 */
export const captureBase64Image = (
  videoElement,
  width = 400,
  height = 300
) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(videoElement, 0, 0, width, height);

  return canvas.toDataURL("image/jpeg");
};

/**
 * Capture image from video element and return Blob
 * @param {HTMLVideoElement} videoElement
 * @param {number} width
 * @param {number} height
 * @returns {Promise<Blob>}
 */
export const captureImageBlob = (
  videoElement,
  width = 400,
  height = 300
) => {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoElement, 0, 0, width, height);

    canvas.toBlob(
      (blob) => {
        resolve(blob);
      },
      "image/jpeg",
      0.95
    );
  });
};
