// src/components/Services.jsx

import {
  HeartPulse,
  UserRound,
  Activity,
  Syringe,
  Bed,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: <HeartPulse size={42} className="text-cyan-600" />,
    title: "Home Physiotherapy",
    desc: "Professional physiotherapy sessions at home for pain relief, rehabilitation and mobility improvement.",
  },
  {
    icon: <UserRound size={42} className="text-cyan-600" />,
    title: "Home Nursing",
    desc: "Qualified nurses for injections, wound dressing, elderly care and patient monitoring.",
  },
  {
    icon: <Bed size={42} className="text-cyan-600" />,
    title: "Elderly Care",
    desc: "Compassionate daily care for senior citizens with complete comfort and safety.",
  },
  {
    icon: <Syringe size={42} className="text-cyan-600" />,
    title: "Injection & Dressing",
    desc: "Safe injection administration and wound dressing services at your doorstep.",
  },
  {
    icon: <Activity size={42} className="text-cyan-600" />,
    title: "Rehabilitation Therapy",
    desc: "Recovery programs after injury, surgery and neurological conditions.",
  },
  {
    icon: <ShieldCheck size={42} className="text-cyan-600" />,
    title: "24/7 Medical Support",
    desc: "Reliable healthcare assistance whenever you need professional medical care.",
  },
];

export default function Services() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-cyan-600 font-semibold uppercase tracking-wider">
            Our Services
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Healthcare Services We Provide
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            We provide trusted home healthcare solutions with experienced
            physiotherapists and professional nurses to ensure the best care
            for every patient.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-20 h-20 rounded-2xl bg-cyan-100 flex items-center justify-center mb-6 group-hover:bg-cyan-600 transition">
                <div className="group-hover:text-white">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.desc}
              </p>

              <button className="mt-6 text-cyan-600 font-semibold hover:text-cyan-700">
                Learn More →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}