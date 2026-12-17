
import os
import torch

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

from backend.config import GENERATED_IMAGES_DIR
from backend.image_generator import generate_image
from backend.metadata_manager import (
    load_metadata,
    delete_image_metadata
)


app = Flask(__name__)

CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 2 * 1024 * 1024


# ---------------- HEALTH CHECK ----------------

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Diffusion Studio backend is running!",
        "model": "Stable Diffusion",
        "gpu_available": torch.cuda.is_available()
    }), 200


# ---------------- IMAGE GENERATION ----------------

@app.route("/api/generate", methods=["POST"])
def generate():
    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "status": "error",
                "message": "Request body must be valid JSON."
            }), 400

        prompt = data.get("prompt", "")
        negative_prompt = data.get("negative_prompt", "")

        if not isinstance(prompt, str) or not prompt.strip():
            return jsonify({
                "status": "error",
                "message": "Please enter an image prompt."
            }), 400

        if not isinstance(negative_prompt, str):
            return jsonify({
                "status": "error",
                "message": "Negative prompt must be text."
            }), 400

        width = data.get("width", 512)
        height = data.get("height", 512)
        steps = data.get("steps", 25)
        guidance_scale = data.get("guidance_scale", 7.5)
        seed = data.get("seed")

        if any(type(v) is not int for v in (width, height, steps)):
            return jsonify({
                "status": "error",
                "message": "Width, height and steps must be integers."
            }), 400

        if type(guidance_scale) not in (int, float):
            return jsonify({
                "status": "error",
                "message": "Guidance scale must be numeric."
            }), 400

        if seed is not None and type(seed) is not int:
            return jsonify({
                "status": "error",
                "message": "Seed must be an integer."
            }), 400

        result = generate_image(
            prompt=prompt,
            negative_prompt=negative_prompt,
            width=width,
            height=height,
            steps=steps,
            guidance_scale=guidance_scale,
            seed=seed
        )

        return jsonify({
            "status": "success",
            "message": "Image generated successfully!",
            "image_url": f"/api/gallery/{result['filename']}",
            "filename": result["filename"],
            "seed": result["seed"],
            "width": result["width"],
            "height": result["height"]
        }), 200

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        app.logger.exception("Image generation failed")

        return jsonify({
            "status": "error",
            "message": "Image generation failed. Check the backend logs."
        }), 500


# ---------------- IMAGE GALLERY ----------------

@app.route("/api/gallery", methods=["GET"])
def gallery():
    metadata = load_metadata()

    metadata_lookup = {
        item["filename"]: item
        for item in metadata
        if isinstance(item, dict) and "filename" in item
    }

    files = [
        filename
        for filename in os.listdir(GENERATED_IMAGES_DIR)
        if filename.lower().endswith(".png")
        and os.path.isfile(os.path.join(GENERATED_IMAGES_DIR, filename))
    ]

    files.sort(
        key=lambda name: os.path.getmtime(
            os.path.join(GENERATED_IMAGES_DIR, name)
        ),
        reverse=True
    )

    images = []

    for filename in files:
        image_data = {
            "filename": filename,
            "image_url": f"/api/gallery/{filename}"
        }

        if filename in metadata_lookup:
            image_data.update(metadata_lookup[filename])

        images.append(image_data)

    return jsonify({
        "status": "success",
        "images": images
    }), 200


# ---------------- GET / DELETE IMAGE ----------------

@app.route("/api/gallery/<path:filename>", methods=["GET", "DELETE"])
def manage_image(filename):

    if (
        os.path.basename(filename) != filename
        or not filename.lower().endswith(".png")
    ):
        return jsonify({
            "status": "error",
            "message": "Invalid image filename."
        }), 400

    image_path = os.path.join(GENERATED_IMAGES_DIR, filename)

    if request.method == "GET":
        return send_from_directory(
            GENERATED_IMAGES_DIR,
            filename,
            as_attachment=False
        )

    if not os.path.isfile(image_path):
        return jsonify({
            "status": "error",
            "message": "Image not found."
        }), 404

    try:
        os.remove(image_path)
        delete_image_metadata(filename)

        return jsonify({
            "status": "success",
            "message": "Image deleted successfully.",
            "filename": filename
        }), 200

    except OSError:
        app.logger.exception("Image deletion failed")

        return jsonify({
            "status": "error",
            "message": "Unable to delete the image."
        }), 500


# ---------------- RUN SERVER ----------------

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
