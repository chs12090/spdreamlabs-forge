import { Linkedin, Twitter, Github, Heart } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    Company: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Products", href: "#products" },
      { label: "Contact", href: "#contact" }
    ],
    Services: [
      { label: "AI Solutions", href: "#services" },
      { label: "Web Development", href: "#services" },
      { label: "Cloud Engineering", href: "#services" },
      { label: "Digital Transformation", href: "#services" }
    ],
    Support: [
      { label: "Documentation", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Community", href: "#" },
      { label: "Contact Support", href: "#contact" }
    ]
  };

  return (
    <footer className="bg-brand-dark text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SP</span>
              </div>
              <span className="text-xl font-bold">spdreamlabs</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Innovating Ideas, Engineering Futures. We transform visionary concepts into cutting-edge digital solutions that drive business growth.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-brand-primary/20 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-brand-primary/20 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-brand-primary/20 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-lg mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-brand-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © 2025 spdreamlabs. All rights reserved.
            </div>
            <div className="flex items-center text-gray-300 text-sm">
              <span>Built with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              <span>by the founders</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;