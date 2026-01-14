'use client';

import { useState } from 'react';
import { User, Shield, Eye, EyeOff, ArrowLeft, Leaf } from 'lucide-react';
import Link from 'next/link';

type UserType = 'farmer' | 'admin' | null;

export default function LoginPage() {
  const [userType, setUserType] = useState<UserType>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Redirect based on user type
    if (userType === 'admin') {
      window.location.href = '/admin/dashboard';
    } else {
      window.location.href = '/dashboard';
    }
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2">
              <div className="bg-green-500 rounded-lg p-2">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">MicroZard</span>
            </Link>
            <p className="text-gray-600 mt-2">Smart Farming Solutions</p>
          </div>

          {/* User Type Selection */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Welcome Back</h1>
            <p className="text-gray-600 text-center mb-8">Select your account type to continue</p>

            <div className="space-y-4">
              {/* Farmer Login */}
              <button
                onClick={() => setUserType('farmer')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 group-hover:bg-green-200 rounded-full p-4 transition-colors">
                    <User className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-gray-900">Farmer Login</h3>
                    <p className="text-sm text-gray-500">Access your field analysis & robot controls</p>
                  </div>
                </div>
              </button>

              {/* Admin Login */}
              <button
                onClick={() => setUserType('admin')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 group-hover:bg-blue-200 rounded-full p-4 transition-colors">
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-gray-900">Admin Login</h3>
                    <p className="text-sm text-gray-500">Manage users, robots & system settings</p>
                  </div>
                </div>
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600 text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-green-600 font-medium hover:underline">
                  Contact Sales
                </Link>
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm inline-flex items-center">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="bg-green-500 rounded-lg p-2">
              <Leaf className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">MicroZard</span>
          </Link>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <button
            onClick={() => setUserType(null)}
            className="text-gray-500 hover:text-gray-700 text-sm inline-flex items-center mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>

          <div className="flex items-center space-x-3 mb-6">
            <div className={`rounded-full p-3 ${userType === 'admin' ? 'bg-blue-100' : 'bg-green-100'}`}>
              {userType === 'admin' ? (
                <Shield className={`h-6 w-6 text-blue-600`} />
              ) : (
                <User className={`h-6 w-6 text-green-600`} />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {userType === 'admin' ? 'Admin Login' : 'Farmer Login'}
              </h1>
              <p className="text-sm text-gray-500">
                {userType === 'admin' ? 'System administration access' : 'Access your MicroZard dashboard'}
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={userType === 'admin' ? 'admin@microzard.com' : 'farmer@example.com'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-green-500 focus:ring-green-500" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-green-600 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-medium text-white transition-all ${
                userType === 'admin'
                  ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400'
                  : 'bg-green-500 hover:bg-green-600 disabled:bg-green-400'
              }`}
            >
              {isLoading ? (
                <span className="inline-flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {userType === 'farmer' && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600 mb-4">New to MicroZard?</p>
              <Link
                href="/pricing"
                className="block w-full py-3 border-2 border-green-500 text-green-600 rounded-lg font-medium text-center hover:bg-green-50 transition-colors"
              >
                View Pricing Plans
              </Link>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm inline-flex items-center">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
