import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react'; // Icons

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const githubUrl = 'https://github.com/wayne-yang7021';
  const linkedinUrl = 'https://linkedin.com/in/wayne-yang7021';
  const emailAddress = 'Wayne.yang7021@gmail.com';

  return (
    // Footer uses a slightly different dark shade, medium text
    <footer className="bg-gray-900 text-medium-text py-8 border-t border-gray-700">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {/* Icons use medium text, hover to light text */}
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-light-text transition duration-300" aria-label="GitHub">
            <Github size={24} />
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-light-text transition duration-300" aria-label="LinkedIn">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${emailAddress}`} className="hover:text-light-text transition duration-300" aria-label="Email">
            <Mail size={24} />
          </a>
        </div>
        <p className="text-sm">
          &copy; {currentYear} Tung Wei Yang. All rights reserved.
        </p>
        {/* Subtler text for the build info */}
        <p className="text-xs text-gray-500 mt-2">
          Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
