import React, { useState } from 'react';
import { Link } from 'react-scroll'; // For smooth scrolling
import { Menu, X } from 'lucide-react'; // Icons for mobile menu

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // State for mobile menu

  // Navigation links configuration
  const navLinks = [
    { to: 'hero', label: 'Home' },
    { to: 'about', label: 'About' },
    { to: 'skills', label: 'Skills' },
    { to: 'projects', label: 'Projects' },
    { to: 'experience', label: 'Experience' },
    // { to: 'articles', label: 'Articles' }, // Uncomment when ready
    { to: 'contact', label: 'Contact' },
  ];

  return (
    // Use a dark background for the header, light text
    <header className="bg-dark-card shadow-md sticky top-0 z-50 border-b border-gray-700">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo/Name - Use primary accent color */}
        <div className="text-xl font-bold text-primary">
          <Link to="hero" smooth={true} duration={500} className="cursor-pointer">
            Tung Wei Yang
          </Link>
        </div>

        {/* Desktop Navigation - Use light text, primary for hover/active */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true} // Highlights the link when the section is in view
              activeClass="text-primary border-b-2 border-primary" // Style for active link
              className="text-medium-text hover:text-light-text transition duration-300 cursor-pointer pb-1"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button - Use light color for icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="text-light-text">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu (Dropdown) - Use dark background */}
      {isOpen && (
        <div className="md:hidden bg-dark-card shadow-lg absolute top-full left-0 right-0 pb-3 border-t border-gray-700">
          <ul className="flex flex-col items-center space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  activeClass="text-primary font-semibold" // Active link style
                  className="text-medium-text hover:text-light-text transition duration-300 cursor-pointer block px-4 py-2"
                  onClick={() => setIsOpen(false)} // Close menu on click
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
