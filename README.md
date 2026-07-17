# 🌿 Plant Disease Detection

An AI-powered web application that detects plant diseases from leaf images using Deep Learning (CNN). Built with TensorFlow, FastAPI, and a modern web interface.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.15-orange.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

##  Features

- **Deep Learning Model**: Transfer learning with MobileNetV2/EfficientNet for high accuracy
- **Real-time Prediction**: Upload a leaf image and get instant disease detection
- **Top-3 Results**: See the top 3 most likely diseases with confidence scores
- **User-friendly Interface**: Drag & drop upload, image preview, and visual results
- **REST API**: FastAPI backend ready for integration with other applications
- **38 Plant Diseases**: Covers common diseases in tomatoes, potatoes, corn, grapes, and more


##  Dataset

The model is trained on the **PlantVillage Dataset** containing **54,305 images** of healthy and diseased plant leaves across **38 classes**.

- **Source**: [Kaggle - PlantVillage Dataset](https://www.kaggle.com/datasets/abdallahalidev/plantvillage-dataset)
- **Classes**: 38 (e.g., Tomato Early Blight, Potato Late Blight, Grape Black Rot, etc.)
- **Split**: 70% Training, 15% Validation, 15% Test

##  Project Structure
plant-disease-project/
├── app.py # FastAPI application
├── requirements.txt # Python dependencies
├── README.md # Project documentation
├── model/
│ ├── plant_disease_model.keras # Trained model
│ └── class_names.json # Class labels
├── templates/
│ └── index.html # Web interface
└── static/
├── style.css # Styling
└── script.js # Frontend logic

## Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Git (optional)

### Step 1: Clone the Repository
```bash
git clone https://github.com/eman944/plant-disease-detection.git
cd plant-disease-project

### Step 2: Install Dependencies
bash

pip install -r requirements.txt

### Step 3: Download the Model

Place your trained model (plant_disease_model.keras) and class_names.json inside the model/ folder.
(You can train it yourself using the training notebook.)

Usage
Training the Model (Kaggle Notebook)

    Open the Kaggle notebook provided in the repository.

    Run all cells to:

        Download and split the dataset

        Train the CNN model

        Save the model and class names

    Download the generated files and place them in the model/ folder.

Running the Web App
bash

python app.py

Then open your browser and go to:
👉 http://localhost:8000
API Endpoints
Method	Endpoint	Description
GET	/	Home page (web interface)
POST	/predict	Upload image for prediction
GET	/health	Check API and model status

Example API Call:
bash

curl -X POST -F "file=@leaf.jpg" http://localhost:8000/predict

Technologies Used

    Backend: FastAPI, Uvicorn

    Deep Learning: TensorFlow, Keras, MobileNetV2

    Frontend: HTML5, CSS3, JavaScript (Vanilla)

    Image Processing: Pillow, NumPy

    Data Handling: scikit-learn, Pandas

    Visualization: Matplotlib, Seaborn

Results
Metric	Score
Test Accuracy	97.8%
Validation Loss	0.089
Precision (avg)	0.98
Recall (avg)	0.97

Developed by : Eman Hamdy 
Supervisor : Mohamed Abu Hamida
@ Digital knights Academy
