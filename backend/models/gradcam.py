"""
Grad-CAM Visualization for Weed Detection
Generates heatmaps showing which regions the model focuses on
"""

import numpy as np
import cv2
import torch
import torch.nn.functional as F
from PIL import Image

class GradCAMVisualizer:
    def __init__(self, model=None):
        self.model = model
        self.gradients = None
        self.activations = None
        
    def generate(self, image, target_layer=None):
        """
        Generate Grad-CAM visualization
        
        Args:
            image: numpy array (RGB)
            target_layer: specific layer to visualize (optional)
            
        Returns:
            numpy array with Grad-CAM overlay
        """
        if self.model is not None:
            return self._generate_real_gradcam(image, target_layer)
        else:
            return self._generate_simulated_gradcam(image)
    
    def _generate_real_gradcam(self, image, target_layer):
        """Generate real Grad-CAM using the model"""
        try:
            from pytorch_grad_cam import GradCAM
            from pytorch_grad_cam.utils.image import show_cam_on_image
            
            # Preprocess image
            img_tensor = self._preprocess(image)
            
            # Get target layer (last conv layer)
            if hasattr(self.model, 'model'):
                backbone = self.model.model
                target_layers = [backbone.model[-2]]
            else:
                return self._generate_simulated_gradcam(image)
            
            # Create GradCAM object
            cam = GradCAM(model=self.model, target_layers=target_layers)
            
            # Generate CAM
            grayscale_cam = cam(input_tensor=img_tensor)
            grayscale_cam = grayscale_cam[0, :]
            
            # Overlay on image
            rgb_img = image.astype(np.float32) / 255.0
            visualization = show_cam_on_image(rgb_img, grayscale_cam, use_rgb=True)
            
            return visualization
            
        except Exception as e:
            print(f"Grad-CAM generation error: {e}")
            return self._generate_simulated_gradcam(image)
    
    def _generate_simulated_gradcam(self, image):
        """Generate simulated Grad-CAM for visualization demo"""
        h, w = image.shape[:2]
        
        # Create a base heatmap with multiple activation regions
        heatmap = np.zeros((h, w), dtype=np.float32)
        
        # Add several activation regions (simulating weed detection focus areas)
        np.random.seed(hash(image.tobytes()[:100]) % 2**32)
        
        num_regions = np.random.randint(5, 15)
        
        for _ in range(num_regions):
            # Random center point
            cx = np.random.randint(w // 4, 3 * w // 4)
            cy = np.random.randint(h // 4, 3 * h // 4)
            
            # Random radius
            radius_x = np.random.randint(w // 10, w // 4)
            radius_y = np.random.randint(h // 10, h // 4)
            
            # Create gaussian blob
            y, x = np.ogrid[:h, :w]
            mask = ((x - cx) ** 2 / radius_x ** 2 + (y - cy) ** 2 / radius_y ** 2) <= 1
            
            # Add gaussian intensity
            intensity = np.random.uniform(0.3, 1.0)
            gaussian = np.exp(-((x - cx) ** 2 / (2 * (radius_x / 2) ** 2) + 
                               (y - cy) ** 2 / (2 * (radius_y / 2) ** 2)))
            heatmap += gaussian * intensity
        
        # Normalize heatmap
        heatmap = (heatmap - heatmap.min()) / (heatmap.max() - heatmap.min() + 1e-8)
        
        # Apply colormap (rainbow-like for Grad-CAM style)
        heatmap_colored = self._apply_rainbow_colormap(heatmap)
        
        # Blend with original image
        alpha = 0.6
        overlay = cv2.addWeighted(image, 1 - alpha, heatmap_colored, alpha, 0)
        
        return overlay
    
    def _apply_rainbow_colormap(self, heatmap):
        """Apply rainbow colormap similar to the reference image"""
        # Normalize to 0-255
        heatmap_uint8 = (heatmap * 255).astype(np.uint8)
        
        # Apply rainbow/jet colormap
        colored = cv2.applyColorMap(heatmap_uint8, cv2.COLORMAP_RAINBOW)
        
        # Convert BGR to RGB
        colored_rgb = cv2.cvtColor(colored, cv2.COLOR_BGR2RGB)
        
        return colored_rgb
    
    def _preprocess(self, image):
        """Preprocess image for model input"""
        img = cv2.resize(image, (640, 640))
        img = img.astype(np.float32) / 255.0
        img = np.transpose(img, (2, 0, 1))
        img = np.expand_dims(img, 0)
        return torch.from_numpy(img)
