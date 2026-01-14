import Link from 'next/link';
import { ArrowRight, Bot, Headphones } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-500 to-green-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Bot className="h-4 w-4" />
          <span>Hardware + Software Bundle</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Get Your MicroZard Robot Today
        </h2>
        <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
          Complete solution: Autonomous robot hardware + AI-powered dashboard software. 
          Start your 14-day free trial with no credit card required.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/pricing" 
            className="inline-flex items-center bg-white text-green-600 hover:bg-green-50 px-8 py-3 rounded-lg font-medium transition-colors shadow-lg"
          >
            View Pricing
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link 
            href="/login" 
            className="inline-flex items-center border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-medium transition-colors"
          >
            <Headphones className="mr-2 h-5 w-5" />
            Talk to Sales
          </Link>
        </div>
        <p className="text-green-200 text-sm mt-6">
          ✓ Free installation &nbsp; ✓ 2-year warranty &nbsp; ✓ 24/7 support
        </p>
      </div>
    </section>
  );
}
