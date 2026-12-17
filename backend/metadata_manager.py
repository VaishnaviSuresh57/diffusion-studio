
import json
import os
from datetime import datetime

from backend.config import METADATA_FILE


def load_metadata():
    """Load previously saved image metadata."""

    if not os.path.exists(METADATA_FILE):
        return []

    try:
        with open(METADATA_FILE, "r", encoding="utf-8") as file:
            data = json.load(file)

        return data if isinstance(data, list) else []

    except (json.JSONDecodeError, OSError):
        return []


def save_metadata(metadata):
    """Save image metadata to JSON."""

    with open(METADATA_FILE, "w", encoding="utf-8") as file:
        json.dump(metadata, file, indent=4)


def add_image_metadata(
    filename,
    prompt,
    negative_prompt,
    width,
    height,
    steps,
    guidance_scale,
    seed
):
    """Store details of a newly generated image."""

    metadata = load_metadata()

    image_details = {
        "filename": filename,
        "prompt": prompt,
        "negative_prompt": negative_prompt,
        "width": width,
        "height": height,
        "steps": steps,
        "guidance_scale": guidance_scale,
        "seed": seed,
        "created_at": datetime.now().astimezone().isoformat()
    }

    metadata.insert(0, image_details)
    save_metadata(metadata)

    return image_details


def delete_image_metadata(filename):
    """Remove metadata for a deleted image."""

    metadata = load_metadata()

    updated_metadata = [
        item for item in metadata
        if item.get("filename") != filename
    ]

    save_metadata(updated_metadata)

    return len(updated_metadata) != len(metadata)
