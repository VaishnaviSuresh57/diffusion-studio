
import torch
from diffusers import StableDiffusionPipeline

from backend.config import MODEL_ID

# Store the loaded model
_pipeline = None


def load_model():
    global _pipeline

    # Avoid loading the model multiple times
    if _pipeline is not None:
        return _pipeline

    print("Loading Stable Diffusion model...")

    # Check GPU availability
    if torch.cuda.is_available():
        device = "cuda"
        dtype = torch.float16

        print("GPU detected:", torch.cuda.get_device_name(0))
        print("Using FP16 precision")

        # Clear unused GPU memory
        torch.cuda.empty_cache()

    else:
        device = "cpu"
        dtype = torch.float32

        print("CUDA unavailable. Using CPU.")

    # Load pretrained Stable Diffusion model
    _pipeline = StableDiffusionPipeline.from_pretrained(
        MODEL_ID,
        torch_dtype=dtype,
        use_safetensors=True
    )

    # Memory optimization
    if device == "cuda":
        _pipeline.enable_attention_slicing()

        # Move model components between CPU and GPU
        _pipeline.enable_model_cpu_offload()

    else:
        _pipeline.to("cpu")

    print("Stable Diffusion model loaded successfully!")

    return _pipeline
