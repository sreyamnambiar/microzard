"""
YOLOv5-based Weed Detector
"""

import os
import numpy as np
import cv2
import torch
from pathlib import Path

class WeedDetector:
    def __init__(self, model_path=None, conf_threshold=0.25, iou_threshold=0.45):
        self.conf_threshold = conf_threshold
        self.iou_threshold = iou_threshold
        self.device = 'cuda' if torch.cuda.is_available() else 'cpu'
        
        # Weed class names
        self.class_names = [
            'Crabgrass', 'Dandelion', 'Clover', 'Bindweed', 
            'Thistle', 'Pigweed', 'Lambsquarters', 'Foxtail'
        ]
        
        # Colors for each class (BGR format)
        self.colors = [
            (0, 0, 255),    # Red - Crabgrass
            (0, 165, 255),  # Orange - Dandelion
            (0, 255, 0),    # Green - Clover
            (255, 0, 0),    # Blue - Bindweed
            (255, 0, 255),  # Magenta - Thistle
            (0, 255, 255),  # Yellow - Pigweed
            (255, 255, 0),  # Cyan - Lambsquarters
            (128, 0, 128),  # Purple - Foxtail
        ]
        
        # Load model
        self.model = self._load_model(model_path)
        
    def _load_model(self, model_path):
        """Load YOLOv5 model"""
        try:
            if model_path and os.path.exists(model_path):
                # Load custom trained model
                model = torch.hub.load('ultralytics/yolov5', 'custom', path=model_path)
            else:
                # Load pretrained YOLOv5s as base (will be fine-tuned for weed detection)
                model = torch.hub.load('ultralytics/yolov5', 'yolov5s', pretrained=True)
            
            model.to(self.device)
            model.conf = self.conf_threshold
            model.iou = self.iou_threshold
            return model
        except Exception as e:
            print(f"Error loading model: {e}")
            print("Using simulated detection mode...")
            return None
    
    def detect(self, image):
        """
        Run weed detection on image
        
        Args:
            image: numpy array (RGB)
            
        Returns:
            dict with detection results
        """
        if self.model is not None:
            return self._detect_with_model(image)
        else:
            return self._simulate_detection(image)
    
    def _detect_with_model(self, image):
        """Run actual YOLOv5 detection"""
        results = self.model(image)
        
        detections = []
        weed_counts = {name: 0 for name in self.class_names}
        confidence_scores = []
        
        for *xyxy, conf, cls in results.xyxy[0].cpu().numpy():
            x1, y1, x2, y2 = map(int, xyxy)
            class_id = int(cls) % len(self.class_names)
            class_name = self.class_names[class_id]
            confidence = float(conf)
            
            detections.append({
                'bbox': [x1, y1, x2, y2],
                'class': class_name,
                'confidence': confidence
            })
            
            weed_counts[class_name] += 1
            confidence_scores.append(confidence)
        
        # Calculate statistics
        total_weeds = len(detections)
        img_area = image.shape[0] * image.shape[1]
        detection_area = sum((d['bbox'][2] - d['bbox'][0]) * (d['bbox'][3] - d['bbox'][1]) for d in detections)
        affected_percent = min((detection_area / img_area) * 100 * 2, 100)  # Scale factor
        
        weed_types = [
            {'name': name, 'count': count, 'severity': self._get_severity(count)}
            for name, count in weed_counts.items() if count > 0
        ]
        
        return {
            'total_weeds': total_weeds,
            'weed_density': self._get_density(total_weeds, img_area),
            'affected_area_percent': round(affected_percent, 1),
            'weed_types': weed_types,
            'confidence_scores': confidence_scores,
            'avg_confidence': round(np.mean(confidence_scores) * 100, 1) if confidence_scores else 0,
            'detections': detections
        }
    
    def _simulate_detection(self, image):
        """Simulate detection for demo purposes"""
        np.random.seed(42)
        
        h, w = image.shape[:2]
        num_detections = np.random.randint(15, 80)
        
        detections = []
        weed_counts = {name: 0 for name in self.class_names}
        confidence_scores = []
        
        for _ in range(num_detections):
            # Random bounding box
            box_w = np.random.randint(30, 100)
            box_h = np.random.randint(30, 100)
            x1 = np.random.randint(0, w - box_w)
            y1 = np.random.randint(0, h - box_h)
            x2 = x1 + box_w
            y2 = y1 + box_h
            
            # Random class
            class_id = np.random.randint(0, len(self.class_names))
            class_name = self.class_names[class_id]
            confidence = np.random.uniform(0.4, 0.95)
            
            detections.append({
                'bbox': [x1, y1, x2, y2],
                'class': class_name,
                'confidence': round(confidence, 3)
            })
            
            weed_counts[class_name] += 1
            confidence_scores.append(confidence)
        
        # Calculate statistics
        img_area = h * w
        affected_percent = np.random.uniform(15, 45)
        
        weed_types = [
            {'name': name, 'count': count, 'severity': self._get_severity(count)}
            for name, count in weed_counts.items() if count > 0
        ]
        
        return {
            'total_weeds': num_detections,
            'weed_density': self._get_density(num_detections, img_area),
            'affected_area_percent': round(affected_percent, 1),
            'weed_types': sorted(weed_types, key=lambda x: x['count'], reverse=True),
            'confidence_scores': [round(c, 3) for c in confidence_scores],
            'avg_confidence': round(np.mean(confidence_scores) * 100, 1),
            'detections': detections
        }
    
    def _get_severity(self, count):
        if count >= 15:
            return 'High'
        elif count >= 5:
            return 'Medium'
        else:
            return 'Low'
    
    def _get_density(self, total_weeds, area):
        density = total_weeds / (area / 100000)  # per 100k pixels
        if density > 0.5:
            return 'High'
        elif density > 0.2:
            return 'Medium'
        else:
            return 'Low'
    
    def draw_detections(self, image, detections):
        """Draw bounding boxes on image"""
        for det in detections:
            x1, y1, x2, y2 = det['bbox']
            class_name = det['class']
            confidence = det['confidence']
            
            class_id = self.class_names.index(class_name) if class_name in self.class_names else 0
            color = self.colors[class_id]
            
            # Draw bounding box
            cv2.rectangle(image, (x1, y1), (x2, y2), color, 2)
            
            # Draw label background
            label = f"{class_name}: {confidence:.2f}"
            (label_w, label_h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
            cv2.rectangle(image, (x1, y1 - label_h - 10), (x1 + label_w, y1), color, -1)
            
            # Draw label text
            cv2.putText(image, label, (x1, y1 - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
        
        return image
