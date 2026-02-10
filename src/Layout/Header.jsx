import { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaHome,
  FaTimes,
  FaUser,
  FaBars,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  //efecto para barra de navegación
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  //navegación
  const navItems = [
    { to: "/", text: "Inicio", icon: <FaHome className="mr-2" /> },
    { to: "/#about", text: "Sobre Mí", icon: <FaUser className="mr-2" /> },
    { to: "/#skills", text: "Habilidades", icon: <FaCode className="mr-2" /> },
    {
      to: "/#projects",
      text: "Proyectos",
      icon: <FaBriefcase className="mr-2" />,
    },
    {
      to: "/#contact",
      text: "Contacto",
      icon: <FaEnvelope className="mr-2" />,
    },
  ];

  const handleNavigation = (to) => {
    if (to === "/") {
      navigate(to);
    } else if (to.includes("#")) {
      const element = document.querySelector(to.split("/")[1]);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled 
        ? "bg-[#0D0D1B]/90 shadow-md backdrop-blur-sm border-b border-[#3d3b8e]/20" 
        : "bg-transparent"}"
      }`}
    >
      <div className="container-section py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary">
            MI <span className="text-accent">PORTAFOLIO</span>
          </Link>

          {/* Navegación para desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.to)}
                className="flex items-center text-light hover:text-primary transition-colors"
              >
                {item.icon}
                {item.text}
              </button>
            ))}
          </nav>

          {/* Botón de menú móvil */}
          <div className="md:hidden flex items-center">
            <button
              className="p-2 text-light"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menú"
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
        
        {/* Menú móvil */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 bg-dark rounded-lg shadow-lg p-4 absolute left-4 right-4 top-16">
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className="flex items-center text-light hover:text-primary py-2 px-4 rounded-md transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (item.to.includes("#")) {
                      setTimeout(() => {
                        const element = document.querySelector(
                          item.to.split("/")[1],
                        );
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }, 100);
                    }
                  }}
                >
                  {item.icon}
                  {item.text}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
