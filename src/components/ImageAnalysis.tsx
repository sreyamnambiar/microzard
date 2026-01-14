'use client';

import { useState, useRef } from 'react';
import { Upload, Camera, Loader2, AlertTriangle, CheckCircle, Leaf, Bug, Droplets } from 'lucide-react';

interface AnalysisResult {
  totalWeeds: number;
  weedDensity: string;
  affectedArea: number;
  healthyArea: number;
  weedTypes: { name: string; count: number; severity: string }[];
  recommendations: string[];
  overallHealth: number;
}

export default function ImageAnalysis() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleImages = [
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop',
  ];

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

  const handleSampleImage = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setAnalysisResult(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    
    // Simulate API call with random analysis results
    await new Promise(resolve => setTimeout(resolve, 2500));

    const mockResult: AnalysisResult = {
      totalWeeds: Math.floor(Math.random() * 150) + 20,
      weedDensity: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      affectedArea: Math.floor(Math.random() * 40) + 10,
      healthyArea: 0,
      weedTypes: [
        { name: 'Crabgrass', count: Math.floor(Math.random() * 50) + 10, severity: 'High' },
        { name: 'Dandelion', count: Math.floor(Math.random() * 30) + 5, severity: 'Medium' },
        { name: 'Clover', count: Math.floor(Math.random() * 20) + 5, severity: 'Low' },
        { name: 'Bindweed', count: Math.floor(Math.random() * 25) + 5, severity: 'High' },
      ],
      recommendations: [
        'Apply targeted treatment to the northeast section',
        'Schedule precision weeding within 3-5 days',
        'Monitor soil moisture levels in affected areas',
        'Consider cover crop rotation next season',
      ],
      overallHealth: Math.floor(Math.random() * 30) + 60,
    };
    mockResult.healthyArea = 100 - mockResult.affectedArea;

    setAnalysisResult(mockResult);
    setIsAnalyzing(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-500 bg-red-50';
      case 'Medium': return 'text-yellow-500 bg-yellow-50';
      case 'Low': return 'text-green-500 bg-green-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const getDensityColor = (density: string) => {
    switch (density) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <section id="analysis" className="py-20 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Crop Analysis
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload or select a crop image to instantly detect weeds and get precision treatment recommendations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Select or Upload Image</h3>
              
              {/* Upload Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-colors"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-400">PNG, JPG, WEBP up to 10MB</p>
              </div>

              {/* Sample Images */}
              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-3">Or try with sample images:</p>
                <div className="grid grid-cols-3 gap-3">
                  {sampleImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => handleSampleImage(img)}
                      className={`relative rounded-lg overflow-hidden aspect-video border-2 transition-all ${
                        selectedImage === img ? 'border-green-500 ring-2 ring-green-200' : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <img src={img} alt={`Sample ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Image Preview */}
            {selectedImage && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Selected Image</h3>
                <div className="relative rounded-xl overflow-hidden">
                  <img src={selectedImage} alt="Selected crop" className="w-full h-64 object-cover" />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="h-12 w-12 animate-spin mx-auto mb-3" />
                        <p className="font-medium">Analyzing image...</p>
                        <p className="text-sm text-gray-300">Detecting weeds and crop health</p>
                      </div>
                    </div>
                  )}
                  {analysisResult && (
                    <div className="absolute inset-0 bg-black/30 pointer-events-none">
                      {/* Simulated detection boxes */}
                      <div className="absolute top-[20%] left-[15%] w-12 h-12 border-2 border-red-500 rounded-lg animate-pulse" />
                      <div className="absolute top-[40%] left-[60%] w-10 h-10 border-2 border-red-500 rounded-lg animate-pulse" />
                      <div className="absolute top-[60%] left-[30%] w-14 h-14 border-2 border-yellow-500 rounded-lg animate-pulse" />
                      <div className="absolute top-[25%] left-[75%] w-8 h-8 border-2 border-red-500 rounded-lg animate-pulse" />
                      <div className="absolute top-[70%] left-[70%] w-11 h-11 border-2 border-yellow-500 rounded-lg animate-pulse" />
                    </div>
                  )}
                </div>
                <button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className="w-full mt-4 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Camera className="h-5 w-5" />
                      <span>Analyze Image</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Analysis Results Section */}
          <div className="space-y-6">
            {analysisResult ? (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl shadow-lg p-5">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-red-100 rounded-lg p-2">
                        <Bug className="h-5 w-5 text-red-500" />
                      </div>
                      <span className="text-sm text-gray-600">Total Weeds</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{analysisResult.totalWeeds}</p>
                    <p className={`text-sm font-medium ${getDensityColor(analysisResult.weedDensity)}`}>
                      {analysisResult.weedDensity} Density
                    </p>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-5">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-green-100 rounded-lg p-2">
                        <Leaf className="h-5 w-5 text-green-500" />
                      </div>
                      <span className="text-sm text-gray-600">Crop Health</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{analysisResult.overallHealth}%</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${analysisResult.overallHealth}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-5">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-yellow-100 rounded-lg p-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      </div>
                      <span className="text-sm text-gray-600">Affected Area</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{analysisResult.affectedArea}%</p>
                    <p className="text-sm text-gray-500">of total field</p>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-5">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-blue-100 rounded-lg p-2">
                        <Droplets className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="text-sm text-gray-600">Healthy Area</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{analysisResult.healthyArea}%</p>
                    <p className="text-sm text-gray-500">of total field</p>
                  </div>
                </div>

                {/* Weed Types Breakdown */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Detected Weed Types</h3>
                  <div className="space-y-3">
                    {analysisResult.weedTypes.map((weed, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 rounded-full bg-red-400" />
                          <span className="font-medium text-gray-900">{weed.name}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-gray-600">{weed.count} detected</span>
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${getSeverityColor(weed.severity)}`}>
                            {weed.severity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Treatment Recommendations</h3>
                  <div className="space-y-3">
                    {analysisResult.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{rec}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors">
                    Generate Treatment Plan
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="bg-gray-100 rounded-full p-6 mb-6">
                  <Camera className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Analysis Yet</h3>
                <p className="text-gray-600 max-w-sm">
                  Upload or select a crop image and click &quot;Analyze Image&quot; to detect weeds and get treatment recommendations.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
