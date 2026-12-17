# Diffusion Studio – AI Image Generation Using Stable Diffusion

A full-stack AI image generation application built using **Stable Diffusion v1.5**, PyTorch, Flask, and React. Generate images from text prompts, customize generation settings, and manage previously generated images through a persistent gallery.

## Features

- **Text-to-Image Generation:** Generate images from natural-language prompts using a pretrained Stable Diffusion model.
- **Generation Controls:** Customize image dimensions, inference steps, guidance scale, negative prompts, and random seed.
- **Persistent Gallery:** Browse previously generated images with their generation details.
- **Reuse Settings:** Restore the settings used for a previous generation.
- **Image Preview:** View generated images in an enlarged preview.
- **Download Images:** Save generated images locally.
- **Delete Images:** Permanently remove generated images from the gallery and backend storage.
- **Metadata Management:** Store generation parameters and timestamps for each image.
- **GPU Acceleration:** Use CUDA-enabled PyTorch when compatible NVIDIA hardware is available.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, Flask, Flask-CORS |
| AI Model | Stable Diffusion v1.5 |
| Deep Learning | PyTorch, Hugging Face Diffusers, Transformers |
| Image Processing | Pillow |
| Storage | Local filesystem, JSON metadata |
| Hardware Acceleration | CUDA |

## Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Flask REST API]
    B --> C[Image Generator]
    C --> D[Stable Diffusion Model]
    D --> E[Generated PNG Images]
    C --> F[Metadata Manager]
    F --> G[JSON Metadata]
    E --> H[Gallery API]
    G --> H
    H --> A
```

## Project Structure

```text
diffusion-studio/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── image_generator.py
│   ├── metadata_manager.py
│   ├── model_loader.py
│   ├── requirements.txt
│   ├── generated_images/
│   └── image_metadata.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git
- NVIDIA GPU with compatible CUDA support (recommended for faster generation)

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd diffusion-studio
```

### 2. Set up the Python environment

```powershell
python -m venv backend/.venv
.\backend\.venv\Scripts\Activate.ps1
```

### 3. Install backend dependencies

```powershell
python -m pip install -r backend/requirements.txt
```

### 4. Start the Flask backend

Run from the project root:

```powershell
python -m backend.app
```

Backend health endpoint:

`http://127.0.0.1:5000/api/health`

### 5. Install frontend dependencies

Open another terminal:

```powershell
cd frontend
npm install
```

### 6. Start the React application

```powershell
npm run dev
```

Open:

`http://localhost:5173`

Keep both the backend and frontend terminals running while using the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend and model status |
| POST | `/api/generate` | Generate an image |
| GET | `/api/gallery` | Retrieve generated images |
| GET | `/api/gallery/<filename>` | Retrieve an individual image |
| DELETE | `/api/gallery/<filename>` | Delete an image |

### Example generation request

```json
{
  "prompt": "A peaceful landscape with mountains and a lake at sunrise",
  "negative_prompt": "blurry, distorted, low quality",
  "width": 512,
  "height": 512,
  "steps": 25,
  "guidance_scale": 7.5,
  "seed": null
}
```

## Model Information

Diffusion Studio uses the pretrained **Stable Diffusion v1.5** text-to-image model.

The model transforms a text prompt into an image through an iterative denoising process.

Generation performance depends on available GPU memory, image resolution, and inference settings.

## Data Storage

- Generated images are stored in `backend/generated_images/`.
- Image generation parameters and timestamps are maintained in `backend/image_metadata.json`.
- Gallery operations use the Flask backend and persistent local storage.

## Screenshots

### 1. Image Generation Studio
The main workspace for entering prompts and configuring generation parameters.

![Image Generation Studio](docs/screenshots/home.png)

### 2. Generated Image
Preview and download images generated using Stable Diffusion.

![Generated Image](docs/screenshots/generated-image.png)

### 3. Image Gallery
Browse, download, reuse settings, and delete previously generated images.

![Image Gallery](docs/screenshots/gallery.png)

## Future Enhancements

- Image-to-image generation
- Additional pretrained diffusion models
- Improved generation performance
- User authentication and cloud-based storage

## License

This project is developed for educational and portfolio purposes. Refer to the model provider's license and terms for Stable Diffusion usage.