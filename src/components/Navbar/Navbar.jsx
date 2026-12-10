import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  // Check scroll and change navbar background + active section
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section based on scroll position
      let currentSection = "about";
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionHeight = rect.height;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
        isScrolled
          ? "bg-[#050414]/80 backdrop-blur-xl shadow-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="text-white py-4 sm:py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="text-lg sm:text-xl font-semibold cursor-pointer select-none">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white font-medium">Sarangi</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white font-medium">Lachake</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-1 text-gray-300">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "text-[#8245ec] bg-[#8245ec]/10"
                    : "hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#8245ec] rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Media Icons */}
        <div className="hidden md:flex space-x-3">
          <a
            href="https://github.com/Sarangi-2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec] transition-colors p-2 rounded-lg hover:bg-white/5"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/sarangi-lachake-12031b233"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec] transition-colors p-2 rounded-lg hover:bg-white/5"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Icons */}
        <div className="md:hidden flex items-center">
          {isOpen ? (
            <FiX
              size={64}
              className="text-[#8245ec] cursor-pointer p-4 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <FiMenu
              size={64}
              className="text-[#8245ec] cursor-pointer p-4 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden bg-[#050414]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl animate-slideDown">
          <ul className="flex flex-col items-center space-y-2 py-6 text-gray-300">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full px-6 py-3 rounded-xl text-left font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-[#8245ec] bg-[#8245ec]/10"
                      : "hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex space-x-4 pt-4 border-t border-white/10 mt-2">
              <a
                href="https://github.com/Sarangi-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/sarangi-lachake-12031b233"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
