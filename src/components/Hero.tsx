import { Sprout, Bot, Wifi, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-green-50 via-white to-green-100 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              <Bot className="h-4 w-4" />
              <span>Hardware + Software Solution</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Smart Weeding<br />
              <span className="text-green-500">Robot System</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl">
              MicroZard autonomous robots capture field data and sync with our AI-powered dashboard for real-time weed detection and precision treatment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/pricing" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                View Pricing
              </Link>
              <Link href="/login" className="border border-green-500 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg font-medium transition-colors">
                Login to Dashboard
              </Link>
            </div>
            
            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Bot className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Autonomous Robot</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Wifi className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-sm text-gray-700">Real-time Sync</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                </div>
                <span className="text-sm text-gray-700">AI Analysis</span>
              </div>
            </div>

            <div className="flex items-center space-x-6 pt-4 border-t border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">50%</p>
                <p className="text-xs text-gray-500">Less Chemicals</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">25%</p>
                <p className="text-xs text-gray-500">Higher Yields</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">30%</p>
                <p className="text-xs text-gray-500">Water Saved</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border border-green-100">
              <img
                src="/images/microzard-robot.png"
                alt="MicroZard autonomous weeding robot"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-green-200">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-sm font-medium text-gray-900">Robot Online</p>
                </div>
                <p className="text-xs text-gray-600">Synced with dashboard</p>
              </div>
              <div className="absolute top-4 right-4 bg-green-500 text-white rounded-full p-2">
                <Sprout className="h-5 w-5" />
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100 hidden lg:block">
              <p className="text-xs text-gray-500 mb-1">Latest Analysis</p>
              <p className="text-lg font-bold text-gray-900">847 weeds</p>
              <p className="text-xs text-green-600">detected in 12 acres</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
