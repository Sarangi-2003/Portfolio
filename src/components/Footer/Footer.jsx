import React from "react";
import { FaLinkedin, FaInstagram, FaTelegram, FaGithub, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      <div className="relative container mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-[#8245ec]">&lt;</span>
              <span className="text-white font-bold text-xl">Sarangi</span>
              <span className="text-[#8245ec]">/</span>
              <span className="text-white font-bold text-xl">Lachake</span>
              <span className="text-[#8245ec]">&gt;</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Full Stack Developer passionate about building scalable web applications 
              and delightful user experiences.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://github.com/Sarangi-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors flex items-center justify-center"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/sarangi-lachake-12031b233"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors flex items-center justify-center"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/sarangilachake"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors flex items-center justify-center"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://t.me/SarangiLachake"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors flex items-center justify-center"
              >
                <FaTelegram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {[
                { name: "About", id: "about" },
                { name: "Skills", id: "skills" },
                { name: "Experience", id: "experience" },
                { name: "Projects", id: "projects" },
                { name: "Education", id: "education" },
                { name: "Contact", id: "contact" },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleScroll(item.id)}
                  className="w-full text-left text-gray-300 hover:text-purple-400 transition-colors text-sm py-1 flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3">
              {[
                { icon: FaEnvelope, text: "sarangilachake@gmail.com", link: "mailto:sarangilachake@gmail.com" },
                { icon: FaGithub, text: "github.com/Sarangi-2003", link: "https://github.com/Sarangi-2003" },
                { icon: FaLinkedin, text: "linkedin.com/in/sarangi-lachake", link: "https://linkedin.com/in/sarangi-lachake-12031b233" },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                    <item.icon size={16} />
                  </div>
                  <span className="text-sm">{item.text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-8">
          <div className="border-t border-white/10" />
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} Sarangi Lachake. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Built with React & Tailwind CSS</span>
            <span className="text-purple-400">♥</span>
            <span>Deployed on Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;