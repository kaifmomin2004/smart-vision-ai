const imgDisplay = document.getElementById('image-display');
const uploadInput = document.getElementById('image-upload');
const statusText = document.getElementById('status');
const predictionsDiv = document.getElementById('predictions');
const uploadBtn = document.querySelector('.upload-btn');

let model;

// 1. Load the Model (Asynchronous)
async function loadModel() {
    uploadBtn.classList.add('disabled');
    statusText.innerText = "Downloading MobileNet Model (Please wait)...";

    // 'mobilenet' is a global variable from the script tag in HTML
    model = await mobilenet.load();

    statusText.innerText = "Model Loaded! Ready to scan.";
    uploadBtn.classList.remove('disabled');
}

// 2. Handle Image Upload
uploadInput.addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (!file) return;

    // Create a local URL for the uploaded file so we can view it
    const reader = new FileReader();
    reader.onload = function (e) {
        imgDisplay.src = e.target.result;
        // Wait a tiny bit for the image to render, then classify
        imgDisplay.onload = () => classifyImage();
    };
    reader.readAsDataURL(file);
});

// 3. The AI Logic
async function classifyImage() {
    statusText.innerText = "Analyzing...";
    predictionsDiv.innerHTML = "";

    // The Magic Line: Pass the DOM Image element to the AI
    const predictions = await model.classify(imgDisplay);

    statusText.innerText = "Analysis Complete.";

    // Display Results
    predictions.forEach(prediction => {
        const p = document.createElement('div');
        p.className = 'prediction-item';

        // Probability is 0-1, so multiply by 100 for percentage
        const percentage = (prediction.probability * 100).toFixed(1);

        p.innerHTML = `
            <span>${prediction.className}</span>
            <span class="probability">${percentage}%</span>
        `;
        predictionsDiv.appendChild(p);
    });
}

// Start the app
loadModel();
