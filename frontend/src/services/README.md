# Diffusion Studio – AI Image Generation Using Diffusion Models

<p align="center">
  <strong>Transform text prompts into AI-generated images using Stable Diffusion.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/PyTorch-2.6-EE4C2C?logo=pytorch&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-3.1-000000?logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Stable%20Diffusion-v1.5-blue" />
</p>

---

## Overview

**Diffusion Studio** is a full-stack AI image generation application that converts natural language descriptions into images using the Stable Diffusion v1.5 model.

The application integrates a React-based frontend with a Python Flask backend to provide an interactive image generation experience. It uses PyTorch and Hugging Face Diffusers to perform actual diffusion-based image generation.

Users can customize generation parameters, preview generated artwork, download images, manage their image gallery, and reuse previous generation settings.

## Features

| Feature | Description |
|---|---|
| Text-to-Image Generation | Generate images from natural language prompts. |
| Negative Prompts | Specify unwanted visual elements. |
| Resolution Control | Choose supported image dimensions. |
| Inference Steps | Adjust the number of denoising steps. |
| Guidance Scale | Control how closely the output follows the prompt. |
| Seed Control | Generate images using a specified random seed. |
| Image Preview | View generated images within the workspace. |
| Image Download | Download generated images in PNG format. |
| Generation Gallery | Browse previously generated images. |
| Metadata Storage | Preserve prompts and generation parameters. |
| Reuse Settings | Restore settings from previous generations. |
| Image Deletion | Delete generated images and their metadata. |

## Screenshots

Add screenshots of your actual application in the following locations:

```text
docs/
├── screenshots/
│   ├── main-workspace.png
│   ├── image-generation.png
│   ├── image-gallery.png
│   └── image-details.png
```

Example:

```markdown
![Diffusion Studio Workspace](docs/screenshots/main-workspace.png)
```

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Flask REST API]
    C --> D[Image Generator]
    D --> E[Hugging Face Diffusers]
    E --> F[Stable Diffusion v1.5]
    F --> G[PyTorch]
    G --> H[Generated PNG Image]
    H --> I[Image Storage]
    I --> J[Metadata Manager]
    J --> K[JSON Metadata Storage]
    K --> C
    C --> B
```

## Image Generation Workflow

1. The user enters a text prompt and optional negative prompt.
2. The frontend collects generation settings.
3. The settings are sent to the Flask backend through a REST API.
4. The image generation module loads the Stable Diffusion pipeline.
5. The model starts with random noise and progressively denoises it using the diffusion process.
6. The generated image is saved as a PNG file.
7. Generation details are stored in a JSON metadata file.
8. The generated image and its details are returned to the frontend.

## Technology Stack

### Artificial Intelligence and Machine Learning

- Stable Diffusion v1.5
- PyTorch
- Hugging Face Diffusers
- Hugging Face Transformers
- Accelerate

### Backend

- Python
- Flask
- Flask-CORS
- JSON-based metadata persistence

### Frontend

- React
- JavaScript
- Vite
- CSS
- Lucide React

### Development Tools

- Visual Studio Code
- Git
- GitHub
- NVIDIA CUDA-enabled GPU

## Project Structure

```text
diffusion-studio/
│
├── backend/
│   ├── generated_images/
│   ├── .venv/
│   ├── app.py
│   ├── config.py
│   ├── image_generator.py
│   ├── image_metadata.json
│   ├── metadata_manager.py
│   └── model_loader.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Python 3.13
- Node.js and npm
- Git
- NVIDIA GPU recommended for accelerated generation
- Sufficient disk space for model downloads and generated images

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd diffusion-studio
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Backend Setup

Create a virtual environment:

```powershell
python -m venv backend/.venv
```

Activate it:

```powershell
.\backend\.venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu124
pip install diffusers transformers accelerate flask flask-cors
```

### 3. Start the Backend

Run from the project root:

```powershell
python -m backend.app
```

Backend address:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

### 4. Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the frontend:

```text
http://localhost:5173/
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| POST | `/api/generate` | Generate an image |
| GET | `/api/gallery` | Retrieve generated images |
| GET | `/api/gallery/<filename>` | Retrieve an individual image |
| DELETE | `/api/gallery/<filename>` | Delete an image and its metadata |

### Image Generation Request

Example request:

```json
{
  "prompt": "A butterfly resting on a pink rose",
  "negative_prompt": "blurry, distorted",
  "width": 512,
  "height": 512,
  "steps": 25,
  "guidance_scale": 7.5,
  "seed": 12345
}
```

## Model Information

| Parameter | Configuration |
|---|---|
| Model | Stable Diffusion v1.5 |
| Model ID | stable-diffusion-v1-5/stable-diffusion-v1-5 |
| Framework | PyTorch |
| Model Library | Hugging Face Diffusers |
| Default Resolution | 512 × 512 |
| Default Inference Steps | 25 |
| Default Guidance Scale | 7.5 |
| Output Format | PNG |

The application uses GPU acceleration when CUDA is available and applies memory optimization techniques such as attention slicing and model CPU offloading.

## Data Storage

Generated images are stored in:

```text
backend/generated_images/
```

Generation metadata is stored in:

```text
backend/image_metadata.json
```

Metadata includes:

- Image filename
- Positive and negative prompts
- Image dimensions
- Inference steps
- Guidance scale
- Random seed
- Generation timestamp

## Hardware Considerations

Image generation performance depends on available GPU memory, image resolution, inference steps, and system resources.

The application was developed and tested on a Windows system with an NVIDIA GeForce RTX 2050 GPU with 4 GB VRAM.

Generation speed and supported configurations may vary across hardware.

## Future Enhancements

- Image-to-image generation
- Inpainting and outpainting
- Advanced model selection
- Batch image generation
- Improved generation history management
- Additional diffusion model architectures

## License

This project is developed for educational and portfolio purposes.

The Stable Diffusion model is subject to its respective model license and usage conditions.

---

<p align="center">
  <strong>Diffusion Studio</strong><br/>
  Built with Python, PyTorch, Flask, React and Stable Diffusion.
</p>