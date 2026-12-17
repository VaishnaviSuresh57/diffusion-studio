
import { useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import PromptEditor from "./components/PromptEditor";
import GenerationSettings from "./components/GenerationSettings";
import ImageWorkspace from "./components/ImageWorkspace";
import ImageGallery from "./components/ImageGallery";

import {
  checkBackendHealth,
  generateImage,
  fetchGallery,
} from "./services/api";

function App() {
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");

  const [settings, setSettings] = useState({
    width: 512,
    height: 512,
    steps: 10,
    guidanceScale: 7.5,
    seed: "",
  });

  const [image, setImage] = useState(null);
  const [images, setImages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [backendStatus, setBackendStatus] = useState("checking");

  // Check backend connection
  const checkConnection = useCallback(async () => {
    try {
      const result = await checkBackendHealth();

      setBackendStatus(
        result.status === "success" ? "connected" : "disconnected"
      );
    } catch {
      setBackendStatus("disconnected");
    }
  }, []);

  // Load saved images
  const loadGallery = useCallback(async () => {
    try {
      const galleryImages = await fetchGallery();
      setImages(galleryImages);
    } catch (error) {
      console.error("Gallery error:", error);
    }
  }, []);

  useEffect(() => {
    checkConnection();
    loadGallery();
  }, [checkConnection, loadGallery]);

  // Generate image
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt before generating an image.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await generateImage({
        prompt: prompt.trim(),
        negativePrompt,
        ...settings,
      });

      setImage(result);
      await loadGallery();
    } catch (error) {
      setError(error.message || "Image generation failed.");
    } finally {
      setLoading(false);
    }
  };

  // Select an existing gallery image
  const handleSelectImage = (selectedImage) => {
    setImage(selectedImage);
    setError("");
  };

  // Reuse settings from a previous generation
  const handleReuseImage = (selectedImage) => {
    setPrompt(selectedImage.prompt || "");
    setNegativePrompt(selectedImage.negative_prompt || "");

    setSettings({
      width: selectedImage.width || 512,
      height: selectedImage.height || 512,
      steps: selectedImage.steps || 10,
      guidanceScale: selectedImage.guidance_scale || 7.5,
      seed:
        selectedImage.seed !== undefined &&
        selectedImage.seed !== null
          ? String(selectedImage.seed)
          : "",
    });

    setError("");

    // Return to the prompt editor
    document.getElementById("studio-controls")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="page-intro">
          <div>
            <span className="eyebrow">CREATIVE WORKSPACE</span>

            <h1>
              Turn your ideas into <span>images.</span>
            </h1>

            <p>
              Describe your imagination and create artwork using
              Stable Diffusion.
            </p>
          </div>

          <div className={`backend-indicator ${backendStatus}`}>
            <span className="status-dot"></span>

            {backendStatus === "checking"
              ? "Checking backend..."
              : backendStatus === "connected"
                ? "Model service connected"
                : "Backend disconnected"}
          </div>
        </section>

        <div className="studio-layout">
          <div className="controls-panel" id="studio-controls">
            <PromptEditor
              prompt={prompt}
              setPrompt={setPrompt}
              negativePrompt={negativePrompt}
              setNegativePrompt={setNegativePrompt}
            />

            <GenerationSettings
              settings={settings}
              setSettings={setSettings}
            />

            <button
              className="generate-button"
              onClick={handleGenerate}
              disabled={loading || backendStatus !== "connected"}
            >
              <Sparkles size={18} />

              {loading ? "Generating image..." : "Generate image"}
            </button>

            <p className="generation-note">
              Generation time depends on your image settings and hardware.
            </p>
          </div>

          <div className="preview-panel">
            <ImageWorkspace
              image={image}
              loading={loading}
              error={error}
              onGenerate={handleGenerate}
            />
          </div>
        </div>

        <ImageGallery
          images={images}
          onSelect={handleSelectImage}
          onReuse={handleReuseImage}
        />
      </main>

      <footer className="app-footer">
        <span>Diffusion Studio</span>
        <span>Powered by Stable Diffusion 1.5</span>
      </footer>
    </div>
  );
}

export default App;
