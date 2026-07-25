// src/components/SearchDoctor.jsx

import { Search, MapPin, Stethoscope } from "lucide-react";

export default function SearchDoctor() {
  return (
    <section className="relative -mt-20 z-30 px-5">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8 lg:p-10">

        {/* Title */}
        <div className="text-center mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Search Home Healthcare
          </h2>

          <p className="text-gray-500 mt-2">
            Find professional physiotherapists and nurses near you
          </p>

        </div>


        {/* Search Box */}

        <div className="grid md:grid-cols-3 gap-5">


          {/* Service */}
          <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">

            <div className="bg-cyan-100 p-3 rounded-full">
              <Stethoscope 
                className="text-cyan-600"
              />
            </div>

            <div>
              <p className="text-sm text-gray-400">
                Service
              </p>

              <select className="bg-transparent outline-none font-semibold text-gray-700">

                <option>
                  Physiotherapist
                </option>

                <option>
                  Nurse
                </option>

              </select>

            </div>

          </div>



          {/* Location */}
          <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">


            <div className="bg-cyan-100 p-3 rounded-full">

              <MapPin 
                className="text-cyan-600"
              />

            </div>


            <div>

              <p className="text-sm text-gray-400">
                Location
              </p>

              <input
                placeholder="Your city"
                className="bg-transparent outline-none font-semibold"
              />

            </div>


          </div>



          {/* Search Button */}

          <button className="bg-[#37AAB2] hover:bg-[#20777d] text-white rounded-2xl flex items-center justify-center gap-3 text-lg font-semibold transition">

            <Search/>

            Search

          </button>


        </div>

      </div>

    </section>
  );
}