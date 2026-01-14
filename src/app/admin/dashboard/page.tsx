'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, Users, Bot, Settings, LogOut, Bell, 
  Menu, X, ChevronRight, Leaf, Shield, TrendingUp, Package,
  DollarSign, Activity, AlertCircle, CheckCircle, Clock
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { label: 'Total Farmers', value: '1,247', change: '+12%', icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: 'Active Robots', value: '3,891', change: '+8%', icon: Bot, color: 'bg-green-100 text-green-600' },
    { label: 'Monthly Revenue', value: '₹45.2L', change: '+23%', icon: DollarSign, color: 'bg-purple-100 text-purple-600' },
    { label: 'Uptime', value: '99.9%', change: '', icon: Activity, color: 'bg-yellow-100 text-yellow-600' },
  ];

  const recentUsers = [
    { name: 'Rajesh Kumar', email: 'rajesh@farm.com', plan: 'Professional', status: 'Active', joined: '2 days ago' },
    { name: 'Priya Sharma', email: 'priya@agri.com', plan: 'Starter', status: 'Active', joined: '3 days ago' },
    { name: 'Amit Patel', email: 'amit@fields.com', plan: 'Enterprise', status: 'Pending', joined: '5 days ago' },
    { name: 'Sunita Devi', email: 'sunita@crop.com', plan: 'Professional', status: 'Active', joined: '1 week ago' },
  ];

  const systemAlerts = [
    { type: 'warning', message: 'Robot MZ-1234 reported low battery in field', time: '10 min ago' },
    { type: 'success', message: 'System update v2.4.1 deployed successfully', time: '1 hour ago' },
    { type: 'info', message: 'New farmer registration spike detected', time: '3 hours ago' },
    { type: 'error', message: 'API rate limit reached for client #456', time: '5 hours ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 text-white transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-blue-500 rounded-lg p-1.5">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">Admin Panel</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {[
            { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard', active: true },
            { name: 'Users', icon: Users, href: '/admin/users' },
            { name: 'Robots', icon: Bot, href: '/admin/robots' },
            { name: 'Orders', icon: Package, href: '/admin/orders' },
            { name: 'Revenue', icon: DollarSign, href: '/admin/revenue' },
            { name: 'Settings', icon: Settings, href: '/admin/settings' },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                item.active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <Link
            href="/login"
            className="flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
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
            
            <div className="flex-1 max-w-xl mx-4">
              <input
                type="search"
                placeholder="Search users, robots, orders..."
                className="w-full px-4 py-2 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-500 hover:text-gray-700">
                <Bell className="h-6 w-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">Admin User</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">System overview and management</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  {stat.change && (
                    <span className="text-green-600 text-sm font-medium flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {stat.change}
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Users */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Recent Registrations</h2>
                <Link href="/admin/users" className="text-blue-600 text-sm hover:underline flex items-center">
                  View All <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b">
                      <th className="pb-3 font-medium">User</th>
                      <th className="pb-3 font-medium">Plan</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {recentUsers.map((user, index) => (
                      <tr key={index} className="border-b last:border-0">
                        <td className="py-3">
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-gray-500 text-xs">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.plan === 'Enterprise' ? 'bg-purple-100 text-purple-700' :
                            user.plan === 'Professional' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className={`inline-flex items-center ${
                            user.status === 'Active' ? 'text-green-600' : 'text-yellow-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                              user.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'
                            }`} />
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 text-gray-500">{user.joined}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* System Alerts */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">System Alerts</h2>
              <div className="space-y-3">
                {systemAlerts.map((alert, index) => (
                  <div key={index} className={`p-3 rounded-lg border-l-4 ${
                    alert.type === 'error' ? 'bg-red-50 border-red-500' :
                    alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                    alert.type === 'success' ? 'bg-green-50 border-green-500' :
                    'bg-blue-50 border-blue-500'
                  }`}>
                    <div className="flex items-start space-x-2">
                      {alert.type === 'error' ? <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" /> :
                       alert.type === 'warning' ? <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" /> :
                       alert.type === 'success' ? <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" /> :
                       <Activity className="h-4 w-4 text-blue-500 mt-0.5" />}
                      <div>
                        <p className="text-sm text-gray-800">{alert.message}</p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {alert.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
              <h3 className="font-medium text-green-100">Today&apos;s Analysis</h3>
              <p className="text-3xl font-bold mt-2">2,847</p>
              <p className="text-green-200 text-sm">Field scans completed</p>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <h3 className="font-medium text-blue-100">Weeds Detected</h3>
              <p className="text-3xl font-bold mt-2">156,892</p>
              <p className="text-blue-200 text-sm">This month</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="font-medium text-purple-100">Pending Orders</h3>
              <p className="text-3xl font-bold mt-2">23</p>
              <p className="text-purple-200 text-sm">Robot shipments</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
