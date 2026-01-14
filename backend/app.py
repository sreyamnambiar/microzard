"""
MicroZard - YOLOv5 Weed Detection API
Flask backend for weed detection with Grad-CAM and Saliency map visualizations
"""

import os
import io
import base64
import numpy as np
import cv2
import torch
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use('Agg')

# Import our detection modules
from models.detector import WeedDetector
from models.gradcam import GradCAMVisualizer
from models.saliency import SaliencyMapGenerator

app = Flask(__name__)
CORS(app)

# Initialize detector
detector = None

def get_detector():
    global detector
    if detector is None:
        detector = WeedDetector()
    return detector

def image_to_base64(img_array):
    """Convert numpy array to base64 string"""
    if len(img_array.shape) == 3 and img_array.shape[2] == 3:
        img_array = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
    _, buffer = cv2.imencode('.png', img_array)
    return base64.b64encode(buffer).decode('utf-8')

def fig_to_base64(fig):
    """Convert matplotlib figure to base64 string"""
    buf = io.BytesIO()
    fig.savefig(buf, format='png', bbox_inches='tight', dpi=150)
    buf.seek(0)
    return base64.b64encode(buf.read()).decode('utf-8')

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'model_loaded': detector is not None})

@app.route('/detect', methods=['POST'])
def detect_weeds():
    """
    Detect weeds in uploaded image and return analysis results
    """
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['image']
        image_bytes = file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        img_array = np.array(image)
        
        # Get detector
        det = get_detector()
        
        # Run detection
        results = det.detect(img_array)
        
        # Generate Grad-CAM visualization
        gradcam_viz = GradCAMVisualizer(det.model)
        gradcam_output = gradcam_viz.generate(img_array)
        
        # Generate Saliency map
        saliency_gen = SaliencyMapGenerator()
        saliency_output = saliency_gen.generate(img_array)
        
        # Create annotated image with bounding boxes
        annotated_img = det.draw_detections(img_array.copy(), results['detections'])
        
        # Create Grad-CAM figure
        fig_gradcam, ax = plt.subplots(1, 1, figsize=(10, 8))
        ax.imshow(gradcam_output)
        ax.set_title('Grad-CAM Output', fontsize=14, fontweight='bold')
        ax.axis('off')
        gradcam_base64 = fig_to_base64(fig_gradcam)
        plt.close(fig_gradcam)
        
        # Create Saliency map figure with colorbar
        fig_saliency, axes = plt.subplots(1, 2, figsize=(14, 6))
        
        axes[0].imshow(img_array)
        axes[0].set_title('Original Image', fontsize=12)
        axes[0].axis('off')
        
        im = axes[1].imshow(saliency_output, cmap='viridis')
        axes[1].set_title('Saliency Map Output', fontsize=12)
        plt.colorbar(im, ax=axes[1], fraction=0.046, pad=0.04)
        
        saliency_base64 = fig_to_base64(fig_saliency)
        plt.close(fig_saliency)
        
        # Prepare response
        response = {
            'success': True,
            'statistics': {
                'total_weeds': results['total_weeds'],
                'weed_density': results['weed_density'],
                'affected_area_percent': results['affected_area_percent'],
                'healthy_area_percent': 100 - results['affected_area_percent'],
                'weed_types': results['weed_types'],
                'confidence_scores': results['confidence_scores'],
                'avg_confidence': results['avg_confidence']
            },
            'visualizations': {
                'annotated_image': image_to_base64(annotated_img),
                'gradcam': gradcam_base64,
                'saliency_map': saliency_base64
            },
            'detections': results['detections'],
            'recommendations': generate_recommendations(results)
        }
        
        return jsonify(response)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_recommendations(results):
    """Generate treatment recommendations based on detection results"""
    recommendations = []
    
    if results['total_weeds'] > 50:
        recommendations.append("High weed infestation detected. Immediate targeted treatment recommended.")
    elif results['total_weeds'] > 20:
        recommendations.append("Moderate weed presence. Schedule precision weeding within 3-5 days.")
    else:
        recommendations.append("Low weed count. Continue regular monitoring.")
    
    if results['affected_area_percent'] > 30:
        recommendations.append("Significant area affected. Consider zone-based treatment approach.")
    
    if 'Crabgrass' in [w['name'] for w in results['weed_types']]:
        recommendations.append("Crabgrass detected - apply pre-emergent herbicide to prevent spread.")
    
    if 'Bindweed' in [w['name'] for w in results['weed_types']]:
        recommendations.append("Bindweed infestation found - requires deep root treatment.")
    
    recommendations.append("Use MicroZard precision application for targeted treatment.")
    recommendations.append("Monitor soil moisture levels in affected areas.")
    
    return recommendations

@app.route('/train/status', methods=['GET'])
def training_status():
    """Get current training status"""
    status_file = 'models/training_status.json'
    if os.path.exists(status_file):
        import json
        with open(status_file, 'r') as f:
            return jsonify(json.load(f))
    return jsonify({'status': 'no_training', 'message': 'No training in progress'})

if __name__ == '__main__':
    print("Starting MicroZard Weed Detection API...")
    print("Loading YOLOv5 model...")
    get_detector()  # Pre-load model
    print("Model loaded successfully!")
    app.run(host='0.0.0.0', port=5000, debug=True)
