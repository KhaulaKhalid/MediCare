// src/components/Testimonials.jsx

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Physiotherapy Patient",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The physiotherapist was highly professional and helped me recover from my back pain much faster than expected. Excellent home service!",
  },
  {
    name: "Ali Khan",
    role: "Home Nursing Patient",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "The nursing staff was caring, punctual and experienced. They made my father's recovery after surgery comfortable at home.",
  },
  {
    name: "Fatima Noor",
    role: "Elderly Care",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Very satisfied with the elderly care service. The staff was kind, respectful and always available whenever we needed assistance.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#DEE8DE]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-[#37AAB2] font-semibold uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            What Our Patients Say
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-gray-600 leading-8">
            Thousands of families trust Medicare for professional home
            physiotherapy and nursing services. Here's what some of our patients
            have to say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center">
                <Quote className="text-cyan-600" size={22} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-8 mb-8">
                "{item.review}"
              </p>

              {/* User */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-cyan-100"
                />

                <div>
                  <h3 className="font-bold text-lg text-gray-800">
                    {item.name}
                  </h3>

                  <p className="text-cyan-600 text-sm font-medium">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 bg-[#37AAB2] rounded-3xl p-10 lg:p-14 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold">10K+</h3>
              <p className="mt-2 text-cyan-100">Happy Patients</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">50+</h3>
              <p className="mt-2 text-cyan-100">Medical Experts</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">24/7</h3>
              <p className="mt-2 text-cyan-100">Support Available</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">98%</h3>
              <p className="mt-2 text-cyan-100">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}