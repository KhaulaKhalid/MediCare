import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        Contact Us
      </h1>
      <p className="text-gray-600 text-lg mb-12">
        Have questions? We'd love to hear from you.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 flex flex-col items-center gap-3">
          <FaEnvelope className="text-blue-600 text-2xl" />
          <h3 className="font-semibold text-gray-900">Email</h3>
          <p className="text-gray-600 text-sm">info@medicare.com</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 flex flex-col items-center gap-3">
          <FaPhoneAlt className="text-blue-600 text-2xl" />
          <h3 className="font-semibold text-gray-900">Phone</h3>
          <p className="text-gray-600 text-sm">+92 300 1234567</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 flex flex-col items-center gap-3">
          <FaMapMarkerAlt className="text-blue-600 text-2xl" />
          <h3 className="font-semibold text-gray-900">Address</h3>
          <p className="text-gray-600 text-sm">Karachi, Pakistan</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;