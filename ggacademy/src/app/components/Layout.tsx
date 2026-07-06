import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/about", label: "À propos" },
    { to: "/french-bac", label: "Bac Français" },
    { to: "/tunisian-bac", label: "Bac Tunisien" },
    { to: "/languages", label: "Langues" },
    { to: "/results", label: "Résultats" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/gg_academy_logo.jpg"
                alt="G&G Academy Logo"
                className="h-16 w-16 object-cover rounded-full"
              />
              <span
                className={`text-2xl font-bold transition-colors ${ 
                  scrolled ? "text-[#3559C3]" : "text-white"
                }`}
              >
                G&G Academy
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors hover:text-[#C41E3A] ${
                    location.pathname === link.to
                      ? "text-[#C41E3A] font-semibold border-b-2 border-[#C41E3A]"
                      : scrolled
                      ? "text-[#111827]"
                      : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="px-6 py-2 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-lg hover:shadow-[0_0_20px_rgba(196,30,58,0.6)] transition-all hover:scale-105 text-sm font-semibold"
              >
                S'inscrire
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={scrolled ? "text-[#111827]" : "text-white"} size={28} />
              ) : (
                <Menu className={scrolled ? "text-[#111827]" : "text-white"} size={28} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block py-2 font-medium ${
                      location.pathname === link.to
                        ? "text-[#C41E3A] font-semibold"
                        : "text-[#111827]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  className="block w-full text-center px-6 py-3 bg-gradient-to-r from-[#C41E3A] to-[#A01729] text-white rounded-lg font-semibold"
                >
                  S'inscrire
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img
                  src="/gg_academy_logo.jpg"
                  alt="G&G Academy"
                  className="h-16 w-16 object-cover rounded-full"
                />
                <h3 className="text-xl font-bold text-white">G&G Academy</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Excellence académique et maîtrise des langues au service de votre réussite.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-5 text-white tracking-wide uppercase text-xs">Navigation</h4>
              <div className="space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block text-gray-400 hover:text-[#BCCAD6] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-5 text-white tracking-wide uppercase text-xs">Nos Programmes</h4>
              <div className="space-y-3">
                <Link to="/french-bac" className="block text-gray-400 hover:text-[#BCCAD6] transition-colors text-sm">
                  Baccalauréat Français
                </Link>
                <Link to="/tunisian-bac" className="block text-gray-400 hover:text-[#BCCAD6] transition-colors text-sm">
                  Baccalauréat Tunisien
                </Link>
                <Link to="/languages" className="block text-gray-400 hover:text-[#BCCAD6] transition-colors text-sm">
                  Cours de Langues
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-5 text-white tracking-wide uppercase text-xs">Contact</h4>
              <div className="space-y-3 text-gray-400 text-sm">
                <p>ggacademy26@gmail.com</p>
                <p>+216 23 792 753</p>
                <p>Tunis, Tunisie</p>
                <p className="text-xs">Lun–Dim : 9h–20h</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2026 G&G Academy. Tous droits réservés.</p>
            <p className="text-gray-600 text-xs">Bac Français · Bac Tunisien · Cours de Langues</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/21623792753"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        aria-label="Nous contacter sur WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
