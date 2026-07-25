
function ServicesPage() {
  const services = [
    { title: "General Checkup", icon: "🩺" },
    { title: "Emergency Care", icon: "🚑" },
    { title: "Physiotherapist", icon: "🦴" },
    { title: "Nurses", icon: "👩‍⚕️" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        Our Services
      </h1>
      <p className="text-gray-600 text-lg mb-12">
        Quality healthcare services tailored to your needs.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-3">{service.icon}</div>
            <h3 className="font-semibold text-gray-900">{service.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesPage;