# SmartVision AI 👁️

**A Real-Time Client-Side Image Classifier.**

SmartVision utilizes **TensorFlow.js** and the **MobileNet** pre-trained Neural Network to identify objects in images directly in the browser. No backend server or API keys are required—all inference happens locally.

## 🚀 Live Demo

[https://smartvision-by-kaif.netlify.app](https://smartvision-by-kaif.netlify.app)

## 🛠️ Tech Stack

- **Core**: HTML5, CSS3, JavaScript (ES6+).
- **Machine Learning**: TensorFlow.js (Google's ML library for the web).
- **Model**: MobileNet V2 (Optimized for mobile/web performance).

## 💡 How It Works

1.  **Model Loading**: The app asynchronously fetches the MobileNet model from Google's CDN upon initialization.
2.  **Image Tensorization**: Uploaded images are converted into tensors (multi-dimensional arrays) that the neural network can process.
3.  **Classification**: The model analyzes the tensor and returns an array of predictions with confidence scores.

## ✨ Features

- Instant drag-and-drop or file upload.
- Real-time classification (under 200ms once loaded).
- Fully responsive design.
