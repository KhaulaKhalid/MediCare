// src/components/Hero.jsx

import { Link } from "react-router-dom";
import { CalendarCheck, Search } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1584982751601-97dcc096659c')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>


      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">

        <div className="max-w-3xl">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Professional Home Care
            <span className="text-[#37AAB2]">
              {" "}For Your Loved Ones
            </span>
          </h1>


          <p className="mt-6 text-lg text-gray-200">
            Get experienced physiotherapists and certified nurses
            at your home. Quality healthcare with comfort and trust.
          </p>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 mt-8">

            <Link
              to="/book-appointment"
              className="flex items-center justify-center gap-2 bg-[#37AAB2] hover:bg-cyan-600 px-8 py-4 rounded-full font-semibold transition"
            >
              <CalendarCheck size={22}/>
              Book Appointment
            </Link>


            <Link
              to="/services"
              className="flex items-center justify-center gap-2 border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
            >
              <Search size={22}/>
              Find Services
            </Link>

          </div>


          {/* Small Stats */}
          <div className="grid grid-cols-3 gap-5 mt-12">

            <div>
              <h3 className="text-3xl font-bold text-[#37AAB2]">
                500+
              </h3>
              <p>Patients</p>
            </div>


            <div>
              <h3 className="text-3xl font-bold text-[#37AAB2]">
                50+
              </h3>
              <p>Experts</p>
            </div>


            <div>
              <h3 className="text-3xl font-bold text-[#37AAB2]">
                24/7
              </h3>
              <p>Support</p>
            </div>

          </div>


        </div>

      </div>

    </section>
  );
}