import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { key: "home", label: "Home", path: "/" },
    { key: "about", label: "About", path: "/about" },
    { key: "services", label: "Services", path: "/services" },
    { key: "contact", label: "Contact", path: "/contact" },
    { key: "awards", label: "Awards", path: "/awards" },
    { key: "form", label: "Booking Form", path: "/form" }
  ];

  return (
    <nav className="navbar">
      {/* Left: Logo */}
      <div className="navbar-left" onClick={() => navigate("/")}>
        <img src="logo.png" alt="Zenzones Logo" className="logo-img" />
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center desktop-menu">
        <ul className="navbar-menu">
          {menuItems.map((item) => (
            <li key={item.key} onClick={() => navigate(item.path)}>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Phone + Hamburger */}
      <div className="navbar-right">
       
        <div
          className={`hamburger ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Mobile Menu with Modern Animation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="mobile-menu"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <ul>
                {menuItems.map((item, index) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => {
                      navigate(item.path);
                      setIsOpen(false);
                    }}
                  >
                    {item.label}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
