# DCT Image Compression Explorer

An interactive full-stack project that demonstrates the core ideas behind JPEG-style image compression using DCT concepts.

Users can upload an image, adjust a quality slider, and instantly compare original vs compressed output while learning the mathematics behind frequency-domain compression.

## Project Overview

This project combines:

- A React frontend for interaction, visualization, and learning content.
- A Spring Boot backend for image processing and JPEG encoding.
- An educational module that explains matrix representation, frequency analysis, DCT, and quantization.

The app is designed for academic demonstration and concept learning, especially for mathematics and image-processing coursework.

## Key Features

- Upload JPG/PNG images from the browser.
- Real-time quality adjustment with automatic recompression.
- Side-by-side preview of original and compressed images.
- Compression statistics:
  - Original size
  - Compressed size
  - Percentage reduction
- Download compressed output as JPEG.
- Built-in theory section explaining DCT and quantization.

## Math Concepts Used

### 1. Image as a Matrix

A digital image is represented as a grid (matrix) of pixel intensities. In JPEG-style processing, images are conceptually handled in small blocks (commonly 8x8).

### 2. Spatial vs Frequency Domain

- Spatial domain: raw pixel values.
- Frequency domain: how quickly intensity changes in the image.

Low-frequency components represent smooth color changes; high-frequency components represent sharp edges and fine details.

### 3. Discrete Cosine Transform (DCT)

DCT converts each image block from spatial values into frequency coefficients.

- Top-left of coefficient matrix: mostly low-frequency energy.
- Bottom-right: mostly high-frequency detail.

This separation enables selective removal of less perceptually important detail.

### 4. Quantization (Lossy Compression)

In JPEG-style compression, frequency coefficients are divided by quantization values and rounded. High-frequency coefficients are aggressively reduced, often to zero, which decreases file size with controlled quality loss.

### 5. Compression Ratio Calculation

The frontend computes reduction percentage as:

```text
reduction(%) = (1 - compressedSize / originalSize) * 100
```

### Note on Implementation

This project teaches DCT/quantization concepts explicitly in the UI, while actual compression is performed by Java ImageIO JPEG encoding with a quality parameter.

So this is a practical JPEG-quality demo with strong DCT theory explanation, not a hand-coded DCT pipeline.

## Tech Stack

### Frontend

- React 18
- Vite
- Tailwind CSS
- Axios
- Lucide React Icons

### Backend

- Java 24
- Spring Boot (Web MVC)
- Maven
- Java ImageIO

## Project Structure

```text
dct-image-compression/
  backend/
    src/main/java/com/example/backend/
      BackendApplication.java
      CompressionController.java
      WebConfig.java
  frontend/
    src/
      components/
        CompressionTool.jsx
        EducationModule.jsx
      App.jsx
```

## How It Works (Request Flow)

1. User uploads image and adjusts quality slider in frontend.
2. Frontend sends multipart/form-data request to backend:
   - image: uploaded file
   - quality: value from 1 to 100
3. Backend reads image and validates input.
4. Backend converts image to RGB (JPEG compatibility, removes alpha transparency).
5. Backend applies JPEG compression using ImageWriteParam compression quality.
6. Backend returns:
   - originalSize
   - compressedSize
   - imageStr (base64 JPEG data URL)
7. Frontend renders compressed image and statistics.

## API Documentation

### Endpoint

- Method: POST
- URL: http://localhost:8080/api/compress
- Content-Type: multipart/form-data

### Request Parameters

- image: Multipart image file (JPG/PNG)
- quality: number in range 1-100

### Response Example

```json
{
  "originalSize": 186245,
  "compressedSize": 74210,
  "imageStr": "data:image/jpeg;base64,/9j/4AAQSk..."
}
```

### Error Example

```json
{
  "error": "Invalid image file"
}
```

## Setup and Run

## Prerequisites

- Java 24
- Maven (or use Maven Wrapper included in backend)
- Node.js 18+ and npm

### 1) Clone Repository

```bash
git clone https://github.com/anamikachauhan26/dct-image-compression
cd dct-image-compression
```

### 2) Run Backend

From backend directory:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows PowerShell, you can use:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend runs at: http://localhost:8080

### 3) Run Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

## CORS and Local Development

Backend allows frontend origins:

- http://localhost:5173
- http://localhost:3000

This is configured for local development convenience.

## Educational Value

This project is useful for:

- Understanding how frequency-domain compression works.
- Connecting linear algebra ideas (matrices/transforms) with real image systems.
- Demonstrating applied mathematics in a full-stack software project.
- Presenting a clear visual before/after effect of lossy compression.

## Current Limitations

- Compression output format is always JPEG.
- No manual step-by-step display of actual DCT coefficient matrices.
- No advanced metrics like PSNR/SSIM yet.
- No batch compression or drag-drop queue.

## Possible Future Improvements

- Add explicit DCT coefficient heatmap visualization.
- Add quantization matrix viewer and quality scaling display.
- Add PSNR/SSIM quality metrics.
- Add offline mode and sample educational datasets.
- Add support for comparing multiple quality presets side by side.

## License

No license file is currently defined in this repository. Add a LICENSE file if you plan to distribute or open-source this project formally.
