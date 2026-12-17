
import { Download, Image as ImageIcon, RefreshCw } from "lucide-react";

function ImageWorkspace({ image, loading, error, onGenerate }) {
  return (
    <section className="workspace-section" id="studio">
      <div className="section-heading">
        <div>
          <h2>Image workspace</h2>
          <p>Your generated image will appear here.</p>
        </div>

        {image && (
          <a
            className="download-button"
            href={image.image_url}
            download={image.filename}
          >
            <Download size={16} />
            Download
          </a>
        )}
      </div>

      <div className="image-canvas">
        {loading ? (
          <div className="canvas-message">
            <div className="loading-spinner"></div>
            <h3>Creating your image</h3>
            <p>Stable Diffusion is processing your prompt.</p>
            <span>Please keep this page open.</span>
          </div>
        ) : error ? (
          <div className="canvas-message error-message">
            <ImageIcon size={36} />
            <h3>Generation failed</h3>
            <p>{error}</p>
            <button className="retry-button" onClick={onGenerate}>
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        ) : image ? (
          <img
            className="generated-image"
            src={image.image_url}
            alt="AI generated artwork"
          />
        ) : (
          <div className="canvas-message">
            <div className="empty-image-icon">
              <ImageIcon size={34} />
            </div>
            <h3>Your canvas is ready</h3>
            <p>Enter a prompt and generate your first image.</p>
          </div>
        )}
      </div>

      {image && !loading && (
        <div className="image-details">
          <div>
            <span>Resolution</span>
            <strong>
              {image.width} × {image.height}
            </strong>
          </div>

          <div>
            <span>Seed</span>
            <strong>{image.seed}</strong>
          </div>

          <div>
            <span>Format</span>
            <strong>PNG</strong>
          </div>
        </div>
      )}
    </section>
  );
}

export default ImageWorkspace;
