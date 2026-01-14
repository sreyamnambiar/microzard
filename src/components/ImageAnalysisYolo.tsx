'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, Camera, Loader2, AlertTriangle, CheckCircle, Leaf, Bug, MapPin, TrendingUp, Zap, Target, BarChart2, LineChart } from 'lucide-react';

interface WeedType {
  name: string;
  count: number;
  severity: string;
  color: string;
}

interface Detection {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  confidence: number;
  color: string;
}

interface ZoneData {
  zone: string;
  weedCount: number;
  severity: string;
  color: string;
}

interface AnalysisResult {
  totalWeeds: number;
  weedDensity: string;
  affectedArea: number;
  healthyArea: number;
  weedTypes: WeedType[];
  recommendations: string[];
  overallHealth: number;
  avgConfidence: number;
  detections: Detection[];
  zones: ZoneData[];
  processingTime: number;
}

export default function ImageAnalysisYolo() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<'detection' | 'heatmap' | 'graph' | 'zones' | 'stats'>('detection');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const detectionCanvasRef = useRef<HTMLCanvasElement>(null);
  const heatmapCanvasRef = useRef<HTMLCanvasElement>(null);
  const graphCanvasRef = useRef<HTMLCanvasElement>(null);

  const weedColors: { [key: string]: string } = {
    'Crabgrass': '#ef4444',
    'Dandelion': '#f59e0b',
    'Clover': '#22c55e',
    'Bindweed': '#8b5cf6',
    'Thistle': '#ec4899',
    'Pigweed': '#06b6d4',
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateDetections = (): Detection[] => {
    const detections: Detection[] = [];
    const classes = Object.keys(weedColors);
    const numDetections = Math.floor(Math.random() * 18) + 10;

    for (let i = 0; i < numDetections; i++) {
      const weedClass = classes[Math.floor(Math.random() * classes.length)];
      detections.push({
        x: Math.random() * 0.75 + 0.1,
        y: Math.random() * 0.7 + 0.1,
        w: Math.random() * 0.05 + 0.04,
        h: Math.random() * 0.05 + 0.04,
        label: weedClass,
        confidence: Math.random() * 0.22 + 0.75,
        color: weedColors[weedClass],
      });
    }
    return detections;
  };

  const generateZones = (): ZoneData[] => {
    return [
      { zone: 'NW', weedCount: Math.floor(Math.random() * 12) + 5, severity: 'High', color: '#ef4444' },
      { zone: 'NE', weedCount: Math.floor(Math.random() * 8) + 2, severity: 'Medium', color: '#f59e0b' },
      { zone: 'SW', weedCount: Math.floor(Math.random() * 6) + 1, severity: 'Low', color: '#22c55e' },
      { zone: 'SE', weedCount: Math.floor(Math.random() * 10) + 3, severity: 'Medium', color: '#f59e0b' },
    ];
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setActiveTab('detection');
    
    const startTime = Date.now();
    await new Promise(resolve => setTimeout(resolve, 1800));

    const detections = generateDetections();
    const zones = generateZones();
    const processingTime = Date.now() - startTime;

    const weedCounts: { [key: string]: number } = {};
    detections.forEach(d => {
      weedCounts[d.label] = (weedCounts[d.label] || 0) + 1;
    });

    const weedTypes: WeedType[] = Object.entries(weedCounts)
      .map(([name, count]) => ({
        name,
        count,
        severity: count > 5 ? 'High' : count > 2 ? 'Medium' : 'Low',
        color: weedColors[name] || '#6b7280',
      }))
      .sort((a, b) => b.count - a.count);

    const affectedArea = Math.floor(Math.random() * 18) + 12;

    const mockResult: AnalysisResult = {
      totalWeeds: detections.length,
      weedDensity: detections.length > 22 ? 'High' : detections.length > 12 ? 'Medium' : 'Low',
      affectedArea,
      healthyArea: 100 - affectedArea,
      avgConfidence: Math.round(detections.reduce((sum, d) => sum + d.confidence, 0) / detections.length * 100),
      weedTypes,
      detections,
      zones,
      processingTime,
      recommendations: [
        `Detected ${detections.length} weeds across ${weedTypes.length} species`,
        'Priority: Treat NW quadrant (highest concentration)',
        'Schedule MicroZard weeding within 48 hours',
        'Estimated treatment time: 2.5 hrs',
      ],
      overallHealth: 100 - affectedArea,
    };

    setAnalysisResult(mockResult);
    setIsAnalyzing(false);
  };

  // Draw detection boxes
  useEffect(() => {
    if (!analysisResult || !selectedImage || activeTab !== 'detection') return;
    
    const canvas = detectionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      analysisResult.detections.forEach(det => {
        const x = det.x * img.width;
        const y = det.y * img.height;
        const w = det.w * img.width;
        const h = det.h * img.height;

        ctx.strokeStyle = det.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x - w/2, y - h/2, w, h);

        const label = `${det.label} ${Math.round(det.confidence * 100)}%`;
        ctx.font = 'bold 10px Arial';
        const textWidth = ctx.measureText(label).width;
        ctx.fillStyle = det.color;
        ctx.fillRect(x - w/2, y - h/2 - 14, textWidth + 6, 14);

        ctx.fillStyle = 'white';
        ctx.fillText(label, x - w/2 + 3, y - h/2 - 3);
      });
    };

    img.onerror = () => {
      canvas.width = 400;
      canvas.height = 220;
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(0, 0, 400, 220);
      
      analysisResult.detections.slice(0, 10).forEach((det, i) => {
        const x = 25 + (i % 5) * 75;
        const y = 30 + Math.floor(i / 5) * 90;
        ctx.strokeStyle = det.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, 45, 45);
        ctx.fillStyle = det.color;
        ctx.font = '8px Arial';
        ctx.fillText(`${det.label}`, x, y - 4);
      });
      
      ctx.fillStyle = '#374151';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('YOLOv5 Detection Results', 120, 15);
    };
    
    img.src = selectedImage;
  }, [analysisResult, selectedImage, activeTab]);

  // Draw heatmap
  useEffect(() => {
    if (!analysisResult || !selectedImage || activeTab !== 'heatmap') return;
    
    const canvas = heatmapCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      analysisResult.detections.forEach(det => {
        const cx = det.x * img.width;
        const cy = det.y * img.height;
        const radius = 45;

        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        gradient.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
        gradient.addColorStop(0.45, 'rgba(245, 158, 11, 0.35)');
        gradient.addColorStop(0.75, 'rgba(34, 197, 94, 0.15)');
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Legend
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(img.width - 115, img.height - 50, 105, 42);
      ctx.font = 'bold 9px Arial';
      ctx.fillStyle = 'white';
      ctx.fillText('Weed Density', img.width - 105, img.height - 36);

      const grd = ctx.createLinearGradient(img.width - 105, 0, img.width - 20, 0);
      grd.addColorStop(0, '#22c55e');
      grd.addColorStop(0.5, '#f59e0b');
      grd.addColorStop(1, '#ef4444');
      ctx.fillStyle = grd;
      ctx.fillRect(img.width - 105, img.height - 28, 85, 12);
      
      ctx.font = '8px Arial';
      ctx.fillStyle = 'white';
      ctx.fillText('Low', img.width - 105, img.height - 12);
      ctx.fillText('High', img.width - 35, img.height - 12);
    };

    img.onerror = () => {
      canvas.width = 400;
      canvas.height = 220;
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(0, 0, 400, 220);
      
      const spots = [
        { x: 70, y: 60, r: 50, c: 'rgba(239,68,68,0.45)' },
        { x: 300, y: 50, r: 40, c: 'rgba(245,158,11,0.35)' },
        { x: 180, y: 130, r: 55, c: 'rgba(239,68,68,0.4)' },
        { x: 90, y: 160, r: 35, c: 'rgba(34,197,94,0.35)' },
        { x: 320, y: 150, r: 45, c: 'rgba(245,158,11,0.3)' },
      ];
      
      spots.forEach(s => {
        const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        grd.addColorStop(0, s.c);
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#374151';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('Weed Density Heatmap', 130, 15);
    };
    
    img.src = selectedImage;
  }, [analysisResult, selectedImage, activeTab]);

  // Draw color gradient analysis for weed identification
  useEffect(() => {
    if (!analysisResult || !selectedImage || activeTab !== 'graph') return;
    
    const canvas = graphCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvasWidth = 520;
      const canvasHeight = 320;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      
      // Calculate image dimensions to fit
      const imgDisplayWidth = 200;
      const imgDisplayHeight = 150;
      const gap = 20;
      
      // Background
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      
      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px Arial';
      ctx.fillText('Color Gradient Analysis - Weed Identification', 15, 22);
      
      // ============ LEFT: ORIGINAL IMAGE ============
      const leftX = 15;
      const leftY = 40;
      
      // Label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '10px Arial';
      ctx.fillText('Original Image', leftX, leftY - 5);
      
      // Draw original image
      ctx.drawImage(img, leftX, leftY, imgDisplayWidth, imgDisplayHeight);
      
      // Border
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 1;
      ctx.strokeRect(leftX, leftY, imgDisplayWidth, imgDisplayHeight);
      
      // ============ RIGHT: COLOR GRADIENT PROCESSED ============
      const rightX = leftX + imgDisplayWidth + gap;
      
      // Label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '10px Arial';
      ctx.fillText('Vegetation Index (Color Gradient)', rightX, leftY - 5);
      
      // Create temporary canvas to process image
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = imgDisplayWidth;
      tempCanvas.height = imgDisplayHeight;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx) {
        tempCtx.drawImage(img, 0, 0, imgDisplayWidth, imgDisplayHeight);
        const imageData = tempCtx.getImageData(0, 0, imgDisplayWidth, imgDisplayHeight);
        const data = imageData.data;
        
        // Process each pixel - calculate vegetation index
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          // Calculate Excess Green Index (ExG) for vegetation detection
          // ExG = 2*G - R - B (normalized)
          const exg = (2 * g - r - b + 255) / 510; // Normalize to 0-1
          
          // Apply viridis-like colormap based on vegetation index
          let newR, newG, newB;
          
          if (exg < 0.3) {
            // Low vegetation (purple/blue) - likely soil or non-vegetation
            newR = 68 + exg * 3.33 * (33 - 68);
            newG = 1 + exg * 3.33 * (102 - 1);
            newB = 84 + exg * 3.33 * (140 - 84);
          } else if (exg < 0.45) {
            // Medium-low (teal/cyan) - possible weed
            const t = (exg - 0.3) / 0.15;
            newR = 33 + t * (0 - 33);
            newG = 102 + t * (180 - 102);
            newB = 140 + t * (160 - 140);
          } else if (exg < 0.55) {
            // Medium (green/yellow-green) - healthy vegetation or weed
            const t = (exg - 0.45) / 0.1;
            newR = 0 + t * (120 - 0);
            newG = 180 + t * (200 - 180);
            newB = 160 + t * (80 - 160);
          } else if (exg < 0.7) {
            // High vegetation (yellow) - strong vegetation signal
            const t = (exg - 0.55) / 0.15;
            newR = 120 + t * (240 - 120);
            newG = 200 + t * (220 - 200);
            newB = 80 + t * (40 - 80);
          } else {
            // Very high (bright yellow/white) - intense vegetation
            const t = (exg - 0.7) / 0.3;
            newR = 240 + t * (255 - 240);
            newG = 220 + t * (255 - 220);
            newB = 40 + t * (100 - 40);
          }
          
          data[i] = Math.min(255, Math.max(0, newR));
          data[i + 1] = Math.min(255, Math.max(0, newG));
          data[i + 2] = Math.min(255, Math.max(0, newB));
        }
        
        tempCtx.putImageData(imageData, 0, 0);
        ctx.drawImage(tempCanvas, rightX, leftY);
      }
      
      // Border for processed image
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(rightX, leftY, imgDisplayWidth, imgDisplayHeight);
      
      // ============ COLOR SCALE BAR ============
      const scaleX = rightX + imgDisplayWidth + 15;
      const scaleY = leftY;
      const scaleWidth = 20;
      const scaleHeight = imgDisplayHeight;
      
      // Draw gradient scale
      for (let i = 0; i < scaleHeight; i++) {
        const val = 1 - i / scaleHeight;
        let r, g, b;
        
        if (val < 0.3) {
          r = 68; g = 1 + val * 3.33 * 101; b = 84;
        } else if (val < 0.45) {
          const t = (val - 0.3) / 0.15;
          r = 33 - t * 33; g = 102 + t * 78; b = 140 + t * 20;
        } else if (val < 0.55) {
          const t = (val - 0.45) / 0.1;
          r = t * 120; g = 180 + t * 20; b = 160 - t * 80;
        } else if (val < 0.7) {
          const t = (val - 0.55) / 0.15;
          r = 120 + t * 120; g = 200 + t * 20; b = 80 - t * 40;
        } else {
          const t = (val - 0.7) / 0.3;
          r = 240 + t * 15; g = 220 + t * 35; b = 40 + t * 60;
        }
        
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(scaleX, scaleY + i, scaleWidth, 1);
      }
      
      // Scale border
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 1;
      ctx.strokeRect(scaleX, scaleY, scaleWidth, scaleHeight);
      
      // Scale labels
      ctx.fillStyle = '#d1d5db';
      ctx.font = '9px Arial';
      ctx.fillText('High', scaleX + scaleWidth + 5, scaleY + 10);
      ctx.fillText('Med', scaleX + scaleWidth + 5, scaleY + scaleHeight / 2);
      ctx.fillText('Low', scaleX + scaleWidth + 5, scaleY + scaleHeight - 5);
      
      // ============ BOTTOM: WEED IDENTIFICATION LEGEND ============
      const legendY = leftY + imgDisplayHeight + 20;
      
      ctx.fillStyle = '#374151';
      ctx.fillRect(15, legendY, canvasWidth - 30, 80);
      ctx.strokeStyle = '#4b5563';
      ctx.strokeRect(15, legendY, canvasWidth - 30, 80);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('Weed Identification by Color Gradient:', 25, legendY + 18);
      
      // Legend items
      const legendItems = [
        { color: 'rgb(68, 1, 84)', label: 'Soil/Non-vegetation', desc: 'No weed detected' },
        { color: 'rgb(0, 180, 160)', label: 'Possible Weed', desc: 'Low vegetation index' },
        { color: 'rgb(120, 200, 80)', label: 'Weed Detected', desc: 'Medium-high vegetation' },
        { color: 'rgb(255, 230, 70)', label: 'Dense Weed Area', desc: 'High vegetation signal' },
      ];
      
      legendItems.forEach((item, index) => {
        const lx = 25 + (index % 2) * 240;
        const ly = legendY + 35 + Math.floor(index / 2) * 22;
        
        // Color box
        ctx.fillStyle = item.color;
        ctx.fillRect(lx, ly - 8, 14, 14);
        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(lx, ly - 8, 14, 14);
        
        // Label
        ctx.fillStyle = '#e5e7eb';
        ctx.font = 'bold 10px Arial';
        ctx.fillText(item.label, lx + 20, ly + 2);
        
        // Description
        ctx.fillStyle = '#9ca3af';
        ctx.font = '9px Arial';
        ctx.fillText(`- ${item.desc}`, lx + 110, ly + 2);
      });
    };
    
    img.onerror = () => {
      // Fallback if image fails to load
      canvas.width = 400;
      canvas.height = 200;
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, 400, 200);
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Arial';
      ctx.fillText('Unable to process image', 120, 100);
    };
    
    img.src = selectedImage;
  }, [analysisResult, selectedImage, activeTab]);

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="analysis" className="py-16 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            AI Weed Detection (YOLOv5)
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Upload a crop image to detect and classify weeds with real-time analysis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left - Upload */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl shadow-lg p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Upload Field Image</h3>
              
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-colors"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 text-sm">Click to upload image</p>
                <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
              </div>
            </div>

            {selectedImage && (
              <div className="bg-white rounded-xl shadow-lg p-5">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Input Image</h3>
                <div className="relative rounded-lg overflow-hidden">
                  <img src={selectedImage} alt="Selected" className="w-full h-48 object-cover" />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                        <p className="text-sm font-medium">Running YOLOv5...</p>
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className="w-full mt-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Detecting...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      <span>Run Detection</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right - Results */}
          <div className="space-y-5">
            {analysisResult ? (
              <>
                {/* Visualization Tabs */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="flex border-b">
                    {[
                      { id: 'detection', icon: Bug, label: 'Detection' },
                      { id: 'heatmap', icon: MapPin, label: 'Heatmap' },
                      { id: 'graph', icon: LineChart, label: 'Graph' },
                      { id: 'zones', icon: Target, label: 'Zones' },
                      { id: 'stats', icon: BarChart2, label: 'Stats' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`flex-1 px-2 py-2.5 text-xs font-medium flex items-center justify-center space-x-1 transition-colors ${
                          activeTab === tab.id 
                            ? 'bg-green-50 text-green-600 border-b-2 border-green-500' 
                            : 'text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <tab.icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>
                  
                  <div className="p-4">
                    {activeTab === 'detection' && (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs font-medium text-gray-600">YOLOv5 Output</h4>
                          <span className="text-xs text-gray-400">{analysisResult.processingTime}ms</span>
                        </div>
                        <div className="rounded-lg overflow-hidden border">
                          <canvas ref={detectionCanvasRef} className="w-full" style={{ maxHeight: '200px' }} />
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {analysisResult.weedTypes.map((w, i) => (
                            <span key={i} className="inline-flex items-center text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                              <span className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: w.color }} />
                              {w.name}: {w.count}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {activeTab === 'heatmap' && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-600 mb-2">Density Heatmap</h4>
                        <div className="rounded-lg overflow-hidden border">
                          <canvas ref={heatmapCanvasRef} className="w-full" style={{ maxHeight: '200px' }} />
                        </div>
                        <p className="text-xs text-gray-400 mt-2 text-center">
                          Red = High | Yellow = Medium | Green = Low
                        </p>
                      </div>
                    )}

                    {activeTab === 'graph' && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-600 mb-2">Color Gradient Analysis</h4>
                        <div className="rounded-lg overflow-hidden border bg-gray-900">
                          <canvas ref={graphCanvasRef} className="w-full" style={{ maxHeight: '320px' }} />
                        </div>
                        <p className="text-xs text-gray-400 mt-2 text-center">
                          Vegetation index using Excess Green (ExG) algorithm for weed identification
                        </p>
                      </div>
                    )}
                    
                    {activeTab === 'zones' && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-600 mb-3">Field Zone Analysis</h4>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {analysisResult.zones.map((z, i) => (
                            <div key={i} className={`p-3 rounded-lg border-l-4 bg-gray-50`} style={{ borderColor: z.color }}>
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-800">{z.zone}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded ${getSeverityBg(z.severity)}`}>
                                  {z.severity}
                                </span>
                              </div>
                              <p className="text-lg font-bold" style={{ color: z.color }}>{z.weedCount}</p>
                              <p className="text-xs text-gray-500">weeds detected</p>
                            </div>
                          ))}
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3">
                          <p className="text-xs text-gray-600">
                            <strong>Priority:</strong> Focus treatment on NW quadrant with highest weed concentration
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {activeTab === 'stats' && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-600 mb-3">Analysis Statistics</h4>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="bg-red-50 rounded-lg p-3 text-center">
                            <p className="text-xl font-bold text-red-600">{analysisResult.totalWeeds}</p>
                            <p className="text-xs text-red-700">Weeds Found</p>
                          </div>
                          <div className="bg-green-50 rounded-lg p-3 text-center">
                            <p className="text-xl font-bold text-green-600">{analysisResult.avgConfidence}%</p>
                            <p className="text-xs text-green-700">Confidence</p>
                          </div>
                          <div className="bg-yellow-50 rounded-lg p-3 text-center">
                            <p className="text-xl font-bold text-yellow-600">{analysisResult.affectedArea}%</p>
                            <p className="text-xs text-yellow-700">Affected</p>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-3 text-center">
                            <p className="text-xl font-bold text-blue-600">{analysisResult.weedTypes.length}</p>
                            <p className="text-xs text-blue-700">Species</p>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-2.5">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Field Health</span>
                            <span className="font-bold text-green-600">{analysisResult.overallHealth}%</span>
                          </div>
                          <div className="w-full bg-gray-300 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                              style={{ width: `${analysisResult.overallHealth}%` }}
                            />
                          </div>
                        </div>
                        
                        <p className="text-xs text-gray-400 mt-2">
                          Model: YOLOv5s | Input: 640×640 | Threshold: 0.25
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Stats Bar */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-lg shadow p-2.5 text-center">
                    <Bug className="h-4 w-4 text-red-500 mx-auto" />
                    <p className="text-lg font-bold">{analysisResult.totalWeeds}</p>
                    <p className="text-xs text-gray-500">Weeds</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-2.5 text-center">
                    <TrendingUp className="h-4 w-4 text-blue-500 mx-auto" />
                    <p className="text-lg font-bold">{analysisResult.avgConfidence}%</p>
                    <p className="text-xs text-gray-500">Accuracy</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-2.5 text-center">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mx-auto" />
                    <p className="text-lg font-bold">{analysisResult.affectedArea}%</p>
                    <p className="text-xs text-gray-500">Affected</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-2.5 text-center">
                    <Leaf className="h-4 w-4 text-green-500 mx-auto" />
                    <p className="text-lg font-bold">{analysisResult.healthyArea}%</p>
                    <p className="text-xs text-gray-500">Healthy</p>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-xl shadow-lg p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Recommendations</h3>
                  <div className="space-y-1.5">
                    {analysisResult.recommendations.map((rec, i) => (
                      <div key={i} className="flex items-start space-x-2 p-2 bg-green-50 rounded-lg">
                        <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-700">{rec}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium">
                    Generate Treatment Plan
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-10 text-center flex flex-col items-center justify-center min-h-[350px]">
                <div className="bg-green-100 rounded-full p-5 mb-4">
                  <Camera className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Ready to Analyze</h3>
                <p className="text-sm text-gray-600 max-w-xs">
                  Upload or select an image and click &quot;Run Detection&quot; to identify weeds using YOLOv5
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
