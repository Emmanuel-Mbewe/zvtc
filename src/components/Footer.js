import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-gray-200">
      <div className="container mx-auto px-6 py-16">
        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* School Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Dreams Secondary School
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Empowering young minds through quality education, discipline, and
              holistic development for a brighter future.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://web.facebook.com/profile.php?id=100095368848132"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-blue-900 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-blue-900 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-blue-900 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-blue-900 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-yellow-400 transition">Home</a></li>
              <li><a href="/about" className="hover:text-yellow-400 transition">About Us</a></li>
              <li><a href="/academics" className="hover:text-yellow-400 transition">Academics</a></li>
              <li><a href="/admissions" className="hover:text-yellow-400 transition">Admissions</a></li>
              <li><a href="/news" className="hover:text-yellow-400 transition">News & Events</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Useful Links
            </h3>
            <ul className="space-y-3">
              <li><a href="/privacy-policy" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-yellow-400 transition">Terms & Conditions</a></li>
              <li><a href="/location" className="hover:text-yellow-400 transition">Location</a></li>
              <li><a href="/contact" className="hover:text-yellow-400 transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="mt-1 text-yellow-400" />
                <span>Kasungu, Malawi</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhoneAlt className="text-yellow-400" />
                <span>+265 000 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-yellow-400" />
                <span>info@dreamssecondaryschool.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="border-t border-white/10 my-10"></div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Dreams Secondary School. All rights
            reserved.
          </p>
          <p className="mt-4 md:mt-0">
            Designed with excellence in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
