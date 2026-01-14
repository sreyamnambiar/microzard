import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Yuvaraj',
    initial: 'Y',
    role: 'Corn Farmer, Iowa',
    quote: "MicroZard has completely transformed our approach to farming. We've reduced our chemical usage by 60% while seeing a 20% increase in yields. The soil health improvements are remarkable.",
    rating: 5,
  },
  {
    name: 'Ram Kumar',
    initial: 'R',
    role: 'Organic Farm Manager, California',
    quote: "As an organic farm, we were looking for ways to improve our soil health naturally. MicroZard's precision application of beneficial microorganisms has been a game-changer for us.",
    rating: 5,
  },
  {
    name: 'Jaya Sankari',
    initial: 'J',
    role: 'Agricultural Consultant',
    quote: "I recommend MicroZard to all my clients. The data-driven approach and precision application technology consistently delivers better results than traditional methods.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Farmers Are Saying
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.initial}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
