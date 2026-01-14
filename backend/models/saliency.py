"""
Saliency Map Generator for Weed Detection
Creates pixel-level importance maps showing areas of interest
"""

import numpy as np
import cv2
from scipy.ndimage import gaussian_filter

class SaliencyMapGenerator:
    def __init__(self):
        pass
    
    def generate(self, image):
        """
        Generate saliency map for the input image
        
        Args:
            image: numpy array (RGB)
            
        Returns:
            numpy array with saliency values
        """
        # Convert to grayscale for intensity analysis
        if len(image.shape) == 3:
            gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        else:
            gray = image.copy()
        
        # Method 1: Spectral Residual Saliency
        spectral_saliency = self._spectral_residual_saliency(gray)
        
        # Method 2: Color-based saliency (for detecting green variations - weeds)
        color_saliency = self._color_saliency(image)
        
        # Method 3: Edge-based saliency
        edge_saliency = self._edge_saliency(gray)
        
        # Combine all saliency methods
        combined = (0.4 * spectral_saliency + 
                   0.4 * color_saliency + 
                   0.2 * edge_saliency)
        
        # Normalize
        combined = (combined - combined.min()) / (combined.max() - combined.min() + 1e-8)
        
        # Apply gaussian smoothing for cleaner visualization
        combined = gaussian_filter(combined, sigma=3)
        
        return combined
    
    def _spectral_residual_saliency(self, gray):
        """
        Spectral Residual approach for saliency detection
        Based on Hou & Zhang (2007)
        """
        # Resize for faster processing
        scale = 64
        small = cv2.resize(gray, (scale, scale), interpolation=cv2.INTER_AREA)
        
        # FFT
        f = np.fft.fft2(small.astype(np.float32))
        fshift = np.fft.fftshift(f)
        
        # Log amplitude spectrum
        magnitude = np.abs(fshift)
        log_amplitude = np.log(magnitude + 1e-8)
        
        # Phase
        phase = np.angle(fshift)
        
        # Spectral residual (difference from average)
        avg_log_amplitude = gaussian_filter(log_amplitude, sigma=3)
        spectral_residual = log_amplitude - avg_log_amplitude
        
        # Reconstruct with residual
        saliency_fft = np.exp(spectral_residual + 1j * phase)
        saliency_fft = np.fft.ifftshift(saliency_fft)
        saliency = np.fft.ifft2(saliency_fft)
        saliency = np.abs(saliency) ** 2
        
        # Smooth and resize back
        saliency = gaussian_filter(saliency, sigma=2)
        saliency = cv2.resize(saliency, (gray.shape[1], gray.shape[0]))
        
        # Normalize
        saliency = (saliency - saliency.min()) / (saliency.max() - saliency.min() + 1e-8)
        
        return saliency
    
    def _color_saliency(self, image):
        """
        Color-based saliency focusing on vegetation detection
        Useful for distinguishing weeds from crops
        """
        # Convert to LAB color space
        lab = cv2.cvtColor(image, cv2.COLOR_RGB2LAB).astype(np.float32)
        
        # Split channels
        L, a, b = cv2.split(lab)
        
        # Calculate mean values
        L_mean = np.mean(L)
        a_mean = np.mean(a)
        b_mean = np.mean(b)
        
        # Calculate saliency as distance from mean
        saliency = np.sqrt((L - L_mean) ** 2 + (a - a_mean) ** 2 + (b - b_mean) ** 2)
        
        # Extra emphasis on green channel variations (for weed detection)
        hsv = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)
        h, s, v = cv2.split(hsv)
        
        # Detect green hue variations (weeds often have different green than crops)
        green_mask = ((h > 25) & (h < 85) & (s > 30)).astype(np.float32)
        green_variation = np.abs(h.astype(np.float32) - 60)  # 60 is pure green in HSV
        green_variation = green_variation * green_mask
        
        # Combine
        saliency = saliency + 0.5 * green_variation
        
        # Normalize
        saliency = (saliency - saliency.min()) / (saliency.max() - saliency.min() + 1e-8)
        
        return saliency
    
    def _edge_saliency(self, gray):
        """
        Edge-based saliency using Sobel operators
        Weeds often have distinct edge patterns
        """
        # Sobel edge detection
        sobel_x = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
        sobel_y = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
        
        # Edge magnitude
        edges = np.sqrt(sobel_x ** 2 + sobel_y ** 2)
        
        # Normalize
        edges = (edges - edges.min()) / (edges.max() - edges.min() + 1e-8)
        
        return edges
    
    def generate_with_figure(self, image):
        """
        Generate saliency map and return both the map and a matplotlib figure
        """
        import matplotlib.pyplot as plt
        
        saliency = self.generate(image)
        
        fig, axes = plt.subplots(1, 2, figsize=(14, 6))
        
        # Original image
        axes[0].imshow(image)
        axes[0].set_title('Original Image', fontsize=12, fontweight='bold')
        axes[0].set_xlabel('Pixel X')
        axes[0].set_ylabel('Pixel Y')
        
        # Saliency map with viridis colormap
        im = axes[1].imshow(saliency, cmap='viridis')
        axes[1].set_title('Saliency Map Output', fontsize=12, fontweight='bold')
        axes[1].set_xlabel('Pixel X')
        axes[1].set_ylabel('Pixel Y')
        
        # Add colorbar
        cbar = plt.colorbar(im, ax=axes[1], fraction=0.046, pad=0.04)
        cbar.set_label('Saliency Intensity', rotation=270, labelpad=15)
        
        plt.tight_layout()
        
        return saliency, fig
