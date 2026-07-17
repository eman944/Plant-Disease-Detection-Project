from fastapi import FastAPI, File, UploadFile, Request
from fastapi.responses import JSONResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import json
import os
from pathlib import Path

# Initialize FastAPI
app = FastAPI(
    title="Plant Disease Detector",
    description="AI-powered plant disease detection system",
    version="1.0.0"
)

# Load model and class names
MODEL_PATH = Path("model/plant_disease_model.keras")
CLASSES_PATH = Path("model/class_names.json")

try:
    model = tf.keras.models.load_model(MODEL_PATH)
    with open(CLASSES_PATH, 'r') as f:
        class_names = json.load(f)
    print(f"Model loaded. Classes: {len(class_names)}")
except Exception as e:
    print(f" Error loading model: {e}")
    model = None
    class_names = []

# Setup static files and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Helper functions
def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """Preprocess image for model prediction"""
    img = Image.open(io.BytesIO(image_bytes))
    img = img.convert('RGB')
    img = img.resize((224, 224))
    img_array = tf.keras.preprocessing.image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = img_array / 255.0
    return img_array

def predict_disease(image_bytes: bytes) -> list:
    """Make prediction on plant image"""
    if model is None:
        raise ValueError("Model not loaded")
    
    processed = preprocess_image(image_bytes)
    predictions = model.predict(processed, verbose=0)
    
    # Get top 3 predictions
    top3_idx = np.argsort(predictions[0])[-3:][::-1]
    
    results = []
    for idx in top3_idx:
        class_name = class_names[idx]
        confidence = float(predictions[0][idx] * 100)
        
        # Parse plant and disease name
        if '___' in class_name:
            plant, disease = class_name.split('___')
            disease = disease.replace('_', ' ').title()
            plant = plant.replace('_', ' ').title()
        else:
            plant = class_name.replace('_', ' ').title()
            disease = "Healthy"
        
        results.append({
            'plant': plant,
            'disease': disease,
            'confidence': round(confidence, 2),
            'is_healthy': 'healthy' in disease.lower()
        })
    
    return results

# Routes
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Render home page"""
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """Handle image prediction"""
    # Validate file type
    if not file.content_type.startswith('image/'):
        return JSONResponse(
            {"success": False, "error": "Please upload an image file"},
            status_code=400
        )
    
    try:
        # Read and predict
        contents = await file.read()
        predictions = predict_disease(contents)
        
        return JSONResponse({
            "success": True,
            "filename": file.filename,
            "predictions": predictions,
            "primary": predictions[0]
        })
        
    except Exception as e:
        return JSONResponse(
            {"success": False, "error": str(e)},
            status_code=500
        )

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "classes": len(class_names)
    }

# Run application
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )