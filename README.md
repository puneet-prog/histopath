# Pathogeniu Histopathology Research Preview

This repository currently contains a **research-workflow UI prototype**, not a trained or validated histopathology AI system. No model is connected and the application does not detect malignancy, generate diagnostic findings, or support patient-care decisions.

## Run locally

Prerequisite: Node.js.

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open `http://localhost:3000`.

The prototype accepts PNG, JPG, and WebP images up to 25 MB for a browser-local preview. Images are not uploaded or persisted. Whole-slide formats such as SVS, TIFF, and NDPI are not supported.

## Scope and next steps

The current UI demonstrates image intake and a clinician-led review workflow only. A real research system would still require an appropriately governed, labeled dataset; a pathology-specific model and inference service; patient-data protections; and independent clinical and technical validation before any clinical use.
