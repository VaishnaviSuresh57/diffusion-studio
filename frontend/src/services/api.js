
const API_BASE_URL = "http://127.0.0.1:5000/api";
const API_ORIGIN = "http://127.0.0.1:5000";

// Check backend connection
export async function checkBackendHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
      throw new Error("Backend health check failed.");
    }

    return await response.json();
  } catch (error) {
    console.error("Backend connection error:", error);
    throw new Error("Unable to connect to the backend.");
  }
}

// Generate an image using Stable Diffusion
export async function generateImage(settings) {
  try {
    const response = await fetch(`${API_BASE_URL}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: settings.prompt,
        negative_prompt: settings.negativePrompt || "",
        width: settings.width,
        height: settings.height,
        steps: settings.steps,
        guidance_scale: settings.guidanceScale,
        seed: settings.seed === "" ? null : Number(settings.seed),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Image generation failed.");
    }

    return {
      ...data,
      image_url: `${API_ORIGIN}${data.image_url}`,
    };
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
}

// Retrieve previously generated images
export async function fetchGallery() {
  try {
    const response = await fetch(`${API_BASE_URL}/gallery`);

    if (!response.ok) {
      throw new Error("Unable to load gallery.");
    }

    const data = await response.json();

    return data.images.map((image) => ({
      ...image,
      image_url: `${API_ORIGIN}${image.image_url}`,
    }));
  } catch (error) {
    console.error("Gallery loading error:", error);
    throw error;
  }
}

// Delete a generated image
export async function deleteImage(filename) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/gallery/${encodeURIComponent(filename)}`,
      {
        method: "DELETE",
      }
    );

    const responseText = await response.text();
    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(
        `Unexpected server response (${response.status}). Check Flask backend.`
      );
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to delete image.");
    }

    return data;
  } catch (error) {
    console.error("Image deletion error:", error);
    throw error;
  }
}
