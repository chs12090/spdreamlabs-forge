import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-cosmic-black/90 backdrop-blur-md border-b border-neon-blue/20 neon-glow-blue" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg flex items-center justify-center neon-glow-blue">
              <span className="text-cosmic-black font-bold text-sm">SP</span>
            </div>
            <span className="text-xl font-bold neon-text-blue animate-pulse-neon">spdreamlabs</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`transition-colors duration-200 font-medium hover:drop-shadow-lg ${
                  location.pathname === link.href 
                    ? "text-neon-purple neon-text-purple" 
                    : "text-cosmic-white hover:text-neon-purple"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button variant="neon" className="hidden md:inline-flex">
              Start Your Project
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-cosmic-white hover:text-neon-purple transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-neon-blue/20 bg-cosmic-dark/50 rounded-lg backdrop-blur-sm">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`transition-colors duration-200 font-medium ${
                    location.pathname === link.href 
                      ? "text-neon-purple neon-text-purple" 
                      : "text-cosmic-white hover:text-neon-purple"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button variant="neon" className="mt-4">
                Start Your Project
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;