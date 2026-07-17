// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');
const removeImageBtn = document.getElementById('removeImage');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingDiv = document.getElementById('loading');
const resultsDiv = document.getElementById('results');

let selectedFile = null;

// Upload box click handler
uploadBox.addEventListener('click', () => {
    fileInput.click();
});

// File input change handler
fileInput.addEventListener('change', (e) => {
    handleFile(e.target.files[0]);
});

// Drag and drop handlers
uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.classList.add('dragover');
});

uploadBox.addEventListener('dragleave', () => {
    uploadBox.classList.remove('dragover');
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
});

// Remove image handler
removeImageBtn.addEventListener('click', () => {
    resetUpload();
});

// Analyze button handler
analyzeBtn.addEventListener('click', analyzeImage);

// Handle file selection
function handleFile(file) {
    if (file && file.type.startsWith('image/')) {
        selectedFile = file;
        const reader = new FileReader();
        
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            previewContainer.style.display = 'block';
            uploadBox.style.display = 'none';
            analyzeBtn.disabled = false;
        };
        
        reader.readAsDataURL(file);
    } else {
        alert('Please select a valid image file');
    }
}

// Reset upload
function resetUpload() {
    selectedFile = null;
    fileInput.value = '';
    imagePreview.src = '';
    previewContainer.style.display = 'none';
    uploadBox.style.display = 'block';
    analyzeBtn.disabled = true;
    resultsDiv.innerHTML = '';
}

// Analyze image
async function analyzeImage() {
    if (!selectedFile) return;
    
    const formData = new FormData();
    formData.append('file', selectedFile);
    
    // Show loading
    loadingDiv.style.display = 'block';
    resultsDiv.innerHTML = '';
    analyzeBtn.disabled = true;
    
    try {
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayResults(data.predictions);
        } else {
            showError(data.error);
        }
    } catch (error) {
        showError('Failed to connect to server. Please try again.');
    } finally {
        loadingDiv.style.display = 'none';
        analyzeBtn.disabled = false;
    }
}

// Display results
function displayResults(predictions) {
    let html = '<h2 style="text-align:center; margin-bottom:20px;">🔬 Analysis Results</h2>';
    
    predictions.forEach((pred, index) => {
        const isPrimary = index === 0;
        const cardClass = isPrimary ? 'result-card primary' : 'result-card';
        
        html += `
            <div class="${cardClass}">
                <div class="plant-name">
                    ${isPrimary ? '⭐ ' : ''}${pred.plant}
                    ${pred.is_healthy ? '<span class="healthy-badge">Healthy</span>' : ''}
                </div>
                <div class="disease-name">${pred.disease}</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width:${pred.confidence}%">
                        ${pred.confidence}% Confidence
                    </div>
                </div>
            </div>
        `;
    });
    
    resultsDiv.innerHTML = html;
}

// Show error
function showError(message) {
    resultsDiv.innerHTML = `
        <div class="error-message">
            ⚠️ ${message}
        </div>
    `;
}