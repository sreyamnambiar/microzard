'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, Bot, Map, BarChart3, Settings, LogOut, Bell, 
  Menu, X, ChevronRight, Leaf, AlertTriangle, CheckCircle, Clock,
  TrendingUp, Droplets, Sun, Wind
} from 'lucide-react';
import Link from 'next/link';

export default function FarmerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { label: 'Active Robots', value: '2', icon: Bot, color: 'bg-green-100 text-green-600' },
    { label: 'Fields Monitored', value: '12 acres', icon: Map, color: 'bg-blue-100 text-blue-600' },
    { label: 'Weeds Detected', value: '847', icon: AlertTriangle, color: 'bg-red-100 text-red-600' },
    { label: 'Treatment Done', value: '92%', icon: CheckCircle, color: 'bg-purple-100 text-purple-600' },
  ];

  const recentActivity = [
    { time: '2 hours ago', action: 'Robot #1 completed scan of Field A', type: 'success' },
    { time: '4 hours ago', action: '156 weeds detected in Field B', type: 'warning' },
    { time: '6 hours ago', action: 'Treatment completed in Field C', type: 'success' },
    { time: '1 day ago', action: 'New analysis report generated', type: 'info' },
  ];

  const robots = [
    { id: 'MZ-001', status: 'Active', battery: 78, field: 'Field A', lastSync: '5 min ago' },
    { id: 'MZ-002', status: 'Charging', battery: 45, field: 'Docked', lastSync: '2 min ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-green-500 rounded-lg p-1.5">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MicroZard</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {[
            { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', active: true },
            { name: 'My Robots', icon: Bot, href: '/dashboard/robots' },
            { name: 'Field Analysis', icon: Map, href: '/#analysis' },
            { name: 'Reports', icon: BarChart3, href: '/dashboard/reports' },
            { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                item.active ? 'bg-green-50 text-green-600' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <Link
            href="/login"
            className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-500 hover:text-gray-700">
                <Bell className="h-6 w-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  F
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">Farmer John</p>
                  <p className="text-xs text-gray-500">Pro Plan</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here&apos;s your farm overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Robots Status */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">My Robots</h2>
                <Link href="/dashboard/robots" className="text-green-600 text-sm hover:underline flex items-center">
                  View All <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {robots.map((robot) => (
                  <div key={robot.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        robot.status === 'Active' ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        <Bot className={`h-6 w-6 ${robot.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}`} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{robot.id}</p>
                        <p className="text-sm text-gray-500">{robot.field}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${robot.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                        <span className="text-sm font-medium">{robot.status}</span>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div 
                            className={`h-2 rounded-full ${robot.battery > 50 ? 'bg-green-500' : 'bg-yellow-500'}`}
                            style={{ width: `${robot.battery}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{robot.battery}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weather Widget */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
              <h2 className="text-lg font-bold mb-4">Weather Today</h2>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-4xl font-bold">28°C</p>
                  <p className="text-blue-100">Partly Cloudy</p>
                </div>
                <Sun className="h-16 w-16 text-yellow-300" />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <Droplets className="h-5 w-5 mx-auto mb-1 text-blue-200" />
                  <p className="text-sm">65%</p>
                  <p className="text-xs text-blue-200">Humidity</p>
                </div>
                <div>
                  <Wind className="h-5 w-5 mx-auto mb-1 text-blue-200" />
                  <p className="text-sm">12 km/h</p>
                  <p className="text-xs text-blue-200">Wind</p>
                </div>
                <div>
                  <TrendingUp className="h-5 w-5 mx-auto mb-1 text-blue-200" />
                  <p className="text-sm">Good</p>
                  <p className="text-xs text-blue-200">For Spray</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'success' ? 'bg-green-500' : 
                    activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div>
                    <p className="text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Action */}
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Run New Field Analysis</h3>
                <p className="text-sm text-gray-600">Upload images or sync from robot to detect weeds</p>
              </div>
              <Link
                href="/#analysis"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Start Analysis
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
