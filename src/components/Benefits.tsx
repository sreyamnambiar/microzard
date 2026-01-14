import { TrendingUp, DollarSign, Download } from 'lucide-react';

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The benefits of MicroZard Application analysis
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            MicroZard Application analysis is a precise and accurate way of improving soil health and crop yields naturally. By making it possible to spot areas with poor soil health in time, the analysis allows you to easily create variable prescription maps, take immediate effective in-season corrective measures, optimize your soil treatment techniques and use proper amounts of beneficial weeds in the right places.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-gray-600">
              Ultimately, you will benefit from improved in-field equipment efficiency and increased savings on chemical treatments. What is more, MicroZard Application analysis is good for the environment since it helps minimize the over-application of chemicals and reduces the risk of chemical runoff.
            </p>
            <button className="flex items-center space-x-2 text-green-500 hover:text-green-600 font-medium transition-colors">
              <Download className="h-5 w-5" />
              <span>Download an example report of the analysis</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
            <div className="text-center">
              <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Save</p>
              <p className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                ₹73.4k<span className="text-xl">/acre</span>
              </p>
              <p className="text-sm text-gray-600">compared to traditional method*</p>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              *According to traditional approach, the farmer would treat the whole field area (118.61 acres). Instead, with MicroZard (precision solution) he will treat just the 55.37 acres.
            </p>
            <button className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors">
              Savings Calculator
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
