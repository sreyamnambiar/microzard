import { Droplets, FlaskConical, TrendingUp } from 'lucide-react';

export default function CostEffective() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-900 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Cost-Effective Sustainable Farming
          </h2>
          <p className="text-lg text-green-100 max-w-3xl mx-auto">
            MicroZard&apos;s precision technology allows farmers to significantly reduce costs while improving soil health and crop yields. By targeting only the areas that need treatment, you can save on inputs while achieving better results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <Droplets className="h-12 w-12 text-blue-300 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">30%</p>
            <p className="text-green-100">Less Water Usage</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <FlaskConical className="h-12 w-12 text-purple-300 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">50%</p>
            <p className="text-green-100">Fewer Chemicals</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">25%</p>
            <p className="text-green-100">Higher Yields</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button className="bg-white text-green-800 hover:bg-green-50 px-6 py-3 rounded-lg font-medium transition-colors">
            Calculate Your Savings
          </button>
          <button className="border border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-medium transition-colors">
            Learn More
          </button>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
          <div className="p-6 bg-gray-50 border-b">
            <h3 className="text-xl font-bold text-gray-900 text-center">
              Comparison: Traditional vs. MicroZard
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-600 font-medium">Metric</th>
                  <th className="px-6 py-4 text-center text-gray-600 font-medium">Traditional</th>
                  <th className="px-6 py-4 text-center text-green-600 font-medium">MicroZard</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-6 py-4 text-gray-900">Chemical Usage</td>
                  <td className="px-6 py-4 text-center text-gray-600">100%</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">50%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-900">Water Usage</td>
                  <td className="px-6 py-4 text-center text-gray-600">100%</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">70%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-900">Soil Health</td>
                  <td className="px-6 py-4 text-center text-red-500">Declining</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">Improving</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-900">Crop Yield</td>
                  <td className="px-6 py-4 text-center text-gray-600">Baseline</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">+25%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-900">Annual Cost</td>
                  <td className="px-6 py-4 text-center text-gray-600">₹1.63 lakh/acre</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">₹50k/acre</td>
                </tr>
              </tbody>
              <tfoot className="bg-green-50">
                <tr>
                  <td colSpan={2} className="px-6 py-4 text-right text-gray-600"></td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium">
                      Save ₹32.6k/acre
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
