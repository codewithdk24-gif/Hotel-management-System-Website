import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, Mail, Calendar, LogIn, ArrowRight, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { hotelData } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/ThemeContext";

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms & Suites", path: "/rooms" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-stone-50 dark:bg-stone-950 dark:text-stone-200 transition-colors duration-300">
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 bg-stone-900 text-stone-300 text-xs tracking-wider">
        <div className="flex space-x-6">
          <span className="flex items-center gap-2">
            <Phone size={14} /> {hotelData.phone}
          </span>
          <span className="flex items-center gap-2">
            <Mail size={14} /> {hotelData.email}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            to="/admin"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <LogIn size={14} /> Hotel Login
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 dark:bg-stone-900/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] py-4"
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex justify-between items-center">
          <Link to="/" className="flex flex-col group">
            <span className={`text-2xl font-serif font-medium tracking-tight transition-colors duration-500 ${scrolled ? "text-stone-900 dark:text-white" : "text-white"}`}>
              Raipur <span className="text-amber-600">Heritage</span>
            </span>
            <span className={`text-[10px] uppercase tracking-[0.4em] mt-1.5 transition-colors duration-500 ${scrolled ? "text-stone-400 dark:text-stone-500" : "text-white/60"}`}>
              Heritage Boutique Hotel
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:text-amber-600 ${
                  scrolled
                    ? location.pathname === link.path
                      ? "text-amber-700 dark:text-amber-500"
                      : "text-stone-600 dark:text-stone-400"
                    : location.pathname === link.path
                      ? "text-amber-400"
                      : "text-white/90"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-500 ${
                scrolled ? "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800" : "text-white/90 hover:bg-white/10"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <Link
              to="/book"
              className={`px-8 py-3 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 flex items-center gap-2 shadow-xl hover:-translate-y-1 ${
                scrolled
                  ? "bg-stone-900 text-white hover:bg-stone-800 dark:bg-amber-600 dark:hover:bg-amber-500"
                  : "bg-white text-stone-900 hover:bg-amber-50"
              }`}
            >
              <Calendar size={14} />
              Reserve
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors duration-500 ${scrolled ? "text-stone-900 dark:text-white" : "text-white"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-stone-900 pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-2xl font-serif text-stone-800 dark:text-stone-200"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-col items-center space-y-4">
                <Link
                  to="/book"
                  className="w-full bg-stone-900 dark:bg-amber-600 text-white py-4 text-center font-medium tracking-widest uppercase"
                >
                  Book Your Stay
                </Link>
                <Link
                  to="/admin"
                  className="text-stone-500 dark:text-stone-400 text-sm underline underline-offset-4 mt-4"
                >
                  Admin Login (Demo)
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-1">
              <Link to="/" className="flex flex-col mb-8">
                <span className="text-3xl font-serif font-medium tracking-tight">
                  Raipur <span className="text-amber-600">Heritage</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mt-2">
                  Heritage Boutique Hotel
                </span>
              </Link>
              <p className="text-stone-400 font-light leading-relaxed mb-8">
                Experience the timeless elegance of Raipur at our heritage palace, where luxury meets royal hospitality in the heart of Chhattisgarh.
              </p>
              <div className="flex space-x-6">
                {["Instagram", "Facebook", "Twitter"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-stone-500 hover:text-amber-600 transition-colors text-[10px] font-bold uppercase tracking-widest"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-white">
                Quick Links
              </h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-stone-400 hover:text-amber-600 transition-colors text-sm font-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin"
                    className="text-stone-600 hover:text-stone-400 transition-colors text-xs font-light"
                  >
                    Staff Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-white">
                Contact Us
              </h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <MapPin size={18} className="text-amber-700 shrink-0 mt-1" />
                  <span className="text-stone-400 text-sm font-light leading-relaxed">
                    {hotelData.address}
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={18} className="text-amber-700 shrink-0" />
                  <span className="text-stone-400 text-sm font-light">
                    {hotelData.phone}
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={18} className="text-amber-700 shrink-0" />
                  <span className="text-stone-400 text-sm font-light">
                    {hotelData.email}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-white">
                Newsletter
              </h4>
              <p className="text-stone-400 text-sm font-light mb-6">
                Subscribe to receive exclusive offers and heritage stories.
              </p>
              <form className="relative" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-stone-800/50 border-b border-stone-700 py-3 px-4 text-sm focus:outline-none focus:border-amber-600 transition-colors text-white"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-amber-600 hover:text-amber-500 transition-colors p-2"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          <div className="pt-16 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-stone-600 text-[10px] uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} {hotelData.name}. All rights reserved.
            </p>
            <div className="flex space-x-12">
              <a
                href="#"
                className="text-stone-600 hover:text-stone-400 transition-colors text-[10px] uppercase tracking-[0.2em]"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-stone-600 hover:text-stone-400 transition-colors text-[10px] uppercase tracking-[0.2em]"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${hotelData.whatsapp}?text=Hello, I would like to inquire about a room.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-40 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>
    </div>
  );
}
