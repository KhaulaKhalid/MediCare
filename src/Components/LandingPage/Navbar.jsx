
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import logo from "../../assets/logo.jpg";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ================= Top Header ================= */}
      <div className="hidden md:block bg-cyan-600 text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+92 300 1234567</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@medicare.com</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>Karachi, Pakistan</span>
          </div>
        </div>
      </div>

      {/* ================= Main Navbar ================= */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xl font-bold">
              M
            </div>

            <div>
              <h1 className="text-2xl font-bold text-cyan-600">
                Medicare
              </h1>
              <p className="text-xs text-gray-500">
                Home Healthcare
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-cyan-600 font-medium transition duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2 border border-cyan-600 text-cyan-600 rounded-full hover:bg-cyan-600 hover:text-white transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>
        </div>

        {/* ================= Mobile Menu ================= */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">

            <div className="flex flex-col px-6 py-4 space-y-5">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-700 hover:text-cyan-600 font-medium"
                >
                  {link.name}
                </Link>
              ))}

              <hr />

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="text-center border border-cyan-600 text-cyan-600 py-2 rounded-full"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="text-center bg-cyan-600 text-white py-2 rounded-full"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}