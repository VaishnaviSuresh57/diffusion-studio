
import { useState } from "react";
import { Images, Download, Clock3, X, Trash2 } from "lucide-react";
import { deleteImage } from "../services/api";

function ImageGallery({ images, onSelect, onReuse }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [deletedFilenames, setDeletedFilenames] = useState([]);
  const [deletingFilename, setDeletingFilename] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const closePreview = () => setSelectedImage(null);

  const handleDelete = async (image) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this image?"
    );

    if (!confirmed) return;

    setDeletingFilename(image.filename);
    setDeleteError("");

    try {
      await deleteImage(image.filename);

      setDeletedFilenames((previous) => [
        ...previous,
        image.filename,
      ]);

      if (selectedImage?.filename === image.filename) {
        closePreview();
      }
    } catch (error) {
      setDeleteError(error.message || "Unable to delete image.");
    } finally {
      setDeletingFilename(null);
    }
  };

  const visibleImages = images.filter(
    (image) => !deletedFilenames.includes(image.filename)
  );

  return (
    <>
      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <div>
            <h2>Your gallery</h2>
            <p>Previously generated images and their settings.</p>
          </div>

          <span className="gallery-count">
            {visibleImages.length}{" "}
            {visibleImages.length === 1 ? "image" : "images"}
          </span>
        </div>

        {deleteError && (
          <p className="gallery-delete-error">{deleteError}</p>
        )}

        {visibleImages.length === 0 ? (
          <div className="gallery-empty">
            <Images size={28} />
            <p>No images generated yet.</p>
            <span>Your creations will be saved here.</span>
          </div>
        ) : (
          <div className="gallery-grid">
            {visibleImages.map((item) => (
              <article className="gallery-card" key={item.filename}>
                <button
                  className="gallery-image-button"
                  onClick={() => {
                    onSelect(item);
                    setSelectedImage(item);
                  }}
                  aria-label="Open image details"
                >
                  <img
                    src={item.image_url}
                    alt={item.prompt || "Generated artwork"}
                    loading="lazy"
                  />
                </button>

                <div className="gallery-card-footer">
                  <span title={item.filename}>
                    {item.filename.slice(0, 12)}...
                  </span>

                  <div className="gallery-card-actions">
                    <a
                      href={item.image_url}
                      download={item.filename}
                      aria-label="Download image"
                      title="Download image"
                    >
                      <Download size={16} />
                    </a>

                    <button
                      className="gallery-delete-button"
                      onClick={() => handleDelete(item)}
                      disabled={deletingFilename === item.filename}
                      aria-label="Delete image"
                      title="Delete image"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {item.prompt && (
                  <div className="gallery-metadata">
                    <p className="metadata-prompt">{item.prompt}</p>

                    <div className="metadata-details">
                      <span>{item.width} × {item.height}</span>
                      <span>{item.steps} steps</span>
                      <span>CFG {item.guidance_scale}</span>
                    </div>

                    <div className="metadata-seed">
                      Seed: {item.seed}
                    </div>

                    {item.created_at && (
                      <div className="metadata-date">
                        <Clock3 size={13} />
                        {new Date(item.created_at).toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedImage && (
        <div className="image-modal-overlay" onClick={closePreview}>
          <div
            className="image-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="image-modal-header">
              <h2>Image details</h2>

              <button
                className="modal-close-button"
                onClick={closePreview}
                aria-label="Close preview"
              >
                <X size={21} />
              </button>
            </div>

            <div className="image-modal-content">
              <div className="image-modal-preview">
                <img
                  src={selectedImage.image_url}
                  alt={selectedImage.prompt || "Generated artwork"}
                />
              </div>

              <div className="image-modal-details">
                <h3>Generation information</h3>

                <div className="modal-detail-item">
                  <span>Prompt</span>
                  <p>{selectedImage.prompt || "Not available"}</p>
                </div>

                <div className="modal-detail-item">
                  <span>Negative prompt</span>
                  <p>{selectedImage.negative_prompt || "Not specified"}</p>
                </div>

                <div className="modal-settings-grid">
                  <div>
                    <span>Resolution</span>
                    <strong>
                      {selectedImage.width && selectedImage.height
                        ? `${selectedImage.width} × ${selectedImage.height}`
                        : "N/A"}
                    </strong>
                  </div>

                  <div>
                    <span>Inference steps</span>
                    <strong>{selectedImage.steps ?? "N/A"}</strong>
                  </div>

                  <div>
                    <span>Guidance scale</span>
                    <strong>{selectedImage.guidance_scale ?? "N/A"}</strong>
                  </div>

                  <div>
                    <span>Seed</span>
                    <strong>{selectedImage.seed ?? "N/A"}</strong>
                  </div>
                </div>

                {selectedImage.created_at && (
                  <div className="modal-detail-item">
                    <span>Generated on</span>
                    <p>
                      {new Date(selectedImage.created_at).toLocaleString()}
                    </p>
                  </div>
                )}

                <button
                  className="modal-reuse-button"
                  onClick={() => {
                    onReuse(selectedImage);
                    closePreview();
                  }}
                >
                  Reuse settings
                </button>

                <a
                  className="modal-download-button"
                  href={selectedImage.image_url}
                  download={selectedImage.filename}
                >
                  <Download size={17} />
                  Download image
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ImageGallery;
