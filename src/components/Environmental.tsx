import { 
  Waves, 
  CloudSun, 
  TreePine, 
  Recycle, 
  Shield, 
  Droplet, 
  Leaf, 
  Heart 
} from 'lucide-react';

const benefits = [
  { icon: Waves, text: 'Reduces chemical runoff into waterways' },
  { icon: CloudSun, text: 'Decreases greenhouse gas emissions' },
  { icon: TreePine, text: 'Promotes biodiversity in agricultural ecosystems' },
  { icon: Recycle, text: 'Helps restore soil carbon sequestration' },
  { icon: Shield, text: 'Minimizes agricultural pollution' },
  { icon: Droplet, text: 'Improves water retention in soil' },
  { icon: Leaf, text: 'Reduces dependency on synthetic inputs' },
  { icon: Heart, text: 'Creates healthier food systems' },
];

export default function Environmental() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Environmental Benefits
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="bg-green-500 text-white rounded-lg p-3 shrink-0">
                <benefit.icon className="h-5 w-5" />
              </div>
              <p className="text-gray-700 text-sm font-medium">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
