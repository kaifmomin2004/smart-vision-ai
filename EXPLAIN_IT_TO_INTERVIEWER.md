# How to Explain This Project (Interview Cheat Sheet)

**Project Name:** SmartVision AI
**Tech Stack:** HTML, CSS, JavaScript, TensorFlow.js (Machine Learning)

## The Elevator Pitch (30 Seconds)

"I built a client-side AI application called SmartVision. It uses a Convolutional Neural Network (MobileNet) running entirely in the browser to classify images in real-time. It allows users to upload an image and get instant predictions about what objects are in that image, without sending data to a server."

## "How does it work?" (The Technical Answer)

"I used **TensorFlow.js**, which is Google's Machine Learning library for JavaScript.

1.  **Loading**: When the app starts, I asynchronously fetch the 'MobileNet' model. This is a pre-trained model optimized for mobile and web efficiency.
2.  **Processing**: When the user selects an image, I convert the DOM image element into a tensor (a mathematical structure the AI understands).
3.  **Inference**: I pass that tensor into the model's `classify()` method, which returns an array of probabilities (e.g., 'Coffee Mug: 98%')."

## "Why did you choose MobileNet?"

"Because speed was a priority. MobileNet is lightweight and runs fast in the browser, providing a good balance between accuracy and performance without needing a heavy backend GPU."

## "What was the hardest part?"

"Handling the asynchronous nature of loading the AI model. I had to ensure the UI blocked interaction until the `await mobilenet.load()` promise resolved, so the user wouldn't try to classify an image before the 'brain' was ready."
