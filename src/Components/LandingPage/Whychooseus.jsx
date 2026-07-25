// src/components/WhyChooseUs.jsx

import {
  ShieldCheck,
  Stethoscope,
  Clock3,
  House,
} from "lucide-react";

import doctorImg from "../../assets/Whychooseus.jpg"; // Place image in src/assets/

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Stethoscope size={28} />,
      title: "Experienced Physiotherapists",
      desc: "Certified professionals providing expert rehabilitation and pain management.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Certified Nurses",
      desc: "Qualified nurses delivering safe, compassionate and reliable home care.",
    },
    {
      icon: <House size={28} />,
      title: "Home Visits",
      desc: "Comfortable healthcare services at your doorstep without hospital visits.",
    },
    {
      icon: <Clock3 size={28} />,
      title: "24/7 Support",
      desc: "Our healthcare team is always available whenever you need assistance.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="relative flex justify-center">

            {/* Background Circle */}
            <div className="absolute w-[420px] h-[420px] bg-cyan-100 rounded-full blur-3xl opacity-60"></div>

            <img
              src={doctorImg}
              alt="Healthcare"
              className="relative z-10 w-full max-w-md"
            />

            {/* Floating Experience Card */}
            <div className="absolute bottom-6 left-0 bg-white shadow-xl rounded-2xl px-6 py-5 z-20">
              <h3 className="text-3xl font-bold text-cyan-600">10+</h3>
              <p className="text-gray-600 font-medium">
                Years Experience
              </p>
            </div>

          </div>

          {/* Right Content */}
          <div>

            <span className="text-cyan-600 font-semibold uppercase tracking-widest">
              Why Choose Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
              Trusted Home Healthcare
              <span className="text-cyan-600">
                {" "}For Every Family
              </span>
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Medicare provides professional physiotherapy and nursing
              services at your home with highly trained healthcare
              experts. Our mission is to deliver quality treatment,
              comfort and peace of mind for every patient.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 hover:bg-cyan-600 hover:text-white rounded-2xl p-6 transition-all duration-300 shadow-md group"
                >
                  <div className="w-14 h-14 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center group-hover:bg-white group-hover:text-cyan-600 transition">
                    {item.icon}
                  </div>

                  <h3 className="text-lg font-bold mt-5">
                    {item.title}
                  </h3>

                  <p className="text-sm mt-3 leading-6 opacity-90">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24">

          <div className="bg-[#37AAB2] rounded-3xl text-center text-white py-10 shadow-lg">
            <h2 className="text-5xl font-bold">50+</h2>
            <p className="mt-3">Expert Staff</p>
          </div>

          <div className="bg-white rounded-3xl text-center py-10 shadow-lg border">
            <h2 className="text-5xl font-bold text-[#37AAB2]">10K+</h2>
            <p className="mt-3 text-gray-600">Happy Patients</p>
          </div>

          <div className="bg-white rounded-3xl text-center py-10 shadow-lg border">
            <h2 className="text-5xl font-bold text-[#37AAB2]">24/7</h2>
            <p className="mt-3 text-gray-600">Medical Support</p>
          </div>

          <div className="bg-white rounded-3xl text-center py-10 shadow-lg border">
            <h2 className="text-5xl font-bold text-[#37AAB2]">100%</h2>
            <p className="mt-3 text-gray-600">Quality Care</p>
          </div>

        </div>

      </div>
    </section>
  );
}