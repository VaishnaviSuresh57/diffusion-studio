
import os
import uuid
import torch

from backend.model_loader import load_model
from backend.metadata_manager import add_image_metadata

from backend.config import (
    GENERATED_IMAGES_DIR,
    DEFAULT_WIDTH,
    DEFAULT_HEIGHT,
    DEFAULT_STEPS,
    DEFAULT_GUIDANCE_SCALE,
    SUPPORTED_SIZES
)


def generate_image(
    prompt,
    negative_prompt="",
    width=DEFAULT_WIDTH,
    height=DEFAULT_HEIGHT,
    steps=DEFAULT_STEPS,
    guidance_scale=DEFAULT_GUIDANCE_SCALE,
    seed=None
):
    # Validate prompt
    if not isinstance(prompt, str) or not prompt.strip():
        raise ValueError("Prompt cannot be empty.")

    if not isinstance(negative_prompt, str):
        raise ValueError("Negative prompt must be text.")

    # Validate dimensions
    if (width, height) not in SUPPORTED_SIZES:
        raise ValueError("Unsupported image dimensions.")

    # Validate inference steps
    if type(steps) is not int or not 1 <= steps <= 50:
        raise ValueError("Steps must be between 1 and 50.")

    # Validate guidance scale
    if type(guidance_scale) not in (int, float):
        raise ValueError("Invalid guidance scale.")

    if not 1.0 <= guidance_scale <= 15.0:
        raise ValueError("Guidance scale must be between 1 and 15.")

    # Generate random seed if not provided
    if seed is None:
        seed = int.from_bytes(os.urandom(4), "big") % 2147483648

    # Validate seed
    if type(seed) is not int or not 0 <= seed <= 2147483647:
        raise ValueError("Seed must be between 0 and 2147483647.")

    # Load pretrained model
    pipeline = load_model()

    # Set random generator
    generator = torch.Generator(device="cpu").manual_seed(seed)

    print("Starting image generation...")
    print("Prompt:", prompt)
    print("Seed:", seed)

    # Generate image
    with torch.inference_mode():
        result = pipeline(
            prompt=prompt.strip(),
            negative_prompt=negative_prompt.strip(),
            width=width,
            height=height,
            num_inference_steps=steps,
            guidance_scale=float(guidance_scale),
            generator=generator
        )

    image = result.images[0]

    # Create unique filename
    filename = f"{uuid.uuid4().hex}.png"

    image_path = os.path.join(
        GENERATED_IMAGES_DIR,
        filename
    )

    # Save generated image
    image.save(image_path, format="PNG")

    # Save generation metadata
    add_image_metadata(
        filename=filename,
        prompt=prompt.strip(),
        negative_prompt=negative_prompt.strip(),
        width=width,
        height=height,
        steps=steps,
        guidance_scale=float(guidance_scale),
        seed=seed
    )

    print("Image generated successfully!")
    print("Saved:", image_path)

    return {
        "filename": filename,
        "image_path": image_path,
        "seed": seed,
        "width": width,
        "height": height
    }
