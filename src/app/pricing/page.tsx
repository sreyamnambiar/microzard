'use client';

import { useState } from 'react';
import { Check, Zap, Shield, Headphones, Bot, BarChart3, Wifi, ArrowRight, Leaf } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  description: string;
  price: string;
  period: string;
  features: PlanFeature[];
  popular?: boolean;
  robotIncluded?: boolean;
  buttonText: string;
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const plans: Plan[] = [
    {
      name: 'Starter',
      description: 'For small farms getting started',
      price: billingCycle === 'yearly' ? '₹15,000' : '₹1,500',
      period: billingCycle === 'yearly' ? '/year' : '/month',
      buttonText: 'Get Started',
      features: [
        { text: 'Up to 5 acres coverage', included: true },
        { text: '1 MicroZard Robot', included: true },
        { text: 'Basic weed detection', included: true },
        { text: 'Weekly field reports', included: true },
        { text: 'Email support', included: true },
        { text: 'Mobile app access', included: true },
        { text: 'Advanced analytics', included: false },
        { text: 'Priority support', included: false },
      ],
    },
    {
      name: 'Professional',
      description: 'For growing agricultural businesses',
      price: billingCycle === 'yearly' ? '₹45,000' : '₹4,500',
      period: billingCycle === 'yearly' ? '/year' : '/month',
      popular: true,
      robotIncluded: true,
      buttonText: 'Start Free Trial',
      features: [
        { text: 'Up to 25 acres coverage', included: true },
        { text: '3 MicroZard Robots', included: true },
        { text: 'Advanced AI weed detection', included: true },
        { text: 'Real-time field monitoring', included: true },
        { text: 'Priority phone support', included: true },
        { text: 'Mobile & web dashboard', included: true },
        { text: 'Advanced analytics & reports', included: true },
        { text: 'API access', included: false },
      ],
    },
    {
      name: 'Enterprise',
      description: 'For large-scale farming operations',
      price: 'Custom',
      period: '',
      buttonText: 'Contact Sales',
      features: [
        { text: 'Unlimited acres coverage', included: true },
        { text: 'Unlimited robots', included: true },
        { text: 'Custom AI model training', included: true },
        { text: 'Dedicated account manager', included: true },
        { text: '24/7 premium support', included: true },
        { text: 'White-label dashboard', included: true },
        { text: 'Full API & integrations', included: true },
        { text: 'On-site installation', included: true },
      ],
    },
  ];

  const robotSpecs = [
    { icon: Bot, title: 'Autonomous Navigation', desc: 'GPS-guided precision movement' },
    { icon: Zap, title: 'Solar Powered', desc: '12+ hours operation per charge' },
    { icon: Wifi, title: 'Real-time Sync', desc: 'Live data to your dashboard' },
    { icon: BarChart3, title: 'AI Analysis', desc: 'YOLOv5 weed detection' },
    { icon: Shield, title: '2 Year Warranty', desc: 'Full parts & labor coverage' },
    { icon: Headphones, title: 'Expert Support', desc: 'Training & assistance included' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Choose the plan that fits your farm. Hardware + Software bundled together.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'monthly' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'yearly' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
              }`}
            >
              Yearly <span className="text-green-600 ml-1">Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg border-2 p-8 ${
                  plan.popular ? 'border-green-500 scale-105' : 'border-gray-100'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-green-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{plan.description}</p>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  {plan.robotIncluded && (
                    <p className="text-green-600 text-sm mt-2 font-medium">
                      🤖 Robot hardware included!
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start space-x-3">
                      <Check className={`h-5 w-5 shrink-0 ${feature.included ? 'text-green-500' : 'text-gray-300'}`} />
                      <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.name === 'Enterprise' ? '/contact' : '/register'}
                  className={`block w-full py-3 rounded-lg font-medium text-center transition-colors ${
                    plan.popular
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Robot Hardware Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              MicroZard Robot Hardware
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our autonomous robots work seamlessly with the software platform to provide complete weed management
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="bg-white rounded-2xl shadow-lg p-8 inline-block">
                  <Bot className="h-32 w-32 text-green-500 mx-auto" />
                  <p className="text-xl font-bold text-gray-900 mt-4">MicroZard Pro</p>
                  <p className="text-gray-500">Autonomous Weeding Robot</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What&apos;s Included</h3>
              <div className="grid grid-cols-2 gap-4">
                {robotSpecs.map((spec, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg">
                    <div className="bg-green-100 rounded-lg p-2">
                      <spec.icon className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{spec.title}</p>
                      <p className="text-xs text-gray-500">{spec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-green-800 text-sm">
                  <strong>Hardware + Software Bundle:</strong> Each plan includes the robot hardware plus our AI-powered 
                  analysis platform. The robot captures field data and syncs automatically with your dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Hardware + Software Works Together</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Deploy Robot', desc: 'Place MicroZard in your field. It automatically maps and navigates.' },
              { step: '2', title: 'Capture Data', desc: 'Robot captures high-res images and sends to cloud for analysis.' },
              { step: '3', title: 'AI Analysis', desc: 'YOLOv5 detects weeds, generates heatmaps and treatment plans.' },
              { step: '4', title: 'Take Action', desc: 'View results on dashboard. Robot can auto-treat or you apply manually.' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Farm?</h2>
          <p className="text-green-100 mb-8">Start your 14-day free trial. No credit card required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-colors"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
