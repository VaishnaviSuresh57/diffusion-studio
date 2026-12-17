
import os

# Project directories
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

GENERATED_IMAGES_DIR = os.path.join(
    BASE_DIR,
    "generated_images"
)

# Metadata storage
METADATA_FILE = os.path.join(
    BASE_DIR,
    "image_metadata.json"
)

# AI model configuration
MODEL_ID = "stable-diffusion-v1-5/stable-diffusion-v1-5"

# Image generation defaults
DEFAULT_WIDTH = 512
DEFAULT_HEIGHT = 512

DEFAULT_STEPS = 25
DEFAULT_GUIDANCE_SCALE = 7.5

# Supported image dimensions
SUPPORTED_SIZES = [
    (512, 512),
    (512, 768),
    (768, 512)
]

# Create output directory automatically
os.makedirs(
    GENERATED_IMAGES_DIR,
    exist_ok=True
)
